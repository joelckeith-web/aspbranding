import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Hero } from "@/components/sections/Hero";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABand } from "@/components/sections/CTABand";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BreadcrumbSchema, ServiceSchema } from "@/components/schema/StructuredData";

// Flagship page: the AEO + Website package ($1,250/mo). Wave 1 copy, approved 2026-12-21.
const PAGE_TITLE = "AI-Ready Websites for Home Service Businesses";
const PAGE_DESCRIPTION =
  "AI-ready websites for home service businesses: a custom site with 75+ pages at launch, plus AEO every month, for $1,250/mo. You own every asset.";
const PAGE_URL = "https://www.aspbranding.com/website-design";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  // Page-level openGraph/twitter replace the root objects wholesale, so the site defaults are restated here.
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ASP",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ASP — Assess. Strategize. Perform." }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@aspbranding",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const BUILD_ITEMS: { title: string; body: ReactNode }[] = [
  {
    title: "Custom, not a template builder",
    body: "Custom builds on Next.js, Sanity CMS and Vercel. No proprietary page builder and no platform lock-in.",
  },
  {
    title: "Pages written from your job sites",
    body: "We interview you or a senior tech and write from what you've seen in the field: what jobs cost, what fails, what you tell a homeowner before they ask. That's the part we can't write without you.",
  },
  {
    title: "Clean code Google can crawl",
    body: "Google says all of its existing technical SEO best practices still apply to its AI features. There's no shortcut around them.",
  },
  {
    title: "An llms.txt file on every site",
    body: "Every site we build ships an llms.txt file. Google doesn't use it for Search, but we're confident AI assistants outside Google do, and it can't hurt your rankings.",
  },
  {
    title: "Wired for leads",
    body: "Forms, tracking and attribution are part of the build, so each website lead's source is on record.",
  },
];

const PRICE_ITEMS = [
  "A brand-new custom website, 75+ pages at launch",
  "AEO tracked every month in Google's AI Overviews and AI Mode: which customer questions you show up in, and how often",
  "Two new blog posts a month, each one answering a question your customers ask",
  "A monthly performance report on what changed and what it moved",
  "Ownership of the website and every asset we build",
];

const FAQS = [
  {
    question: "How long does it take to build the website?",
    answer:
      "It depends mostly on how fast we get your answers back. Once you return the onboarding questionnaire and we're connected to your current site and accounts, we build the first draft. We send it to you for review before anything launches.",
  },
  {
    question: "Do I own the website and the code?",
    answer:
      "Yes. The domain, DNS, hosting, source code and design files go in your name. If you leave, they go with you, with no handover or exit fees.",
  },
  {
    question: "Will this get my business into Google's AI Overviews or ChatGPT?",
    answer:
      "That's what it's built for. We build what they read: a fast, clean site, pages that answer real questions from your field experience, and monthly tracking in Google's AI Overviews and AI Mode so you can see which questions you show up for there.",
  },
  {
    question: "Do I need an llms.txt file or special schema to show up in AI answers?",
    answer:
      "Google says you don't need either for its AI features. We ship an llms.txt file on every site anyway, because we believe AI assistants outside Google use it.",
  },
  {
    question: "I already have a website. Do I have to replace it?",
    answer:
      "With AEO + Website, yes. The package includes a brand-new custom website. We start by connecting to your current site's back end and plugins, so we know what's there before we build the new one.",
  },
  {
    question: "Can the website connect to Jobber or Housecall Pro?",
    answer:
      "Yes. We've built custom Jobber integrations that turn each website form into a Jobber request assigned to the right person, on a new client or the matching existing one. We're also an Official Housecall Pro Affiliate Partner. Jobber integrations are custom-quoted based on what you need.",
  },
  {
    question: "What if I want ads too?",
    answer:
      "The Growth System adds paid media management (Google Ads, Meta, LSA) along with a custom website. If you have less than $1,000 a month for ad spend, we usually start with the website and AEO first.",
  },
  {
    question: "How long is the contract?",
    answer: "At least 6 months for the first term. Most clients sign for 12.",
  },
];

const linkCls = "font-bold text-asp-purple underline underline-offset-4 hover:text-asp-blue";

