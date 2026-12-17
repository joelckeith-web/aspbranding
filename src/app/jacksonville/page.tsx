import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { CTABand } from "@/components/sections/CTABand";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BreadcrumbSchema } from "@/components/schema/StructuredData";
import { JAX } from "@/lib/jacksonville";

// Jacksonville, FL city page (Joel, 2026-12-11). Copy ran the AIM chain: bounded
// writer, aim-qc, citation-verifier, content-brand-qc, deliverable-qc
// (~/Documents/ASP-Codex/asp-jax-page-2026-12). Service-area page: Joel ruled no
// street address and no Jacksonville office claim; the page's only phone is the
// 904 line (the footer swaps to it on this route).

const PAGE_TITLE = "Home Service Marketing in Jacksonville, FL | ASP";
const PAGE_DESCRIPTION =
  "Still guessing which calls came from your marketing? ASP runs done-for-you marketing for Jacksonville home service businesses. You own all your data.";
const PAGE_URL = "https://www.aspbranding.com/jacksonville";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ASP",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ASP: Assess. Strategize. Perform." }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@aspbranding",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const SERVICES = [
  { label: "Paid ads (PPC)", body: "Google Search Ads, Local Services Ads and Meta retargeting, with tracking live before the ads run." },
  { label: "SEO", body: "Organic SEO for your website. We don't buy links." },
  { label: "AEO and GEO", body: "AEO covers Google's AI Overviews and AI Mode. GEO covers assistants like ChatGPT and Perplexity. SEO and AEO content starts with recorded interviews with you or a senior tech." },
  { label: "Local SEO Pro", body: "Google Business Profile cleanup and citation fixes for your name, address and phone across the web." },
  { label: "Content and websites", body: "A content calendar and captions in your voice, plus custom websites you own down to the source code." },
];

const RESULTS = [
  "An Arizona HVAC company broke through $3M after two years stuck, with Local Services Ads leads at $29.27 each.",
  "A Washington HVAC company brought in $84K in revenue from marketing.",
];

const FAQS = [
  {
    question: "Do you have an office in Jacksonville?",
    answer:
      "ASP's headquarters is in Austin, Texas. We serve home service businesses in Jacksonville and across Northeast Florida, from Orange Park and Ponte Vedra Beach to St. Augustine and Fernandina Beach, by phone and video call. The work happens inside your own accounts: ad platforms, Business Profile, website and CRM. ASP is also a member of the Northeast Florida Builders Association.",
  },
  {
    question: "What kinds of home service businesses do you work with?",
    answer:
      "HVAC is our main focus, and remodelers and general contractors are our other core group. We also work with plumbing, electrical, roofing, home inspection, restoration, flooring, landscaping, pest control and other home service trades. If your trade isn't listed, call anyway; your budget matters more than your trade.",
  },
  {
    question: "How long is the contract?",
    answer:
      "The initial term is at least 6 months, and most clients sign for 12. There are no handover or exit fees. If you decide to leave, you give 30 days' notice, the handoff starts right then, and by the day the contract ends you have everything we built for you.",
  },
  {
    question: "Will I be able to see which calls came from my marketing?",
    answer:
      "That's the first thing we set up. Tracking is installed and tested within the first 30 days, and days 30 to 60 confirm it's working. Your monthly report counts conversions as form submissions plus phone calls, alongside ad spend and cost per conversion. Word of mouth, walk-ins and offline referrals can't be traced, so it covers digital leads.",
  },
  {
    question: "Do you guarantee rankings or leads?",
    answer:
      "No. ASP doesn't guarantee rankings, leads or mentions in AI answers. What you get is the work: tracking that shows where leads come from, campaigns adjusted on that data if your plan includes ads, and a monthly meeting on the numbers and next steps.",
  },
  {
    question: "Will this work with the software I already use?",
    answer:
      "Yes, if you use Housecall Pro, Jobber, Service Fusion or HubSpot on your own active subscription. Those are the systems we connect for attribution. We trace each digital lead from the channel it came through to the booked job in that system, so you can see which leads became booked jobs and revenue.",
  },
];

