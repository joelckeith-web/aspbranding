import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/sections/Hero";
import { TestimonialAnchor } from "@/components/sections/TestimonialAnchor";
import { RelatedPages } from "@/components/sections/RelatedPages";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BreadcrumbSchema, ServiceSchema } from "@/components/schema/StructuredData";

export const metadata: Metadata = {
  title: "AI Integration for Housecall Pro and Jobber",
  description:
    "Official Housecall Pro Affiliate Partner. We set up HCP's AI tools and build custom Jobber integrations for home service businesses.",
};

const CAPABILITIES = [
  {
    title: "CSR AI",
    tagline: "Calls covered after hours.",
    body: "HCP's CSR AI answers calls and books jobs using your business information and customer data. We recommend running it after hours and on weekends, when nobody is in the office. We set up CSR AI for your business.",
  },
  {
    title: "Job Attribution",
    tagline: "Know which marketing dollar earned which job.",
    body: "Every lead tagged with its source channel, tracked from first touch to booked revenue inside HCP. Google Ads, LSA, Meta, GBP, organic, direct — all reported against cost-per-booked-job, not cost-per-click.",
  },
  {
    title: "Follow-Up Automation",
    tagline: "Quote sent → job booked. Without manual chase.",
    body: "Quote-to-close sequences, maintenance reminders, win-back, review requests. Built on the HCP event model so every trigger fires from real business activity, not a spreadsheet.",
  },
  {
    title: "Attribution into Ad Platforms",
    tagline: "Feed closed revenue back to Google and Meta.",
    body: "Offline conversion import. The ad platforms learn which clicks turned into booked jobs, which turned into real revenue, and start bidding against revenue, not leads.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Growth Audit",
    body: "We map your current stack: CRM, ad accounts, attribution, follow-up and reporting. Then we find where revenue is leaking. Usually it's one of three things: no tracking, ads that aren't talking to Google Ads correctly, or outdated ads that cost too much.",
  },
  {
    step: "02",
    title: "Housecall Pro or Jobber setup",
    body: "If you're new to HCP, we set you up under the Housecall Pro affiliate program, where new-account discounts apply. If you're already on HCP or Jobber, we audit the setup and fix what's misaligned.",
  },
  {
    step: "03",
    title: "AI Deployment",
    body: "CSR AI set up, attribution wired into your ad platforms, and follow-up automation built for how you sell.",
  },
  {
    step: "04",
    title: "Reporting & Iteration",
    body: "Monthly review against booked revenue. What the system delivered, what it missed, what changes next. Marketing and operations on the same dashboard.",
  },
];

const AI_VS_SLOP = [
  {
    title: "Real AI",
    bullets: [
      "Built into the field software you already run, Housecall Pro or Jobber.",
      "Every automation is tied to a measurable outcome: booked jobs, attributed revenue and faster response times.",
      "Configured by people who understand home service operations, not just tech demos.",
    ],
    positive: true,
  },
  {
    title: "AI Slop",
    bullets: [
      "ChatGPT writing generic blog posts at 1,500 words that never rank and never convert.",
      "Standalone AI tools that don\u2019t integrate with your CRM, leaving data in silos.",
      "Chatbots that frustrate buyers, miss context, and lose the lead.",
      "Agencies selling \u201cAI strategy\u201d without shipping a single working integration.",
    ],
    positive: false,
  },
];

const JOBBER_BUILDS = [
  {
    title: "An outdoor living company",
    body: "Every website form creates a Jobber client, matched by email when the client already exists. New clients get the marketing source saved to the record. The form also creates a request titled by service type (Design, Install or Landscape Management) and assigns it to whoever handles that work. Jobber can color the schedule by a keyword in the title. With those color rules set, each lead shows in its service type's color once it's scheduled.",
  },
  {
    title: "A kitchen and bath design studio",
    body: "Every inquiry creates or matches the client, adds the property when an address is given, and creates a Consultation request assigned to the owner. The full inquiry is pinned as notes on the request and the client record. The first call starts with everything the homeowner already said.",
  },
];

