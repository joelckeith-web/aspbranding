import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { checkSpam } from "@/lib/spam-filter";
import { reviewSubmission } from "@/lib/ai-spam-review";
import { appendRow } from "@/lib/sheets";
import { addNewsletterSubscriber } from "@/lib/beehiiv";
import { clientIp, resolveFbc, sendMetaEvent } from "@/lib/meta-capi";
import { isTestLead } from "@/lib/test-lead";
import { WEBINAR, WEBINAR_NAME, REVENUE_RANGES, fillDate } from "@/lib/webinar";
import { WEBINAR_COPY } from "@/app/webinar/copy";
import { calendarLinksHtml } from "@/lib/webinar-calendar";

// Registration handler for the live webinar. Same defense stack as
// /api/frameworks (honeypot → keyword filter → time-gate → reCAPTCHA → AI
// review). The confirmation email is the promise made on the page, so a
// failed send fails the registration loudly.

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

function fillTokens(text: string): string {
  return fillDate(text, "to be announced (we will email you the date)")
    .replaceAll(
      "{{ZOOM_LINK}}",
      WEBINAR.zoomUrl ?? "the Zoom link (it comes in a separate email before the webinar)",
    );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      websiteUrl,
      revenueRange,
      marketingConsent,
      consentText,
      consentAt,
      recaptchaToken,
      recaptchaAction,
      formTime,
      fax,
    } = body;

    // Joel 2026-12-04: same rule as /api/frameworks since 10/16. The honeypot,
    // keyword and AI checks FLAG a registration and never drop it, because a
    // dropped registrant saw "You're registered" but never got the Zoom link.
    // reCAPTCHA, the time-gate and required fields below still block.
    let flagged = "";
    if (typeof fax === "string" && fax.length > 0) {
      console.log("[webinar] honeypot tripped:", { email, fax });
      flagged = "honeypot field filled";
    }

    const spam = checkSpam({ name, company: websiteUrl, message: websiteUrl });
    if (spam.isSpam) {
      console.log("[webinar] spam filter matched:", { email, matched: spam.matched });
      flagged = flagged || `keyword filter: ${spam.matched}`;
    }

    if (typeof formTime === "number" && formTime < MIN_FORM_TIME_MS) {
      return NextResponse.json(
        { error: "Submission was too fast. Please try again." },
        { status: 400 },
      );
    }

    if (!name || !email || !websiteUrl || !REVENUE_RANGES.includes(revenueRange)) {
      return NextResponse.json(
        { error: "Name, email, business website and revenue range are required." },
        { status: 400 },
      );
    }

    const captcha = await verifyRecaptcha(recaptchaToken, recaptchaAction || "webinar_register");
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.reason ?? "Verification failed." }, { status: 400 });
    }

    const testLead = isTestLead(email);

    // Launch gate: the page and email promise a date and a Zoom link, so real
    // sign-ups stay closed until both are set in src/lib/webinar.ts.
    if (!testLead && (!WEBINAR.dateLabel || !WEBINAR.zoomUrl)) {
      return NextResponse.json({ error: "Sign-ups open soon. Please check back." }, { status: 503 });
    }

    const review = testLead
      ? { classification: "prospect", errored: false, reason: "test lead" }
      : await reviewSubmission({
        name,
        email,
        company: websiteUrl,
        service: "webinar-live-audits",
        message: `Website: ${websiteUrl} · Revenue: ${revenueRange} · Phone: ${phone || "not given"}`,
      });
    if (review.classification === "vendor") {
      console.log("[webinar] AI flagged as vendor:", { email, reason: review.reason });
      flagged = flagged || `AI vendor check: ${review.reason}`;
    }

    // --- Confirmation email. This is the promise made on the page. ---
    const mail = WEBINAR_COPY.confirmationEmail;
    // The add-to-calendar line goes right under the When / Zoom paragraph.
    const calendarLine = calendarLinksHtml();
    const paragraphs = fillTokens(mail.body)
      .split(/\n{2,}/)
      .map((p) => {
        const html = `<p>${esc(p).replace(/\n/g, "<br/>")}</p>`;
        return p.startsWith("When:") ? html + calendarLine : html;
      })
      .join("");
    const delivery = await sendMail({
      to: email,
      subject: fillTokens(mail.subject),
      replyTo: "info@aspbranding.com",
      html: `<p>${esc(String(name).trim().split(/\s+/)[0])},</p>${paragraphs}`,
    });
    if (!delivery.ok) {
      console.error("[webinar] confirmation FAILED:", delivery.reason, { email });
      return NextResponse.json(
        {
          error:
            "We couldn't send your confirmation just now. Please try again, or email info@aspbranding.com.",
        },
        { status: 502 },
      );
    }

    const [firstName, ...rest] = String(name).trim().split(/\s+/);
    // Flagged registrations skip CAPI so likely junk doesn't train Meta's delivery.
    const metaStatus = flagged ? "skipped (flagged)" : await sendMetaEvent({
      eventName: "CompleteRegistration",
      eventId:
        typeof body.metaEventId === "string" && /^[\w-]{8,80}$/.test(body.metaEventId)
          ? body.metaEventId
          : `reg-${Date.now()}`,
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
      customData: { content_name: `Webinar: ${WEBINAR_NAME}` },
    });
    console.log("[webinar] meta capi:", metaStatus);

    const utmRows = UTM_KEYS.filter((k) => typeof body[k] === "string" && body[k])
      .map((k) => `<p><strong>${k}:</strong> ${esc(body[k])}</p>`)
      .join("");
    const notify = await sendMail({
      to: "info@aspbranding.com",
      subject: `${testLead ? "[TEST] " : ""}${flagged ? "[FLAGGED] " : ""}Webinar registration (${WEBINAR_NAME}): ${name} — ${revenueRange}`,
      replyTo: email,
      html: `
        <h2>New webinar registration: ${esc(WEBINAR_NAME)}</h2>
        ${flagged ? `<p style="color:#b45309"><strong>Spam check flagged this:</strong> ${esc(flagged)}. They were registered and sent the Zoom link anyway, so judge it yourself.</p>` : ""}
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Phone:</strong> ${esc(phone || "Not given")}</p>
        <p><strong>Website:</strong> ${esc(websiteUrl)}</p>
        <p><strong>Revenue:</strong> ${esc(revenueRange)}</p>
        <hr />
        <p><strong>Marketing consent:</strong> ${esc(marketingConsent || "Not recorded")} — ${esc(consentText || "")} (${esc(consentAt || "")})</p>
        <hr />
        ${utmRows || "<p><em>No UTM parameters captured (direct visit).</em></p>"}
      `,
    });
    if (!notify.ok) console.error("[webinar] ASP notification failed:", notify.reason, { email });

    // Registrant list. Best-effort; set WEBINAR_SHEET_ID (tab "Registrations").
    const sheetId = process.env.WEBINAR_SHEET_ID;
    if (sheetId) {
      const queued = await appendRow(sheetId, "Registrations!A:K", [
        new Date().toISOString().replace("T", " ").slice(0, 16),
        WEBINAR_NAME,
        name,
        email,
        websiteUrl,
        revenueRange,
        phone || "",
        marketingConsent || "",
        typeof body.utm_source === "string" ? body.utm_source : "",
        typeof body.utm_content === "string" ? body.utm_content : "",
        testLead ? "TEST" : flagged ? `Flagged: ${flagged}` : "Registered",
      ]);
      if (!queued.ok) console.error("[webinar] sheet append failed:", queued.reason, { email });
    }

    // Newsletter. Only people who ticked the consent box; test addresses stay off the list.
    // Flagged registrations stay off the list until someone checks them.
    if (marketingConsent === "Yes" && !testLead && !flagged) {
      const added = await addNewsletterSubscriber(String(email), {
        tag: "webinar-dec-9-registrant",
        utmSource: "webinar",
        utmMedium: "registration",
        utmCampaign: "ai-for-founders-dec-9",
      });
      if (!added.ok) console.error("[webinar] newsletter add failed:", added.reason, { email });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webinar form error:", error);
    return NextResponse.json({ error: "Failed to process registration." }, { status: 500 });
  }
}
