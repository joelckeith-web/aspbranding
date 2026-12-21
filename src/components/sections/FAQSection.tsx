"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FaqPageSchema } from "@/components/schema/StructuredData";

export type FAQItem = { q: string; a: string };

const DEFAULT_FAQS: FAQItem[] = [
  {
    q: "What trades do you actually work with?",
    a: "We specialize in home service businesses — HVAC, plumbing, electrical, roofing, home inspection, pressure washing, pest control, landscaping, appliance repair, restoration, flooring, remodeling, and most adjacent trades. If you rely on local leads to grow, there's a good chance we've worked with a business like yours.",
  },
  {
    q: "What makes ASP different from other home service marketing agencies?",
    a: "Three things. First, you own every asset we build — website, data, content, automations — no handover fees. Second, we're a Housecall Pro Affiliate and we integrate the HCP AI stack, not just run ads on top of it. Third, every system we ship has been tested on our own book of business or our existing clients before it touches yours.",
  },
  {
    q: "How much does ASP cost?",
    a: "AEO + Website is $1,250 a month and includes a new custom website with 75+ pages at launch. The full Growth System is $2,500 a month for Foundation and $3,850 for Growth. Premier is priced per engagement. Local SEO Pro is $1,200 a month and the Content Creation Package is $499. Ad spend is paid straight to the ad platforms from your own accounts. It is never part of our fee, and we never mark it up. Contracts run at least 6 months, and most clients sign for 12.",
  },
  {
    q: "If I leave ASP, do I keep my website and ad accounts?",
    a: "Yes. Your domain, website code, ad accounts and CRM data are set up in your name from day one, and you stay the primary owner of your Google Business Profile. The handover starts the day you give your 30-day notice. You have everything by the date your contract ends. There are no handover or exit fees.",
  },
  {
    q: "How quickly will I see results?",
    a: "It depends on your ad budget, industry, competition and service area. Typically, with AEO, you start seeing better results and page movement within 90 days. Ad campaigns take about 90 days to optimize, but you could see leads in as little as two weeks. SEO usually takes six to eight months before you see significant strides.",
  },
  {
    q: "Do I have to be on Housecall Pro or Jobber?",
    a: "No, but it helps. We're an Official Housecall Pro Affiliate Partner. If you're setting up Housecall Pro for the first time, we can help you get partner discounts on a new account. We also build custom Jobber integrations. For an outdoor living company, every website form creates the client in Jobber, or matches the existing one by email, and creates a request assigned to the right person by service type. If you're on Service Fusion or HubSpot, we can still tie leads to booked jobs. On anything else, we adapt the tracking to what you run.",
  },
  {
    q: "Can I start smaller than Foundation?",
    a: "Yes. You can start with AEO + Website at $1,250 a month: a new custom website with 75+ pages at launch, two blog posts a month and AEO tracked in Google's AI Overviews and AI Mode. Local SEO Pro ($1,200/mo) and the Content Creation Package ($499/mo) are also standalone, fully managed offers. Every one includes a quarterly review where we show you what stepping up to Foundation adds, with no pressure to upgrade before you're ready.",
  },
  {
    q: "What does Premier actually include?",
    a: "Everything in Growth, plus full-funnel marketing ownership across every channel you run, custom AI integrations beyond the HCP stack, quarterly business reviews with revenue planning, and dedicated account leadership. Premier is priced per engagement because the scope varies widely — operators at different revenue bands need different levels of depth. Book a conversation and we'll scope it.",
  },
];

export function FAQSection({
  items = DEFAULT_FAQS,
  eyebrow = "Questions, answered",
  heading = "Common questions from home service operators.",
  compact = false,
}: {
  items?: FAQItem[];
  eyebrow?: string;
  heading?: string;
  /** Wider column, tighter rows, all collapsed on load. Used on paid landing pages. */
  compact?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(compact ? null : 0);

  return (
    <>
      <FaqPageSchema items={items} />
    <section
      className={`${compact ? "py-12 md:py-16" : "py-16 md:py-20 lg:py-24 2xl:py-28"} bg-asp-surface-light`}
    >
      <div className={`${compact ? "max-w-5xl" : "max-w-3xl"} mx-auto px-4 sm:px-6 lg:px-8`}>
        <ScrollReveal>
          <div className="text-center mb-10 2xl:mb-14">
            <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-purple mb-4">
              {eyebrow}
            </span>
            <h2 className="font-black text-3xl md:text-4xl 2xl:text-5xl text-asp-blue leading-tight">
              {heading}
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className={compact ? "space-y-2" : "space-y-3"}>
            {items.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className={`rounded-[var(--radius-asp-xl)] border transition-all ${
                    isOpen
                      ? "border-asp-blue/30 bg-white shadow-asp-lg"
                      : "border-asp-blue/10 bg-white shadow-asp-md hover:border-asp-blue/20 hover:shadow-asp-lg"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className={`w-full flex items-center justify-between gap-4 text-left ${
                      compact ? "px-4 py-3.5 md:px-6 md:py-4" : "p-5 md:p-6"
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-base md:text-lg text-asp-blue">
                      {item.q}
                    </span>
                    <svg
                      className={`w-5 h-5 flex-shrink-0 text-asp-purple transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {/* Every answer is in the server HTML; closed ones are hidden with CSS. */}
                  <div
                    className={`${compact ? "px-4 md:px-6 pb-4" : "px-5 md:px-6 pb-5 md:pb-6"} -mt-1 ${isOpen ? "" : "hidden"}`}
                  >
                    <p className="text-asp-blue/75 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-bold text-asp-blue hover:text-asp-purple transition-colors"
            >
              Have a different question? Ask us
              <span aria-hidden>→</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
    </>
  );
}
