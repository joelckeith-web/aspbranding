"use client";

// The site's contact form (honeypot, 3-second time gate, reCAPTCHA Enterprise,
// /api/contact). Lifted out of the contact page unchanged so the homepage CTA
// can use the same working form. `label` names the form in the GA4 lead event.
import { useEffect, useRef, useState } from "react";
import { isTestLead } from "@/lib/test-lead";

declare global {
  interface Window {
    grecaptcha?: {
      enterprise?: {
        ready: (cb: () => void) => void;
        execute: (siteKey: string, opts: { action: string }) => Promise<string>;
      };
    };
  }
}

const RECAPTCHA_ACTION = "contact_submit";

const GROWTH_PACKAGES = [
  { value: "foundation", label: "Foundation — $2,500/mo" },
  { value: "growth", label: "Growth — $3,850/mo" },
  { value: "premier", label: "Premier Partnership — custom" },
  { value: "website-aeo", label: "AEO + Website — $1,250/mo" },
  { value: "local-seo-pro", label: "Local SEO Pro — $1,200/mo" },
  { value: "content-package", label: "Content Creation Package — $499/mo" },
  { value: "fractional", label: "Fractional C-Suite — custom" },
  { value: "other", label: "Not sure yet — help me figure it out" },
];

export function ContactForm({ label, idPrefix = "" }: { label: string; idPrefix?: string }) {
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const recaptchaLoaded = useRef(false);
  const mountedAt = useRef<number>(0);

  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  useEffect(() => {
    mountedAt.current = Date.now();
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

    // Honeypot — silent success if filled.
    if (payload.website) {
      setFormState("success");
      form.reset();
      return;
    }

    // Time-gate — anything under 3 seconds is bot behaviour.
    const formTime = Date.now() - mountedAt.current;
    if (formTime < 3000) {
      setFormState("error");
      setErrorMsg("Please take a moment before submitting.");
      return;
    }
    payload.formTime = formTime;

    // reCAPTCHA Enterprise token
    if (
      recaptchaSiteKey &&
      typeof window !== "undefined" &&
      window.grecaptcha?.enterprise
    ) {
      try {
        await new Promise<void>((resolve) =>
          window.grecaptcha!.enterprise!.ready(resolve)
        );
        const token = await window.grecaptcha.enterprise.execute(recaptchaSiteKey, {
          action: RECAPTCHA_ACTION,
        });
        payload.recaptchaToken = token;
        payload.recaptchaAction = RECAPTCHA_ACTION;
      } catch {
        setFormState("error");
        setErrorMsg("reCAPTCHA check failed. Please refresh and try again.");
        return;
      }
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        // Verified submit only — never on the honeypot path above.
        if (!isTestLead(String(payload.email ?? ""))) {
          window.gtag?.("event", "generate_lead", { event_category: "contact", event_label: label });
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

  return (
    <>
    {formState === "success" ? (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-success"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-bold text-xl text-asp-blue mb-2">Message Sent!</h3>
        <p className="text-gray-500">
          We&apos;ll get back to you within one business day.
        </p>
      </div>
    ) : (
      <form data-clarity-mask="true" className="space-y-6" onSubmit={handleSubmit}>
        {/* Honeypot — hidden from real users + assistive tech, bots fill it */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "-10000px",
            top: "auto",
            width: "1px",
            height: "1px",
            overflow: "hidden",
          }}
        >
          <label>
            Website (do not fill)
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor={`${idPrefix}name`}
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Full Name
            </label>
            <input
              type="text"
              id={`${idPrefix}name`}
              name="name"
              required
              className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] border border-gray-200 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-base"
            />
          </div>
          <div>
            <label
              htmlFor={`${idPrefix}email`}
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id={`${idPrefix}email`}
              name="email"
              required
              className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] border border-gray-200 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-base"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor={`${idPrefix}phone`}
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id={`${idPrefix}phone`}
              name="phone"
              className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] border border-gray-200 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-base"
            />
          </div>
          <div>
            <label
              htmlFor={`${idPrefix}company`}
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Company / Business Name
            </label>
            <input
              type="text"
              id={`${idPrefix}company`}
              name="company"
              required
              className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] border border-gray-200 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-base"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor={`${idPrefix}service`}
            className="block text-sm font-bold text-gray-700 mb-2"
          >
            What growth package are you interested in?
          </label>
          <select
            id={`${idPrefix}service`}
            name="service"
            required
            className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] border border-gray-200 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-base bg-white"
            defaultValue=""
          >
            <option value="" disabled>
              Select a package...
            </option>
            {GROWTH_PACKAGES.map((pkg) => (
              <option key={pkg.value} value={pkg.value}>
                {pkg.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor={`${idPrefix}message`}
            className="block text-sm font-bold text-gray-700 mb-2"
          >
            Tell us about your business
          </label>
          <textarea
            id={`${idPrefix}message`}
            name="message"
            rows={5}
            required
            className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] border border-gray-200 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-base resize-y"
          />
        </div>
        <label className="flex items-start gap-3 text-gray-600 text-sm cursor-pointer">
          <input
            type="checkbox"
            name="marketingConsent"
            value="yes"
            required
            className="mt-0.5 w-4 h-4 rounded border-gray-300 accent-asp-blue flex-shrink-0"
          />
          <span>
            I agree to receive marketing and promotional emails from ASP and to be subscribed to the ASP newsletter. You can unsubscribe at any time.
          </span>
        </label>
        {formState === "error" && (
          <p className="text-error text-sm">
            {errorMsg || "Something went wrong. Please try again or email us directly."}
          </p>
        )}
        <button
          type="submit"
          disabled={formState === "sending"}
          className="inline-block bg-asp-blue text-white font-bold py-4 px-8 rounded-[var(--radius-asp-md)] hover:bg-asp-blue-dark transition-all duration-150 text-base disabled:opacity-50"
        >
          {formState === "sending" ? "Sending..." : "Send Message"}
        </button>
        <p className="text-xs text-gray-400 mt-4">
          Protected by reCAPTCHA. Google{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-asp-blue"
          >
            Privacy
          </a>{" "}
          &middot;{" "}
          <a
            href="https://policies.google.com/terms"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-asp-blue"
          >
            Terms
          </a>
          .
        </p>
      </form>
    )}
    </>
  );
}