function Section({
  heading,
  children,
  tone = "white",
}: {
  heading: string;
  children: ReactNode;
  tone?: "white" | "light";
}) {
  return (
    <section className={`py-14 md:py-16 lg:py-20 ${tone === "light" ? "bg-asp-surface-light" : "bg-white"}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="font-black text-3xl md:text-4xl text-asp-blue leading-tight mb-6">{heading}</h2>
          <div className="space-y-5 text-asp-blue/80 text-lg leading-relaxed">{children}</div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg className="w-5 h-5 flex-shrink-0 mt-1 text-asp-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function WebsiteDesignPage() {
  return (
    <main id="primary" className="site-main">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.aspbranding.com/" },
          { name: "AI-Ready Websites", url: PAGE_URL },
        ]}
      />
      <ServiceSchema
        name="AEO + Website"
        description={PAGE_DESCRIPTION}
        url={PAGE_URL}
        serviceType="Website design and answer engine optimization"
        price="1250"
        audienceType="Home service businesses"
      />

      <Hero
        eyebrow="AEO + Website"
        heading="AI-Ready Websites for Home Service Businesses"
        subheading="A new custom website and answer engine optimization, run for you every month for $1,250."
        ctaText="Ask about AEO + Website"
        ctaUrl="/contact?topic=website-aeo"
        cta2Text="See all pricing"
        cta2Url="/pricing"
        bgType="image"
        imageUrl="/images/backgrounds/hero-trades-1.jpg"
        imagePosition="center center"
      />

      <Section heading="What a home service website has to do now">
        <p>
          When a homeowner asks Google what a new AC unit costs or who fixes roof leaks nearby, Google can answer in an AI Overview or AI Mode. Google says those features run on its core ranking and quality systems. So the answer comes from pages it can crawl, read and trust.
        </p>
        <p>That gives your website three jobs:</p>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <Check />
            <span>
              <strong className="text-asp-blue">Load fast and read cleanly</strong>, on a phone first.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <Check />
            <span>
              <strong className="text-asp-blue">Answer the questions your customers ask</strong>, with the detail a homeowner needs to decide.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <Check />
            <span>
              <strong className="text-asp-blue">Turn the visit into a call or a form</strong>, and record where that lead came from.
            </span>
          </li>
        </ul>
        <p>
          When owners come to us, the third job is usually the one that&apos;s broken. Leads come in, and nobody can say which channel sent them.
        </p>
      </Section>

      <section className="py-14 md:py-16 lg:py-20 bg-asp-surface-light">
        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="font-black text-3xl md:text-4xl text-asp-blue leading-tight mb-4">What we build</h2>
              <p className="text-asp-blue/80 text-lg leading-relaxed">
                A brand-new custom website, 75+ pages at launch, built so answer engines can read it and quote it.
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUILD_ITEMS.map((item) => (
              <ScrollReveal key={item.title}>
                <div className="h-full rounded-[var(--radius-asp-xl)] bg-white border border-asp-blue/10 shadow-asp-md p-6">
                  <h3 className="font-black text-lg text-asp-blue mb-2">{item.title}</h3>
                  <p className="text-asp-blue/75 leading-relaxed">{item.body}</p>
                </div>
              </ScrollReveal>
            ))}
            <ScrollReveal>
              <div className="h-full rounded-[var(--radius-asp-xl)] bg-white border border-asp-blue/10 shadow-asp-md p-6 md:col-span-2 lg:col-span-3">
                <h3 className="font-black text-lg text-asp-blue mb-2">Connected to Jobber or Housecall Pro</h3>
                <p className="text-asp-blue/75 leading-relaxed mb-3">
                  If you run Jobber, we can build your website forms straight into it. For an outdoor living company, every form creates the client in Jobber, or matches the existing one by email. It also creates a request titled by service type (design, install or landscape management), assigned to the person who handles that work. With the color rules set in Jobber&apos;s calendar, each lead shows in its service type&apos;s color once it&apos;s on the schedule. For a kitchen and bath design studio, every form creates or matches the client, adds the property when an address is given, and creates a consultation request assigned to the owner, with the full inquiry pinned as notes.
                </p>
                <p className="text-asp-blue/75 leading-relaxed">
                  We&apos;re also an Official Housecall Pro Affiliate Partner. See how we set up{" "}
                  <Link href="/ai-integration" className={linkCls}>Housecall Pro and Jobber integrations</Link>.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Section heading="What you own">
        <p>
          You own the website and every asset we build. The domain, DNS and hosting, the site&apos;s source code and its design files all go in your name. So do the content we write and your data. If you ever leave, you keep all of it, with no handover or exit fees.
        </p>
        <p>
          What stays with ASP is our own methods, frameworks and internal tooling. The full list is on{" "}
          <Link href="/what-you-own" className={linkCls}>what you own when ASP runs your marketing</Link>.
        </p>
      </Section>

      <Section heading="What it costs" tone="light">
        <p>
          AEO + Website is <strong className="text-asp-blue">$1,250 a month</strong>. It includes:
        </p>
        <ul className="space-y-3">
          {PRICE_ITEMS.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <Check />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>Contracts run at least 6 months, and most clients sign for 12.</p>
        <p>
          If you have less than $1,000 a month for ad spend, paid ads usually aren&apos;t the right place to start. We start those businesses with a website and AEO. When you&apos;re ready for ads, the{" "}
          <Link href="/growth-system" className={linkCls}>Growth System</Link> adds paid media on top. Our plans and prices are on our{" "}
          <Link href="/pricing" className={linkCls}>pricing page</Link>.
        </p>
      </Section>

      <Section heading="AEO and GEO: what's the difference?">
        <p>
          AEO is Google&apos;s own answer surfaces: AI Overviews, AI Mode, featured snippets and People Also Ask. This package tracks the first two, AI Overviews and AI Mode. AEO is covered in depth on our{" "}
          <Link href="/aeo" className={linkCls}>AEO page</Link>.
        </p>
        <p>
          GEO is the standalone assistants, like ChatGPT and Perplexity. It&apos;s a separate discipline, covered on our{" "}
          <Link href="/geo" className={linkCls}>GEO page</Link>.
        </p>
      </Section>

      <Section heading="What we've seen" tone="light">
        <p>
          A page we built has shown up outside Google too. For an outdoor living company in Austin, ChatGPT named the business and linked the page we built in every check, and two leads came in with ChatGPT as the referrer.
        </p>
      </Section>

      <FAQAccordion faqs={FAQS} heading="Questions about AI-ready websites" />

      <CTABand
        heading="Want a website that answers your customers' questions?"
        subheading="Tell us about your business and what you run today. We'll tell you plainly whether AEO + Website is the right start."
        buttonText="Ask about AEO + Website"
        buttonUrl="/contact?topic=website-aeo"
      />
    </main>
  );
}
