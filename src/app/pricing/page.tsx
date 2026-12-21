import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { PricingCards } from "@/components/sections/PricingCards";
import { TestimonialAnchor } from "@/components/sections/TestimonialAnchor";
import { RelatedPages } from "@/components/sections/RelatedPages";
import { FAQSection } from "@/components/sections/FAQSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BreadcrumbSchema } from "@/components/schema/StructuredData";

export const metadata: Metadata = {
  title: "ASP Pricing: Home Service Marketing and AEO Plans",
  description:
    "ASP pricing for home service marketing: AEO + Website $1,250/mo, Foundation $2,500, Growth $3,850. No ad-spend markup. You own what we build.",
};

const PRICING_FAQS = [
  {
    q: "How much does ASP cost?",
    a: "AEO + Website is $1,250 a month. The full Growth System is $2,500 a month for Foundation and $3,850 for Growth. Premier is priced per engagement because the scope varies. Local SEO Pro is $1,200 a month and the Content Creation Package is $499.",
  },
  {
    q: "What comes with AEO + Website for $1,250 a month?",
    a: "A brand-new custom website, 75+ pages at launch. AEO tracked every month in Google's AI Overviews and AI Mode, so you see which customer questions you show up in and how often. Two new blog posts a month, a monthly performance report, and ownership of the website and every asset we build.",
  },
  {
    q: "How long is the contract?",
    a: "At least 6 months for the first term. Most clients sign for 12.",
  },
  {
    q: "Is ad spend included in the price?",
    a: "No. You pay the ad platforms directly from your own accounts, so ad spend is never part of an ASP fee. ASP does not collect, hold, disburse or mark up your advertising spend at any time.",
  },
  {
    q: "Is the website included?",
    a: "In AEO + Website and in Growth, a custom website is included. On Foundation, a custom website is an add-on with a one-time setup fee at signup, then included monthly. A WordPress refresh is quoted separately.",
  },
  {
    q: "Can I start smaller than Foundation?",
    a: "Yes. You can start with AEO + Website at $1,250 a month, Local SEO Pro at $1,200 or the Content Creation Package at $499. Each is fully managed and includes a quarterly review, so you can see when it makes sense to add more.",
  },
  {
    q: "What does Premier include?",
    a: "Everything in Growth, plus full-funnel marketing ownership across every channel you run, custom AI integrations beyond Housecall Pro, quarterly business reviews with revenue planning, and dedicated account leadership. We scope it on a call.",
  },
  {
    q: "Why do you publish your prices?",
    a: "Because we tell our clients to do the same. Having your prices online is going to be critical if you want to get mentioned in AI answers, and an owner should know the number before a call.",
  },
];

export default function PricingPage() {
  return (
    <main id="primary" className="site-main">
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.aspbranding.com/" }, { name: "Pricing", url: "https://www.aspbranding.com/pricing" }]} />
      <Hero
        eyebrow="Built for serious operators. Priced like one."
        heading="ASP pricing for<br><span class='hero-text-gradient'>home service marketing.</span>"
        subheading="Our plans and prices are on this page, starting with our flagship AEO + Website package at $1,250 a month."
        ctaText="Run the Growth Diagnostic"
        ctaUrl="/diagnostic"
        cta2Text="Book a growth audit"
        cta2Url="/contact"
        bgType="image"
        imageUrl="/images/backgrounds/hero-trades-1.jpg"
        imagePosition="center center"
      />

      {/* Diagnostic CTA — leading section */}
      <section className="relative py-16 md:py-20 lg:py-24 bg-asp-black text-white overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(76, 201, 240, 0.16), transparent 70%), radial-gradient(ellipse 50% 40% at 85% 50%, rgba(159, 76, 255, 0.12), transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-blue-light mb-4">
              Before you scroll the tiers
            </span>
            <h2 className="font-black text-3xl md:text-4xl 2xl:text-5xl mb-5">
              Take the Growth Diagnostic.
            </h2>
            <p className="text-white/75 text-lg mb-8">
              90 seconds. Seven questions about your current revenue, marketing spend, CRM, and biggest bottleneck. You&apos;ll get the recommended tier and a calendar link to talk it through &mdash; so the pricing below actually maps to your business.
            </p>
            <Link
              href="/diagnostic"
              className="inline-flex items-center justify-center gap-2 bg-asp-blue-light text-asp-black font-bold px-8 py-4 rounded-[var(--radius-asp-lg)] hover:bg-white transition-colors text-base"
            >
              Start the Growth Diagnostic
              <span aria-hidden>&rarr;</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <div className="bg-gradient-to-b from-asp-black via-[#001233] to-asp-black">
        <PricingCards />
      </div>

      <RelatedPages
        items={[
          {
            label: "Pillar",
            href: "/growth-system",
            title: "The Growth System",
            body: "What the tiers actually deliver. Marketing, operations, and follow-up integrated into a single system.",
          },
          {
            label: "Pillar",
            href: "/ai-integration",
            title: "AI Integration",
            body: "Housecall Pro and Jobber integrations for home service businesses. We set up HCP's AI tools inside Growth and Premier, and we build custom Jobber integrations.",
          },
          {
            label: "Flagship",
            href: "/website-design",
            title: "AI-Ready Websites",
            body: "What comes with AEO + Website: a new custom site with 75+ pages at launch, two blog posts a month and AEO tracked in Google's AI Overviews and AI Mode.",
          },
        ]}
      />

      <TestimonialAnchor
        quote="Beyond the measurable results, their communication and customer service have been outstanding. Their team is proactive, creative, and genuinely invested in our success. We always feel like a priority."
        size="sm"
      />

      <FAQSection items={PRICING_FAQS} />
    </main>
  );
}
