import type { Metadata } from "next";
import "@/components/preview/preview.css";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { PricingCards } from "@/components/sections/PricingCards";
import { FAQSection } from "@/components/sections/FAQSection";
import {
  CtaC,
  CtaD,
  HeroC,
  HeroD,
  IndustriesA,
  IndustriesB,
  ProofC,
  ProofD,
  ResultsA,
  ResultsB,
  SystemC,
  SystemD,
  VoicesC,
  VoicesD,
  WhyC,
  WhyD,
} from "@/components/preview/sections";
import { OptionSwitcher, type Segment } from "@/components/preview/OptionSwitcher";

export const metadata: Metadata = {
  title: "Homepage design study (preview)",
  robots: { index: false, follow: false },
};

/*
  Round 2 (Dec 11). Joel kept Industries, Results and Our Work; the other
  segments carry new options, lettered C and D so they never get confused
  with the round-1 options he passed on.
*/
const SEGMENTS: Segment[] = [
  { key: "hero", name: "Hero", options: { c: "Video + results bar", d: "Split with job photos" } },
  { key: "proof", name: "Client logos", options: { c: "White strip, grey to colour", d: "Logo grid + partner badges" } },
  { key: "system", name: "Growth System", options: { c: "Three photo columns", d: "Zig-zag rows (light)" } },
  { key: "voices", name: "Testimonials", options: { c: "Video interviews first", d: "Featured quote + swipe row" } },
  { key: "industries", name: "Industries (kept)", options: { a: "Expanding panels", b: "Kinetic type drift" } },
  { key: "results", name: "Results (kept)", options: { a: "Ledger count-up", b: "Stacked cards" } },
  { key: "why", name: "Ownership", options: { c: "Icon cards (light)", d: "Team photo backdrop" } },
  { key: "cta", name: "Final CTA", options: { c: "Joel beside the offer", d: "Full-bleed job photo" } },
];

const PICK: Record<string, Record<string, () => React.ReactElement>> = {
  hero: { c: HeroC, d: HeroD },
  proof: { c: ProofC, d: ProofD },
  system: { c: SystemC, d: SystemD },
  voices: { c: VoicesC, d: VoicesD },
  industries: { a: IndustriesA, b: IndustriesB },
  results: { a: ResultsA, b: ResultsB },
  why: { c: WhyC, d: WhyD },
  cta: { c: CtaC, d: CtaD },
};

export default async function HomePreview({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const choice = Object.fromEntries(
    SEGMENTS.map((s) => {
      const keys = Object.keys(s.options);
      const v = sp[s.key];
      return [s.key, typeof v === "string" && keys.includes(v) ? v : keys[0]];
    })
  ) as Record<string, string>;
  const render = (k: string) => {
    const C = PICK[k][choice[k]];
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
