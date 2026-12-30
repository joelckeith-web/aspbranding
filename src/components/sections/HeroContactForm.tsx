"use client";

import { useState } from "react";
import { isTestLead } from "@/lib/test-lead";

export function HeroContactForm() {
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (res.ok) {
        if (!isTestLead(String(data.get("email") ?? ""))) {
          window.gtag?.("event", "generate_lead", { event_category: "contact", event_label: "Hero contact form" });
        }
        setFormState("success");
        form.reset();
      } else {
        setFormState("error");
      }
    } catch {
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
          <h3 className="font-bold text-xl text-asp-blue mb-2">Message Sent!</h3>
          <p className="text-gray-500 text-sm">We&apos;ll get back to you within one business day.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-[var(--radius-asp-xl)] p-[2px] bg-asp-gradient-cta shadow-asp-xl">
      <div className="bg-white rounded-[calc(var(--radius-asp-xl)-2px)] p-6 md:p-8">
        <h3 className="font-bold text-xl text-asp-blue mb-1">Get Your Free Strategy Session</h3>
        <p className="text-gray-500 text-sm mb-6">No obligation — just actionable insights for your business.</p>

        <form data-clarity-mask="true" className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name *"
              required
              className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-sm"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address *"
              required
              className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-sm"
            />
            <select
              name="service"
              className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] bg-gray-50 border border-gray-200 text-gray-500 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-sm"
            >
              <option value="">Service Interest</option>
              <option value="local-seo">Local SEO</option>
              <option value="ppc">PPC Management</option>
              <option value="social-media">Social Media</option>
              <option value="web-design">Web Design</option>
              <option value="branding">Branding</option>
              <option value="consulting">Consulting</option>
            </select>
          </div>
          <textarea
            name="message"
            placeholder="Tell us about your project *"
            rows={3}
            required
            className="w-full px-4 py-3 rounded-[var(--radius-asp-md)] bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-asp-blue focus:ring-2 focus:ring-asp-blue/20 transition-all outline-none text-sm resize-y"
          />
          <label className="flex items-start gap-3 text-gray-600 text-xs cursor-pointer">
            <input
              type="checkbox"
              name="marketingConsent"
              value="yes"
              required
              className="mt-0.5 w-4 h-4 rounded border-gray-300 accent-asp-blue flex-shrink-0"
            />
            <span>
              I agree to receive marketing and promotional emails from ASP and to be subscribed to the ASP newsletter. Unsubscribe anytime.
            </span>
          </label>
          {formState === "error" && (
            <p className="text-error text-xs">Something went wrong. Please try again.</p>
          )}
          <button
            type="submit"
            disabled={formState === "sending"}
            className="w-full bg-asp-blue text-white font-bold py-3.5 px-6 rounded-[var(--radius-asp-md)] hover:bg-asp-blue-dark transition-all duration-150 text-sm disabled:opacity-50"
          >
            {formState === "sending" ? "Sending..." : "Get My Free Strategy Session"}
          </button>
          <p className="text-gray-400 text-xs text-center">
            Free 30-min call with a senior strategist. No hard sells.
          </p>
        </form>
      </div>
    </div>
  );
}
