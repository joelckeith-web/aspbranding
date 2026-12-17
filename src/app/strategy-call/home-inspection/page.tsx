import type { Metadata } from "next";
import { NicheLanding, type NicheConfig, type NicheCopy } from "../_niche/NicheLanding";
import data from "../_niche/home-inspection.json";

const copy = data as NicheCopy;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  keywords: ["home inspection marketing", "home inspector marketing agency", "grow home inspection business"],
  robots: { index: false, follow: false },
};

const config: NicheConfig = {
  copy,
  order: ["problem","feature","case","services","steps","fit","faq"],
  hero: { src: "/images/trades/home-inspection-2.jpg", alt: "", position: "center 60%" },
  problemPhoto: { src: "/images/trades/home-inspection-0.jpg", alt: "Two-story home at dusk with the lights on" },
  reviewers: [],
  caseSlug: "home-inspection",
};

export default function StrategyCallHomeInspectionPage() {
  return <NicheLanding {...config} />;
}