const FAQS = [
  {
    question: "What AI comes built into Housecall Pro?",
    answer:
      "Housecall Pro calls it the AI Team: Marketing AI, CSR AI, Analyst AI, Coach AI and Help AI. Every HCP plan includes the AI Team. CSR AI's call answering is a paid add-on you switch on. It can answer calls and book jobs using your business information.",
  },
  {
    question: "Should AI answer my calls around the clock?",
    answer:
      "No. Our recommendation is to use AI answering only outside business hours: nights, weekends and holidays, when nobody is in the office. During the day, your team answers. The AI catches the calls you would have missed.",
  },
  {
    question: "Is Housecall Pro's CSR AI better than a standalone AI answering service?",
    answer:
      "If you're on Housecall Pro, start with CSR AI. It works from your HCP business information and customer data, so the call and the job end up in the same record. A standalone answering tool can work. But unless it's connected to your CRM, somebody ends up retyping every booking.",
  },
  {
    question: "Do you work with Jobber?",
    answer:
      "Yes. We build custom integrations that send each website lead into Jobber as a request, on a new client or the matching existing one. Each request is assigned to the right person and labeled by service type. Our Jobber page covers how it works.",
  },
  {
    question: "Do I get a discount on Housecall Pro through ASP?",
    answer:
      "On new HCP accounts only. If you already use HCP, we audit your setup and fix what's misaligned instead.",
  },
  {
    question: "Is ASP part of Housecall Pro or Jobber?",
    answer:
      "No. ASP is a separate marketing agency. We're an Official Housecall Pro Affiliate Partner, and we build Jobber integrations for clients who already run Jobber. The software belongs to Housecall Pro and Jobber. The setup work on this page is ASP's.",
  },
  {
    question: "What does AI integration cost?",
    answer:
      "HCP AI onboarding comes with the Growth plan. Jobber integrations are custom-quoted based on what you need. Prices for each plan are on our pricing page.",
  },
];

