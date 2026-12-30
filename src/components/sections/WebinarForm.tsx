"use client";

// Registration form for the live audit workshop.
//
// Fields: name, email, business website, revenue range, optional phone. The
// revenue range is the one qualifier — under-$500K registrants are welcome on
// the webinar but usually not a fit for a follow-up call.
//
// On a verified submit the browser fires CompleteRegistration (pixel) and the
// server fires the CAPI twin with the same event ID. Retargeting ad sets
// exclude registrants on this event, so it must never fire on page load.
import { useEffect, useRef, useState } from "react";
import { metaCookies, newEventId } from "@/lib/meta-browser";
import { isTestLead } from "@/lib/test-lead";
import { REVENUE_RANGES, WEBINAR_NAME } from "@/lib/webinar";

const RECAPTCHA_ACTION = "webinar_register";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

const inputClass =
  "w-full px-4 py-3 rounded-[var(--radius-asp-md)] bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-sm";

// Byte-identical to the wording rendered above the button.
const CONSENT_TEXT =
  "Yes, ASP can email me about the workshop and send marketing updates. I can unsubscribe any time.";

export function WebinarForm({
  heading,
  subtext,
  submitLabel,
  endpoint = "/api/webinar",
  eventLabel = WEBINAR_NAME,
  trades,
  websiteOptional = false,
}: {
  heading: string;
  subtext: string;
  submitLabel: string;
  /** Registration route. Defaults to the December 9 handler. */
  endpoint?: string;
  eventLabel?: string;
  /** When set, a required "What is your trade?" select is shown. */
  trades?: readonly string[];
  websiteOptional?: boolean;
}) {
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [consent, setConsent] = useState(false);
  const [utm, setUtm] = useState<Record<string, string>>({});
  const recaptchaLoaded = useRef(false);
  const mountedAt = useRef<number>(0);

  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  useEffect(() => {
    mountedAt.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    const captured: Record<string, string> = {};
    for (const key of UTM_KEYS) {
      const v = params.get(key);
      if (v) captured[key] = v;
    }
    setUtm(captured);

    if (!recaptchaSiteKey || recaptchaLoaded.current) return;
    if (document.querySelector(`script[src*="recaptcha/enterprise.js"]`)) {
      recaptchaLoaded.current = true;
      return;
    }
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/enterprise.js?render=${recaptchaSiteKey}`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
    recaptchaLoaded.current = true;
  }, [recaptchaSiteKey]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("sending");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload: Record<string, string | number> = Object.fromEntries(
      Array.from(data.entries()).map(([k, v]) => [k, String(v)])
    );

    const metaEventId = newEventId("reg");
    payload.metaEventId = metaEventId;
    const { fbp, fbc } = metaCookies();
    if (fbp) payload.fbp = fbp;
    if (fbc) payload.fbc = fbc;

    // Honeypot: no client short-circuit. The server flags it instead of
    // dropping it (same as the frameworks form since 10/16).

    const formTime = Date.now() - mountedAt.current;
    if (formTime < 3000) {
      setFormState("error");
      setErrorMsg("Please take a moment before submitting.");
      return;
    }
    payload.formTime = formTime;

    payload.marketingConsent = consent ? "Yes" : "No";
    payload.consentText = CONSENT_TEXT;
    payload.consentAt = new Date().toISOString();

    if (recaptchaSiteKey && typeof window !== "undefined" && window.grecaptcha?.enterprise) {
      try {
        await new Promise<void>((resolve) => window.grecaptcha!.enterprise!.ready(resolve));
        const token = await window.grecaptcha.enterprise.execute(recaptchaSiteKey, {
          action: RECAPTCHA_ACTION,
        });
        payload.recaptchaToken = token;
        payload.recaptchaAction = RECAPTCHA_ACTION;
      } catch {
        setFormState("error");
        setErrorMsg("Verification failed. Please refresh and try again.");
        return;
      }
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        // Routes that report tracking (January on) say whether the sign-up
        // counts for Meta. The December route sends no "track", so it fires
        // as before.
        const ok = await res.json().catch(() => ({}));
        const track: { registration?: boolean; qualified?: boolean } | undefined = ok?.track;
        if (typeof window !== "undefined" && !isTestLead(payload.email)) {
          if (!track || track.registration) {
            window.fbq?.(
              "track",
              "CompleteRegistration",
              { content_name: `Webinar: ${eventLabel}` },
              { eventID: metaEventId },
            );
          }
          if (track?.qualified) {
            window.fbq?.(
              "trackCustom",
              "QualifiedRegistration",
              { content_name: `Webinar: ${eventLabel}` },
              { eventID: `${metaEventId}-q` },
            );
          }
          window.gtag?.("event", "sign_up", {
            method: "webinar",
            event_label: eventLabel,
          });
        }
        setFormState("success");
        form.reset();
      } else {
        const body = await res.json().catch(() => ({}));
        setErrorMsg(body?.error || "Something went wrong. Please try again.");
        setFormState("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again or email us directly.");
      setFormState("error");
    }
  }

  if (formState === "success") {
    return (
      <div className="relative rounded-[var(--radius-asp-xl)] p-[2px] bg-asp-gradient-cta">
        <div className="bg-white rounded-[calc(var(--radius-asp-xl)-2px)] p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-bold text-xl text-asp-blue mb-2">You&apos;re registered.</h3>
          <p className="text-gray-500 text-sm">
            Check your email for the details. If you do not see it, check your spam folder, then
            email{" "}
            <a href="mailto:info@aspbranding.com" className="underline hover:text-asp-blue">
              info@aspbranding.com
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-[var(--radius-asp-xl)] p-[2px] bg-asp-gradient-cta shadow-asp-xl">
      <div className="bg-white rounded-[calc(var(--radius-asp-xl)-2px)] p-6 md:p-8">
        <h3 className="font-bold text-xl text-asp-blue mb-1">{heading}</h3>
        <p className="text-gray-500 text-sm mb-6">{subtext}</p>

        <form data-clarity-mask="true" className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" name="name" placeholder="Full Name *" required className={inputClass} />
            <input type="email" name="email" placeholder="Email Address *" required className={inputClass} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="websiteUrl"
              inputMode="url"
              placeholder={websiteOptional ? "Business Website (optional)" : "Business Website *"}
              required={!websiteOptional}
              className={inputClass}
            />
            <input type="tel" name="phone" placeholder="Phone (optional)" className={inputClass} />
          </div>
          {trades && (
            <select name="trade" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                What is your trade? *
              </option>
              {trades.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
          <select name="revenueRange" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Annual revenue *
            </option>
            {REVENUE_RANGES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="fax"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {Object.entries(utm).map(([k, v]) => (
            <input key={k} type="hidden" name={k} value={v} />
          ))}

          {formState === "error" && <p className="text-error text-xs">{errorMsg}</p>}

          <label className="flex items-start gap-2 text-gray-500 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="w-4 h-4 mt-0.5 shrink-0 rounded border-gray-300 accent-asp-blue"
            />
            <span>
              {CONSENT_TEXT} See our{" "}
              <a href="/privacy-policy" className="underline hover:text-asp-blue">
                Privacy Policy
              </a>
              .
            </span>
          </label>

          <button
            type="submit"
            disabled={formState === "sending"}
            className="w-full bg-asp-gradient-cta text-white font-semibold py-3.5 rounded-[var(--radius-asp-md)] shadow-asp-md hover:shadow-asp-lg transition-all disabled:opacity-60"
          >
            {formState === "sending" ? "Sending…" : submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
}
