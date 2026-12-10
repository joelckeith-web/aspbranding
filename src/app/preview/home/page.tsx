import type { Metadata } from "next";
import "@/components/preview/preview.css";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { PricingCards } from "@/components/sections/PricingCards";
import { FAQSection } from "@/components/sections/FAQSection";
import {
  CtaA,
  CtaB,
  HeroA,
  HeroB,
  IndustriesA,
  IndustriesB,
  ProofA,
  ProofB,
  ResultsA,
  ResultsB,
  SystemA,
  SystemB,
  VoicesA,
  VoicesB,
  WhyA,
  WhyB,
} from "@/components/preview/sections";
import { OptionSwitcher, type Segment } from "@/components/preview/OptionSwitcher";

export const metadata: Metadata = {
  title: "Homepage design study (preview)",
  robots: { index: false, follow: false },
};

const SEGMENTS: Segment[] = [
  { key: "hero", name: "Hero", a: "Cinematic shrink", b: "Type as a window" },
  { key: "proof", name: "Client logos", a: "Counter-rotating rails", b: "Logo wall flip-in" },
  { key: "system", name: "Growth System", a: "Pinned story", b: "Horizontal rail" },
  { key: "voices", name: "Testimonials", a: "Single spotlight quote", b: "Masonry wall" },
  { key: "industries", name: "Industries", a: "Expanding panels", b: "Kinetic type drift" },
  { key: "results", name: "Results", a: "Ledger count-up", b: "Stacked cards" },
  { key: "why", name: "Ownership", a: "Scroll-lit manifesto", b: "Split sticky stack" },
  { key: "cta", name: "Final CTA", a: "Circle wipe", b: "Cursor spotlight" },
];

const PICK = {
  hero: [HeroA, HeroB],
  proof: [ProofA, ProofB],
  system: [SystemA, SystemB],
  voices: [VoicesA, VoicesB],
  industries: [IndustriesA, IndustriesB],
  results: [ResultsA, ResultsB],
  why: [WhyA, WhyB],
  cta: [CtaA, CtaB],
} as const;

type Key = keyof typeof PICK;

export default async function HomePreview({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const choice = Object.fromEntries(
    SEGMENTS.map((s) => [s.key, sp[s.key] === "b" ? "b" : "a"])
  ) as Record<Key, "a" | "b">;
  const render = (k: Key) => {
    const C = PICK[k][choice[k] === "b" ? 1 : 0];
    return <C />;
  };

  return (
    <main id="primary" className="pv site-main">
      {render("hero")}
      {render("proof")}
      {render("system")}
      {render("voices")}
      {render("industries")}
      {render("results")}
      {/* Unchanged live sections, kept so the page reads end to end */}
      <PortfolioShowcase />
      <div className="bg-gradient-to-b from-[#05070d] via-[#001233] to-[#05070d]">
        <PricingCards />
      </div>
      {render("why")}
      <FAQSection />
      {render("cta")}
      <OptionSwitcher segments={SEGMENTS} choice={choice} />
    </main>
  );
}
