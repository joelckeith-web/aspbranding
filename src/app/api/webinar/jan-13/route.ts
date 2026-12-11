import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { checkSpam } from "@/lib/spam-filter";
import { reviewSubmission } from "@/lib/ai-spam-review";
import { appendRow } from "@/lib/sheets";
import { addNewsletterSubscriber } from "@/lib/beehiiv";
import { clientIp, resolveFbc, sendMetaEvent } from "@/lib/meta-capi";
import { isTestLead } from "@/lib/test-lead";
import { REVENUE_RANGES } from "@/lib/webinar";
import { WEBINAR_JAN13, TRADES, NOT_HOME_SERVICE, fillDateJan13 } from "@/lib/webinar-jan13";
import { WEBINAR_JAN13_COPY } from "@/app/webinar/copy-jan13";

// Registration handler for the January 13, 2027 webinar. Same defense stack
// as /api/webinar (honeypot, keyword filter, time-gate, reCAPTCHA, AI review;
// the first two and the AI review FLAG and never drop). Differences from
// December, all from the December 7 ad review:
//   - rows go to their own Sheet tab, so December's crons never email them
//   - "What is your trade?" is required; the website is optional
//   - the response tells the browser whether to fire the pixel, so flagged
//     sign-ups no longer reach Meta as registrations
//   - a QualifiedRegistration event (home service trade, not flagged) gives
//     the ad sets something better than "anyone who filled in the form"

const MIN_FORM_TIME_MS = 3000;

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const str = (v: unknown) => (typeof v === "string" ? v : "");

