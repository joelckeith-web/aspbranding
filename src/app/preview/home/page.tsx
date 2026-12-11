import type { Metadata } from "next";
import "@/components/preview/preview.css";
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
} from "@/components/preview/sections";

export const metadata: Metadata = {
  title: "Homepage redesign (preview)",
  robots: { index: false, follow: false },
};

/*
  Homepage redesign, Joel's picks (Dec 11). Hero and client logos are the live
  components with the live props; the new sections sit between the live
  Portfolio, Pricing and FAQ sections.
*/
export default function HomePreview() {
  return (
    <main id="primary" className="pv site-main">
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
