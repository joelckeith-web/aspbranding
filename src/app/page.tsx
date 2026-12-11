import "@/components/home/home.css";
import { Hero } from "@/components/sections/Hero";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { PricingCards } from "@/components/sections/PricingCards";
import { FAQSection } from "@/components/sections/FAQSection";
import {
  HomeCta,
  HomeIndustries,
  HomeResults,
  HomeSystem,
  HomeVoices,
  HomeWhy,
} from "@/components/home/sections";

// Homepage redesign (Joel, 2026-12-11): live hero and client logos, then the
// motion sections built and approved on preview/home-motion.
export default function HomePage() {
  return (
    <main id="primary" className="pv site-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.aspbranding.com/#webpage",
            url: "https://www.aspbranding.com/",
            name: "ASP — Assess. Strategize. Perform.",
            isPartOf: { "@id": "https://www.aspbranding.com/#website" },
            about: { "@id": "https://www.aspbranding.com/#organization" },
            inLanguage: "en-US",
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["h1", "h2", "[data-speakable]"],
            },
          }),
        }}
      />
      <Hero
        eyebrow="AI integrators for home service businesses"
        heading='Assess. Strategize.<br><span class="hero-text-gradient">PERFORM.</span>'
        subheading="We integrate AI, marketing, and operations into the growth systems modern home service businesses run on every day. More leads. More closed jobs. More margin — without trading away your data or your brand."
        ctaText="Book a growth audit"
        ctaUrl="/contact"
        cta2Text="See the Growth System"
        cta2Url="#pricing"
        bgType="video"
        youtubeId="qpT2xpI5Lu4"
        showTrustLogos
        size="home"
      />
      <ClientLogos />
      <HomeSystem />
      <HomeVoices />
      <HomeIndustries />
      <HomeResults />
      <PortfolioShowcase />
      <div className="bg-gradient-to-b from-[#05070d] via-[#001233] to-[#05070d]">
        <PricingCards />
      </div>
      <HomeWhy />
      <FAQSection />
      <HomeCta />
    </main>
  );
}