function fillTokens(text: string): string {
  const t = WEBINAR_JAN13.zoomUrl
    ? text
    : text.replace(
        /Use this link to join\.\s*\{\{ZOOM_LINK\}\}/,
        "I will email you the date, the time and the Zoom link as soon as they are set.",
      );
  return fillDateJan13(t).replaceAll("{{ZOOM_LINK}}", WEBINAR_JAN13.zoomUrl ?? "");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      websiteUrl,
      trade,
      revenueRange,
      marketingConsent,
      consentText,
      consentAt,
      recaptchaToken,
      recaptchaAction,
      formTime,
      fax,
    } = body;

    let flagged = "";
    if (typeof fax === "string" && fax.length > 0) {
      console.log("[webinar-jan13] honeypot tripped:", { email, fax });
      flagged = "honeypot field filled";
    }

    const site = str(websiteUrl).trim();
    const spam = checkSpam({ name, company: site, message: site });
    if (spam.isSpam) {
      console.log("[webinar-jan13] spam filter matched:", { email, matched: spam.matched });
      flagged = flagged || `keyword filter: ${spam.matched}`;
    }

    if (typeof formTime === "number" && formTime < MIN_FORM_TIME_MS) {
      return NextResponse.json({ error: "Submission was too fast. Please try again." }, { status: 400 });
    }

    if (
      !name ||
      !email ||
      !(TRADES as readonly string[]).includes(trade) ||
      !REVENUE_RANGES.includes(revenueRange)
    ) {
      return NextResponse.json(
        { error: "Name, email, trade and revenue range are required." },
        { status: 400 },
      );
    }

    const captcha = await verifyRecaptcha(recaptchaToken, recaptchaAction || "webinar_register");
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.reason ?? "Verification failed." }, { status: 400 });
    }

    const testLead = isTestLead(email);

    // Kill switch. Sign-ups are open while the date is TBD (Joel 2026-12-11).
    if (!testLead && !WEBINAR_JAN13.open) {
      return NextResponse.json({ error: "Sign-ups open soon. Please check back." }, { status: 503 });
    }

    const review = testLead
      ? { classification: "prospect", errored: false, reason: "test lead" }
      : await reviewSubmission({
          name,
          email,
          company: site || "not given",
          service: "webinar-registration",
          message: `Webinar sign-up. Trade: ${trade} · Website: ${site || "not given"} · Revenue: ${revenueRange} · Phone: ${phone || "not given"}`,
        });
    if (review.classification === "vendor") {
      console.log("[webinar-jan13] AI flagged as vendor:", { email, reason: review.reason });
      flagged = flagged || `AI vendor check: ${review.reason}`;
    }

    const qualified = !flagged && trade !== NOT_HOME_SERVICE;

    // --- Confirmation email. This is the promise made on the page. ---
    const mail = WEBINAR_JAN13_COPY.confirmationEmail;
    const paragraphs = fillTokens(mail.body)
      .split(/\n{2,}/)
      .map((p) => `<p>${esc(p).replace(/\n/g, "<br/>")}</p>`)
      .join("");
    const delivery = await sendMail({
      to: email,
      subject: fillTokens(mail.subject),
      replyTo: "info@aspbranding.com",
      html: `<p>${esc(String(name).trim().split(/\s+/)[0])},</p>${paragraphs}`,
    });
    if (!delivery.ok) {
      console.error("[webinar-jan13] confirmation FAILED:", delivery.reason, { email });
      return NextResponse.json(
        {
          error:
            "We couldn't send your confirmation just now. Please try again, or email info@aspbranding.com.",
        },
        { status: 502 },
      );
    }

    const [firstName, ...rest] = String(name).trim().split(/\s+/);
    const baseId =
      typeof body.metaEventId === "string" && /^[\w-]{8,80}$/.test(body.metaEventId)
        ? body.metaEventId
        : `reg-${Date.now()}`;
    const metaBase = {
      eventSourceUrl: request.headers.get("referer") || undefined,
      ip: clientIp(request.headers),
      userAgent: request.headers.get("user-agent") || undefined,
      fbp: typeof body.fbp === "string" ? body.fbp : undefined,
      fbc: resolveFbc(
        typeof body.fbc === "string" ? body.fbc : undefined,
        typeof body.fbclid === "string" ? body.fbclid : undefined,
      ),
      user: { email, phone, firstName, lastName: rest.join(" ") || undefined },
      test: testLead,
      customData: { content_name: `Webinar: ${WEBINAR_JAN13.name}` },
    };
    // Flagged registrations reach Meta on neither the server nor the browser.
    const regStatus = flagged
      ? "skipped (flagged)"
      : await sendMetaEvent({ ...metaBase, eventName: "CompleteRegistration", eventId: baseId });
    const qualStatus = qualified
      ? await sendMetaEvent({ ...metaBase, eventName: "QualifiedRegistration", eventId: `${baseId}-q` })
      : "skipped (not qualified)";
    console.log("[webinar-jan13] meta capi:", regStatus, "|", qualStatus);

    const utmRows = UTM_KEYS.filter((k) => typeof body[k] === "string" && body[k])
      .map((k) => `<p><strong>${k}:</strong> ${esc(body[k])}</p>`)
      .join("");
    const notify = await sendMail({
      to: "info@aspbranding.com",
      subject: `${testLead ? "[TEST] " : ""}${flagged ? "[FLAGGED] " : ""}Webinar registration (${WEBINAR_JAN13.name}): ${name} — ${trade}, ${revenueRange}`,
      replyTo: email,
      html: `
        <h2>New webinar registration: ${esc(WEBINAR_JAN13.name)}</h2>
        ${flagged ? `<p style="color:#b45309"><strong>Spam check flagged this:</strong> ${esc(flagged)}. They were registered and sent the confirmation anyway, so judge it yourself.</p>` : ""}
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Phone:</strong> ${esc(phone || "Not given")}</p>
        <p><strong>Trade:</strong> ${esc(trade)}</p>
        <p><strong>Website:</strong> ${esc(site || "Not given")}</p>
        <p><strong>Revenue:</strong> ${esc(revenueRange)}</p>
        <hr />
        <p><strong>Marketing consent:</strong> ${esc(marketingConsent || "Not recorded")} — ${esc(consentText || "")} (${esc(consentAt || "")})</p>
        <hr />
        ${utmRows || "<p><em>No UTM parameters captured (direct visit).</em></p>"}
      `,
    });
    if (!notify.ok) console.error("[webinar-jan13] ASP notification failed:", notify.reason, { email });

    // Registrant list: its own tab, columns A:O (see the header row).
    const sheetId = process.env.WEBINAR_SHEET_ID;
    if (sheetId) {
      const queued = await appendRow(sheetId, `'${WEBINAR_JAN13.sheetTab}'!A:O`, [
        new Date().toISOString().replace("T", " ").slice(0, 16),
        WEBINAR_JAN13.name,
        name,
        email,
        site,
        trade,
        revenueRange,
        phone || "",
        marketingConsent || "",
        str(body.utm_source),
        str(body.utm_campaign),
        str(body.utm_content),
        str(body.utm_term),
        testLead ? "TEST" : flagged ? `Flagged: ${flagged}` : "Registered",
        qualified ? "Yes" : "No",
      ]);
      if (!queued.ok) console.error("[webinar-jan13] sheet append failed:", queued.reason, { email });
    }

    if (marketingConsent === "Yes" && !testLead && !flagged) {
      const added = await addNewsletterSubscriber(String(email), {
        tag: WEBINAR_JAN13.newsletterTag,
        utmSource: "webinar",
        utmMedium: "registration",
        utmCampaign: WEBINAR_JAN13.utmCampaign,
      });
      if (!added.ok) console.error("[webinar-jan13] newsletter add failed:", added.reason, { email });
    }

    return NextResponse.json({ success: true, track: { registration: !flagged, qualified } });
  } catch (error) {
    console.error("Webinar (Jan 13) form error:", error);
    return NextResponse.json({ error: "Failed to process registration." }, { status: 500 });
  }
}