function JaxSchema() {
  const json = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${PAGE_URL}#service`,
    name: "ASP: Home Service Marketing in Jacksonville, FL",
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    telephone: JAX.phoneE164,
    parentOrganization: { "@id": "https://www.aspbranding.com/#organization" },
    areaServed: [
      { "@type": "City", name: "Jacksonville", containedInPlace: { "@type": "State", name: "Florida" } },
      { "@type": "AdministrativeArea", name: "Duval County, FL" },
      { "@type": "AdministrativeArea", name: "St. Johns County, FL" },
      { "@type": "AdministrativeArea", name: "Clay County, FL" },
      { "@type": "AdministrativeArea", name: "Nassau County, FL" },
    ],
    knowsAbout: ["Home service marketing", "Google Ads", "Local Services Ads", "SEO", "Answer engine optimization"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }}
    />
  );
}

function Section({ children, tone = "white" }: { children: React.ReactNode; tone?: "white" | "gray" }) {
  return (
    <section className={`py-12 md:py-16 lg:py-20 ${tone === "gray" ? "bg-gray-50" : "bg-white"}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>{children}</ScrollReveal>
      </div>
    </section>
  );
}

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-black text-3xl md:text-4xl text-asp-blue mb-6">{children}</h2>
);
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-gray-700 text-lg leading-relaxed mb-5">{children}</p>
);

export default function JacksonvillePage() {
  return (
    <main id="primary" className="site-main">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.aspbranding.com/" },
          { name: "Jacksonville, FL", url: PAGE_URL },
        ]}
      />
      <JaxSchema />
      <Hero
        eyebrow="Home service marketing in Jacksonville, FL"
        heading="Paying for marketing and still guessing where your <span class='hero-text-gradient'>Jacksonville leads</span> come from?"
        subheading="ASP runs done-for-you marketing for HVAC companies, remodelers and other home service businesses serving Jacksonville and Northeast Florida. Tracking goes in first, then the ads, SEO and AI search work. You own every asset we build and all your data."
        ctaText={`Call ${JAX.phone}`}
        ctaUrl={`tel:${JAX.phoneE164}`}
        cta2Text="Or book a strategy call"
        cta2Url="/strategy-call"
      />

      <Section>
        <H2>Why it&apos;s so hard to tell what your marketing is doing</H2>
        <P>
          It might not be your fault. When a home service business comes to ASP, the same three problems usually
          show up. There&apos;s no tracking, or nothing pulls the data into one place. The ads aren&apos;t set up
          right: they don&apos;t talk to Google Ads or Tag Manager properly, or they aren&apos;t connected to the
          website correctly. And the campaigns carry outdated information or are built inefficiently, so the cost
          usually runs high.
        </P>
        <P>
          Activity does not mean results. Owners who come to ASP often find a lot of their agency&apos;s activity was
          there to show the agency was busy, not to move the business toward a goal. And if you&apos;ve had to ask an agency for your own ad account logins, you know
          the rest.
        </P>
      </Section>

      <Section tone="gray">
        <H2>What ASP runs for home service businesses in Northeast Florida</H2>
        <P>
          ASP is a done-for-you marketing agency on a monthly service, serving Jacksonville and Northeast Florida,
          including Duval, St. Johns, Clay and Nassau counties. Depending on your plan, we run:
        </P>
        <ul className="space-y-4 mb-6">
          {SERVICES.map((s) => (
            <li key={s.label} className="text-gray-700 text-lg leading-relaxed">
              <strong className="text-asp-blue">{s.label}:</strong> {s.body}
            </li>
          ))}
        </ul>
      </Section>

      <CTABand
        heading="Want a straight read on what your marketing is producing?"
        subheading="Call ASP and walk us through what you're running now."
        buttonText={`Call ${JAX.phone}`}
        buttonUrl={`tel:${JAX.phoneE164}`}
        showPhone={false}
      />

      <Section>
        <H2>Your first 30 days with ASP</H2>
        <P>
          After a strategy call to confirm we&apos;re a fit, you sign the contract and payment authorization, and we
          hold an onboarding call of about 30 to 60 minutes. Connecting the platforms in your plan comes next.
        </P>
        <P>
          By day 30, depending on your plan, the audit is done and our plan for moving forward is in front of you.
          Budgets are set, tracking is tested and ready, ad copy is in place with campaign changes ready for your
          approval, Business Profile corrections are made, and a content calendar is waiting for your sign-off.
        </P>
        <P>
          Days 30 to 60 confirm the tracking and launch the SEO and AEO plan. Days 60 to 90 bring bigger ad changes
          based on tracked leads and sources. Each month, your report locks on the 1st and we meet on the numbers
          and next steps.
        </P>
      </Section>

      <Section tone="gray">
        <H2>You own the data. You own the assets. We own the results.</H2>
        <P>
          Some agencies build everything in their own accounts, then charge to hand it back. At ASP, you own every
          asset we build and all your data: domain and hosting, website source code, Google Business Profile and
          reviews, Google, Meta and Local Services ad accounts in your name, CRM data, content and reporting
          dashboards.
        </P>
        <P>
          You pay ad spend directly to the platforms. ASP doesn&apos;t collect, hold or mark it up. There are no
          handover or exit fees.
        </P>
      </Section>

      <Section>
        <H2>What the work has produced for other home service companies</H2>
        <P>We keep client names off this page, and someone else&apos;s result is never a forecast of yours.</P>
        <ul className="space-y-4 list-disc pl-6">
          {RESULTS.map((r) => (
            <li key={r} className="text-gray-700 text-lg leading-relaxed">
              {r}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="gray">
        <H2>Who this is for, and who it isn&apos;t</H2>
        <P>
          HVAC is our main focus. The best fit is an HVAC company doing about $65K or more a month, with a 3 to 5
          person team and a hands-on owner. Remodelers and general contractors are our other core group, and ASP is a
          member of the Northeast Florida Builders Association.
        </P>
        <P>
          We usually say no if you can&apos;t spend at least $2,000 to $3,000 a month on marketing in total, admin
          fees and ad spend included. With less than $1,000 a month for ad spend, you&apos;re probably not a fit for
          paid ads yet; we&apos;d start with a website and AEO. If you&apos;re set on ads without that budget, we&apos;ll likely refer you to a
          vendor we trust.
        </P>
      </Section>

      <FAQAccordion faqs={FAQS} heading="Jacksonville home service marketing questions" />

      <section className="py-14 md:py-20 bg-asp-black text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-black text-3xl md:text-4xl text-white mb-4">Find out where your leads are coming from</h2>
            <p className="text-white/70 text-lg mb-8">
              Call ASP at{" "}
              <a href={`tel:${JAX.phoneE164}`} className="text-white underline">
                {JAX.phone}
              </a>{" "}
              and tell us what you&apos;re running and what it costs. Prefer to pick a time?
              Book a strategy call.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
              <a
                href={`tel:${JAX.phoneE164}`}
                className="inline-block bg-asp-gradient-primary text-white font-bold py-4 px-8 rounded-[var(--radius-asp-md)] no-underline text-base"
              >
                Call {JAX.phone}
              </a>
              <Link
                href="/strategy-call"
                className="inline-block border border-white/30 text-white font-bold py-4 px-8 rounded-[var(--radius-asp-md)] hover:bg-white/5 no-underline text-base"
              >
                Book a strategy call
              </Link>
            </div>
            <p className="text-white/50 text-sm">
              You own every asset we build and all your data · No exit fees · Ad spend paid to the platforms, never marked up
            </p>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
