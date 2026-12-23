import { appendRow } from "@/lib/sheets";
import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { checkSpam } from "@/lib/spam-filter";
import { reviewSubmission } from "@/lib/ai-spam-review";
import { clientIp, resolveFbc, sendMetaEvent } from "@/lib/meta-capi";
import { isTestLead } from "@/lib/test-lead";

// Gate for the free "3 Prices to Put on Your Website" sheet, linked from the
// YouTube video of 2027-01-18. Joel 2026-12-23: name and email, then the
// download. Same defense stack and flag-don't-drop rule as /api/audit-kit.

const MIN_FORM_TIME_MS = 3000;

const SHEET_PATH = "/downloads/asp-3-prices-to-put-on-your-website.pdf";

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

function sheetUrl(request: Request): string {
  try {
    return new URL(SHEET_PATH, new URL(request.url).origin).toString();
  } catch {
    return `https://aspbranding.com${SHEET_PATH}`;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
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
      console.log("[price-sheet] honeypot tripped:", { email, fax });
      flagged = "honeypot field filled";
    }
    const spam = checkSpam({ name, company: "", message: String(email ?? "") });
    if (spam.isSpam) {
      console.log("[price-sheet] spam filter matched:", { email, matched: spam.matched });
      flagged = flagged || `keyword filter: ${spam.matched}`;
    }

    if (typeof formTime === "number" && formTime < MIN_FORM_TIME_MS) {
      return NextResponse.json(
        { error: "Submission was too fast. Please try again." },
        { status: 400 },
      );
    }

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 },
      );
    }

    const captcha = await verifyRecaptcha(recaptchaToken, recaptchaAction || "price_sheet_download");
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.reason ?? "Verification failed." }, { status: 400 });
    }

    const testLead = isTestLead(email);
    const review = testLead
      ? { classification: "prospect", errored: false, reason: "test lead" }
      : await reviewSubmission({
        name,
        email,
        company: "",
        service: "price-sheet",
        message: "Free price sheet download",
      });
    if (review.classification === "vendor") {
      console.log("[price-sheet] AI flagged as vendor:", { email, reason: review.reason });
      flagged = flagged || `AI vendor check: ${review.reason}`;
    }
    if (review.errored) console.warn("[price-sheet] AI review errored, failing open:", review.reason);

    // --- The copy to keep. The download already happened on the page, so a
    // failed send is logged, not shown as a failure to the person. ---
    const url = sheetUrl(request);
    const firstName = esc(String(name).trim().split(/\s+/)[0]);
    const delivery = await sendMail({
      to: email,
      subject: "Your price sheet: 3 prices to put on your website",
      replyTo: "info@aspbranding.com",
      html: `
        <p>Hey ${firstName},</p>
        <p>Here's your copy of the price sheet, so you have it to keep.</p>
        <p><a href="${url}"
              style="display:inline-block;padding:12px 22px;border-radius:10px;
                     background:#2E7DFF;color:#ffffff;font-weight:600;
                     text-decoration:none">Download the price sheet</a></p>
        <p>Start with your fee, because you already know the number. Fill in the blanks, cut anything that isn't true for your business and run the five checks at the bottom before you post it.</p>
        <p>If someone else runs your website, fill in the sheet and send it to them. Ask them to put the fee near the top of your home page and contact page, next to your phone number.</p>
        <p>If you'd like help with it, you can book a strategy call at
           <a href="https://www.aspbranding.com/strategy-call">aspbranding.com/strategy-call</a>.</p>
        <p>Joel Keith<br/>ASP</p>
        <p style="color:#888;font-size:12px">
          Direct link if the button doesn't work: <a href="${url}">${url}</a>
        </p>
      `,
    });
    if (!delivery.ok) console.error("[price-sheet] copy email FAILED:", delivery.reason, { email });

    const [first, ...rest] = String(name).trim().split(/\s+/);
    const metaStatus = flagged ? "skipped (flagged)" : await sendMetaEvent({
      eventName: "Lead",
      eventId:
        typeof body.metaEventId === "string" && /^[\w-]{8,80}$/.test(body.metaEventId)
          ? body.metaEventId
          : `lead-${Date.now()}`,
      eventSourceUrl: request.headers.get("referer") || undefined,
      ip: clientIp(request.headers),
      userAgent: request.headers.get("user-agent") || undefined,
      fbp: typeof body.fbp === "string" ? body.fbp : undefined,
      fbc: resolveFbc(
        typeof body.fbc === "string" ? body.fbc : undefined,
        typeof body.fbclid === "string" ? body.fbclid : undefined,
      ),
      user: { email, firstName: first, lastName: rest.join(" ") || undefined },
      test: testLead,
      customData: { content_name: "3 Prices Sheet" },
    });
    console.log("[price-sheet] meta capi:", metaStatus);

    const utmRows = UTM_KEYS.filter((k) => typeof body[k] === "string" && body[k])
      .map((k) => `<p><strong>${k}:</strong> ${esc(body[k])}</p>`)
      .join("");
    const notify = await sendMail({
      to: "info@aspbranding.com",
      subject: `${testLead ? "[TEST] " : ""}${flagged ? "[FLAGGED] " : ""}Price sheet download: ${name}`,
      replyTo: email,
      html: `
        <h2>New price sheet download</h2>
        ${flagged ? `<p style="color:#b45309"><strong>Spam check flagged this:</strong> ${esc(flagged)}. It came through anyway, so judge it yourself.</p>` : ""}
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Copy email sent:</strong> ${delivery.ok ? "Yes" : `No (${esc(delivery.reason)})`}</p>
        <hr />
        <p><strong>Marketing consent:</strong> ${esc(marketingConsent || "Not recorded")} — ${esc(consentText || "")} (${esc(consentAt || "")})</p>
        <hr />
        ${utmRows || "<p><em>No UTM parameters captured (direct visit).</em></p>"}
      `,
    });
    if (!notify.ok) console.error("[price-sheet] ASP notification failed:", notify.reason, { email });

    // Download list, so a signup survives a failed notification email.
    // Same workbook as the audit kit, tab "Price Sheet".
    const sheetId = process.env.AUDIT_KIT_SHEET_ID;
    if (sheetId) {
      const queued = await appendRow(sheetId, "'Price Sheet'!A:H", [
        new Date().toISOString().replace("T", " ").slice(0, 16),
        name,
        email,
        marketingConsent || "",
        typeof body.utm_source === "string" ? body.utm_source : "",
        typeof body.utm_content === "string" ? body.utm_content : "",
        testLead ? "TEST" : flagged ? "Flagged" : "New",
        flagged,
      ]);
      if (!queued.ok) console.error("[price-sheet] sheet append failed:", queued.reason, { email });
    }

    return NextResponse.json({ success: true, downloadUrl: SHEET_PATH });
  } catch (error) {
    console.error("Price sheet form error:", error);
    return NextResponse.json({ error: "Failed to process your request." }, { status: 500 });
  }
}
