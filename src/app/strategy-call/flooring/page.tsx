import type { Metadata } from "next";
import { NicheLanding, type NicheConfig, type NicheCopy } from "../_niche/NicheLanding";
import data from "../_niche/flooring.json";

const copy = data as NicheCopy;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  keywords: ["flooring company marketing", "epoxy flooring leads", "concrete coatings marketing"],
  robots: { index: false, follow: false },
};

const config: NicheConfig = {
  copy,
  order: ["problem","services","case","feature","steps","reviews","faq","fit"],
  hero: { src: "/images/trades/flooring-1.jpg", alt: "", position: "center 70%" },
  problemPhoto: { src: "/images/trades/flooring-cs.jpg", alt: "Worker walking across a wood plank floor beside a table saw and stacked plywood" },
  reviewers: ["Dustin S.", "Jacob L."],
  caseSlug: "commercial-flooring",
};

export default function StrategyCallFlooringPage() {
  return <NicheLanding {...config} />;
}