export default function AIIntegrationPage() {
  return (
    <main id="primary" className="site-main">
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.aspbranding.com/" }, { name: "AI Integration", url: "https://www.aspbranding.com/ai-integration" }]} />
      <ServiceSchema
        name="AI Integration for Home Service Businesses"
        description="Official Housecall Pro Affiliate Partner. We set up HCP's AI tools and build custom Jobber integrations for home service businesses."
        url="https://www.aspbranding.com/ai-integration"
        serviceType="AI Integration Services"
      />
      <Hero
        eyebrow="AI + Housecall Pro + Jobber"
        heading="Housecall Pro and Jobber AI Integrations<br><span class='hero-text-gradient'>for Home Service Businesses</span>"
        subheading="As an Official Housecall Pro Affiliate Partner, we set up HCP's AI tools. On Jobber, we build custom integrations that put every website lead in the right hands."
        ctaText="Book a growth audit"
        ctaUrl="/contact?topic=hcp"
        cta2Text="Run the Growth Diagnostic"
        cta2Url="/diagnostic"
        bgType="image"
        imageUrl="/images/backgrounds/hero-trades-2.jpg"
        imagePosition="center center"
      />

      {/* HCP Affiliate badge strip */}
      <section className="relative py-12 md:py-14 bg-asp-black text-white overflow-hidden">
        <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-1/2 -bottom-1/2 left-[35%] w-[18vw] max-w-[260px] bg-white/[0.05]"
            style={{ transform: "rotate(12deg)" }}
          />
          <div
            className="absolute -top-1/2 -bottom-1/2 left-[58%] w-[12vw] max-w-[180px] bg-white/[0.03]"
            style={{ transform: "rotate(12deg)" }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 50% 60% at 15% 50%, rgba(76, 201, 240, 0.2), transparent 70%), radial-gradient(ellipse 50% 60% at 90% 50%, rgba(76, 201, 240, 0.12), transparent 70%)",
            }}
          />
        </div>
        <div className="relative z-10 max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
            <ScrollReveal>
              <div>
                <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-blue-light mb-3">
                  Housecall Pro Affiliate
                </span>
                <h2 className="font-black text-3xl md:text-4xl 2xl:text-5xl mb-4 leading-tight">
                  What Housecall Pro&apos;s AI Team does, and where ASP starts
                </h2>
                <p className="text-white/75 text-base lg:text-lg leading-relaxed mb-4">
                  Housecall Pro comes with built-in AI it calls the AI Team: Marketing AI, CSR AI, Analyst AI, Coach AI and Help AI. Every HCP plan includes the AI Team. CSR AI&apos;s call answering is a paid add-on you switch on. The tools are already there. Setting them up for your business is where ASP starts. This is part of <Link href="/growth-system" className="text-asp-blue-light hover:text-white font-semibold underline">the Growth System</Link>.
                </p>
                <p className="text-asp-blue-light text-base lg:text-lg font-semibold leading-relaxed">
                  Switching to HCP or setting up for the first time? Partner discounts available — on new HCP accounts only.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="relative flex items-center justify-center lg:justify-end">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-30 blur-3xl pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(76, 201, 240, 0.35), transparent 70%)",
                  }}
                />
                <Image
                  src="/partners/hcp-logo-white.png"
                  alt="Housecall Pro"
                  width={600}
                  height={128}
                  className="relative w-full h-auto max-w-[420px] lg:max-w-[500px]"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-16 md:py-20 lg:py-24 2xl:py-32 bg-asp-black text-white overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(76, 201, 240, 0.16), transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-blue-light mb-4">
                What we configure in Housecall Pro
              </span>
              <h2 className="font-black text-3xl md:text-4xl 2xl:text-5xl mb-4">
                Four AI integrations. One operating system for your marketing.
              </h2>
              <p className="text-white/70 text-lg">
                Focused on what moves the revenue number for home service operators today &mdash; lead capture, attribution, and follow-up. Every capability runs inside Housecall Pro and plugs into the same reporting.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="stagger">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {CAPABILITIES.map((c) => (
                <div
                  key={c.title}
                  className="rounded-[var(--radius-asp-xl)] bg-white/[0.03] border border-asp-blue-light/25 hover:border-asp-blue-light/60 transition-colors p-7 lg:p-8"
                >
                  <div className="font-bold text-xs uppercase tracking-widest text-asp-blue-light mb-2">
                    {c.tagline}
                  </div>
                  <h3 className="font-black text-xl 2xl:text-2xl text-white mb-3">
                    {c.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Jobber */}
      <section className="py-16 md:py-20 lg:py-24 bg-asp-surface-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-purple mb-4">
                On Jobber
              </span>
              <h2 className="font-black text-3xl md:text-4xl 2xl:text-5xl text-asp-blue mb-4">
                Jobber integrations that put every website lead in the right hands
              </h2>
              <p className="text-gray-600 text-lg">
                Jobber&apos;s AI Receptionist answers calls and texts and creates a work request for you to review. Website leads are a different problem. Jobber&apos;s own help center says Google Analytics 4 tracking may not work reliably on an embedded Jobber form. So we build your website&apos;s form to create the request in Jobber directly, on a new client or the matching existing one. New clients get the marketing source saved on their record.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="stagger">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {JOBBER_BUILDS.map((b) => (
                <div
                  key={b.title}
                  className="rounded-[var(--radius-asp-xl)] border border-gray-200 p-7 lg:p-8 bg-white shadow-asp-sm"
                >
                  <h3 className="font-black text-xl text-asp-blue mb-2">{b.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{b.body}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="text-center mt-10">
              <Link
                href="/jobber"
                className="inline-flex items-center gap-2 font-bold text-asp-blue hover:text-asp-purple transition-colors"
              >
                See how we work with Jobber
                <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-purple mb-4">
                How we deploy
              </span>
              <h2 className="font-black text-3xl md:text-4xl 2xl:text-5xl text-asp-blue mb-4">
                Four steps. Proven, then next.
              </h2>
              <p className="text-gray-600 text-lg">
                We don&apos;t switch everything on at once. Each piece gets set up, checked and tied to a revenue outcome before we move to the next.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="stagger">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {PROCESS.map((p) => (
                <div
                  key={p.step}
                  className="rounded-[var(--radius-asp-xl)] border border-gray-200 p-7 lg:p-8 bg-white shadow-asp-sm"
                >
                  <div className="font-black text-4xl text-asp-purple mb-3 leading-none">
                    {p.step}
                  </div>
                  <h3 className="font-black text-xl text-asp-blue mb-2">{p.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Real AI vs AI Slop */}
      <section className="relative py-16 md:py-20 lg:py-24 bg-asp-black text-white overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(159, 76, 255, 0.15), transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-purple mb-4">
                The distinction
              </span>
              <h2 className="font-black text-3xl md:text-4xl 2xl:text-5xl mb-4">
                Real AI, not AI slop.
              </h2>
              <p className="text-white/70 text-lg">
                The AI wave brought out a lot of noise. Here&apos;s how we draw the line.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="stagger">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {AI_VS_SLOP.map((col) => (
                <div
                  key={col.title}
                  className={`rounded-[var(--radius-asp-2xl)] p-7 lg:p-9 border-2 ${
                    col.positive
                      ? "bg-white/[0.04] border-asp-blue-light/50"
                      : "bg-white/[0.02] border-white/10"
                  }`}
                >
                  <h3
                    className={`font-black text-2xl mb-5 ${
                      col.positive ? "text-asp-blue-light" : "text-white/50 line-through"
                    }`}
                  >
                    {col.title}
                  </h3>
                  <ul className="space-y-3">
                    {col.bullets.map((b, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-3 text-sm lg:text-base ${
                          col.positive ? "text-white/85" : "text-white/50"
                        }`}
                      >
                        <span
                          aria-hidden
                          className={`mt-1 flex-shrink-0 w-4 h-4 ${
                            col.positive ? "text-asp-blue-light" : "text-white/30"
                          }`}
                        >
                          {col.positive ? "✓" : "✗"}
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <RelatedPages
        items={[
          {
            label: "Pillar",
            href: "/growth-system",
            title: "The Growth System",
            body: "AI Integration is one pillar inside the Growth System. See how marketing, operations, and follow-up integrate into a single stack.",
          },
          {
            label: "Pricing",
            href: "/pricing",
            title: "Pricing & tiers",
            body: "HCP onboarding starts in Growth. Premier adds custom AI integrations beyond Housecall Pro. See what's included at each level.",
          },
          {
            label: "Platform",
            href: "/jobber",
            title: "Jobber Integration",
            body: "Website leads that land in Jobber as requests, assigned and labeled by service type.",
          },
        ]}
      />

      <TestimonialAnchor
        quote="I can't imagine using anyone else for marketing."
        eyebrow="What clients say"
      />

      {/* CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-black text-3xl md:text-4xl text-asp-blue mb-5">
              Ready to talk Housecall Pro or Jobber?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Maybe you&apos;re on Housecall Pro and want its AI set up right. Maybe you&apos;re on Jobber and want website leads landing in it cleanly. Either way, a growth audit is where we find the gap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact?topic=hcp"
                className="inline-flex items-center justify-center gap-2 bg-asp-blue-light text-asp-black font-bold px-7 py-3.5 rounded-[var(--radius-asp-lg)] hover:bg-asp-blue hover:text-white transition-colors"
              >
                Book a growth audit
                <span aria-hidden>&rarr;</span>
              </Link>
              <Link
                href="/diagnostic"
                className="inline-flex items-center justify-center gap-2 border-2 border-asp-blue text-asp-blue font-bold px-7 py-3.5 rounded-[var(--radius-asp-lg)] hover:bg-asp-blue hover:text-white transition-colors"
              >
                Run the Growth Diagnostic
              </Link>
            </div>
            <p className="text-gray-400 text-xs mt-6">
              Housecall Pro Affiliate · Partner discounts available on new HCP accounts only
            </p>
          </ScrollReveal>
        </div>
      </section>

      <FAQAccordion faqs={FAQS} heading="Housecall Pro and Jobber AI questions, answered" />

      <ConsultationCTA />
    </main>
  );
}
