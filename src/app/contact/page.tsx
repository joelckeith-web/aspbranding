"use client";

// Note: client component — page-level metadata lives in the app router
// convention but cannot be exported from a "use client" file. The title
// and description for this route are set via the head.tsx sibling below.
import { Hero } from "@/components/sections/Hero";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABand } from "@/components/sections/CTABand";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BreadcrumbSchema } from "@/components/schema/StructuredData";
import { BUSINESS } from "@/lib/constants";
import { ContactForm } from "@/components/sections/ContactForm";
import faqData from "@/data/faq.json";

export default function ContactPage() {
  return (
    <main id="primary" className="site-main">
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.aspbranding.com/" }, { name: "Contact", url: "https://www.aspbranding.com/contact" }]} />
      <Hero
        eyebrow="Get Started"
        heading="Let's build your<br><span class='hero-text-gradient'>growth system.</span>"
        subheading="Tell us about your business and we'll come back with a clear next step — even if we're not the right fit. No obligation, no hard sell."
        bgType="image"
        imageUrl="/images/industries/hvac-viking.jpg"
        imagePosition="center center"
      />

      <section className="pb-10 md:pb-12 lg:pb-14 2xl:pb-24 bg-asp-surface-light relative z-20 flex flex-col overflow-visible">
        {/* Contact Cards — 2 centered, dark, blue-light text */}
        <div
          className="w-full max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16"
          style={{ marginTop: "-80px" }}
        >
          <ScrollReveal animation="stagger">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-3xl mx-auto">
              {/* Phone */}
              <div
                className="bg-white rounded-[var(--radius-asp-xl)] p-8 md:p-10 text-center border border-gray-100"
                style={{ boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
              >
                <div className="w-16 h-16 rounded-full bg-asp-blue/10 flex items-center justify-center mx-auto mb-5">
                  <svg
                    className="w-7 h-7 text-asp-blue"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-lg text-asp-blue mb-2">Call Us</h3>
                <a
                  href={`tel:${BUSINESS.phoneLink}`}
                  className="text-gray-600 hover:text-asp-blue transition-colors no-underline text-lg font-medium"
                >
                  {BUSINESS.phone}
                </a>
                <p className="text-gray-400 text-sm mt-2">Mon–Fri, 9am–5pm CST</p>
              </div>

              {/* Email */}
              <div
                className="bg-white rounded-[var(--radius-asp-xl)] p-8 md:p-10 text-center border border-gray-100"
                style={{ boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
              >
                <div className="w-16 h-16 rounded-full bg-asp-blue/10 flex items-center justify-center mx-auto mb-5">
                  <svg
                    className="w-7 h-7 text-asp-blue"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-lg text-asp-blue mb-2">Email Us</h3>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-gray-600 hover:text-asp-blue transition-colors no-underline text-lg font-medium"
                >
                  {BUSINESS.email}
                </a>
                <p className="text-gray-400 text-sm mt-2">We reply within 24 hours</p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 2xl:gap-16">
            {/* Left: Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <h2 className="font-black text-3xl md:text-4xl text-asp-blue mb-4">
                  Send Us a Message
                </h2>
                <p className="text-gray-500 mb-8 text-lg">
                  Tell us about your business and goals. We&apos;ll get back to you with actionable insights — even if we&apos;re not the right fit.
                </p>

                <div className="bg-white rounded-[var(--radius-asp-xl)] shadow-asp-md p-8 md:p-10 border border-gray-100">
                  <ContactForm label="Contact page" />
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              <ScrollReveal>
                <div className="bg-asp-gradient-hero rounded-[var(--radius-asp-xl)] p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="relative z-10">
                    <h3 className="font-bold text-xl text-white mb-6">What to Expect</h3>
                    <div className="space-y-5">
                      {[
                        "Free 30-minute strategy call with a senior operator",
                        "Custom growth audit of your current marketing",
                        "Actionable recommendations — even if we're not the right fit",
                        "No pressure, no hard sells — just honest insight",
                      ].map((text, i) => (
                        <div key={i} className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                            <span className="font-bold text-sm text-asp-blue-light">{i + 1}</span>
                          </div>
                          <p className="text-white/85 text-sm leading-relaxed pt-1">{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-asp-gradient-hero rounded-[var(--radius-asp-xl)] p-8 text-white relative overflow-hidden">
                  <h3 className="font-bold text-lg text-white mb-4">Trusted Partners</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { file: "google-partner-light.png", alt: "Google Partner" },
                      { file: "meta-business-partner.webp", alt: "Meta Business Partner" },
                      { file: "nahb-light.png", alt: "NAHB" },
                      { file: "superior-service-color.png", alt: "Superior Service" },
                    ].map((badge) => (
                      <div key={badge.alt} className="flex items-center justify-center p-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/images/badges/${badge.file}`}
                          alt={badge.alt}
                          className="h-16 w-auto object-contain"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-white rounded-[var(--radius-asp-xl)] shadow-asp-md p-8 border border-gray-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                    <h3 className="font-bold text-lg text-asp-blue">Quick Response</h3>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    We typically respond to inquiries within one business day. For urgent matters, call us directly.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion faqs={faqData.contact} />

      <CTABand
        heading="Prefer to Talk?"
        subheading={`Call us at ${BUSINESS.phone} for a no-obligation conversation about your business goals.`}
        buttonText={BUSINESS.phone}
        buttonUrl={`tel:${BUSINESS.phoneLink}`}
      />
    </main>
  );
}
