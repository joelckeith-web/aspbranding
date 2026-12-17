import type { Metadata } from "next";
import { NicheLanding, type NicheConfig, type NicheCopy } from "../_niche/NicheLanding";
import data from "../_niche/outdoor-living.json";

const copy = data as NicheCopy;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  keywords: ["outdoor living marketing", "landscaping company marketing", "outdoor remodeling leads"],
  robots: { index: false, follow: false },
};

const config: NicheConfig = {
  copy,
  order: ["feature","case","problem","services","fit","reviews","steps","faq"],
  hero: { src: "/images/industries/remodel-outdoor.jpg", alt: "", position: "center 55%" },
  problemPhoto: { src: "/images/industries/landscape-outdoor.jpg", alt: "Stone slab steps and ornamental grasses on a hillside next to a modern home" },
  reviewers: ["Nikki B.", "Sean Q."],
};

export default function StrategyCallOutdoorLivingPage() {
  return <NicheLanding {...config} />;
}
