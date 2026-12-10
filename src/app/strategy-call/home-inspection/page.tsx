import type { Metadata } from "next";
import { StrategyCallLanding, DEFAULT_COPY, type StrategyCallCopy } from "../StrategyCallLanding";

// Home inspection version of the paid strategy-call page (Joel, 2026-12-10,
// 7FA #9): "home inspectors looking to dominate their market and grow to $1
// million-plus in revenue per year." Proof is the published multi-location
// home inspection case study, unnamed. Copy drafted by the bounded writer from
// the 2026-12-10 packet, then citation-checked. Noindex, not in the sitemap
// or nav.

export const metadata: Metadata = {
  title: "Grow Your Home Inspection Company to $1M+",
  description:
    "Book a strategy call with Joel Keith for home inspection company owners who want to dominate their market and grow past $1M a year in revenue.",
  keywords: ["home inspection marketing", "home inspector marketing agency", "grow home inspection business"],
  robots: { index: false, follow: false },
};

const INSPECTION_COPY: StrategyCallCopy = {
  ...DEFAULT_COPY,
  heroEyebrow: "Strategy call for home inspection company owners",
  heroLead: "Do you want to dominate",
  heroGradient: "your inspection market and pass $1M?",
  heroSub:
    "We run your marketing every month, done for you, aimed at growing your home inspection company past $1M a year. Follow our onboarding process and within 30 days you'll see which channel, campaign and page produced each digital lead.",
  proof: [
    { stat: "+$1M", label: "Revenue added, breaking the $3M barrier", source: "Multi-location home inspection company" },
    { stat: "7% → 18%", label: "Conversion rate", source: "Multi-location home inspection company" },
    { stat: "418", label: "Local Services Ads leads", source: "Multi-location home inspection company" },
    { stat: "$5M", label: "Revenue barrier broken after $3M and $4M", source: "Multi-location home inspection company" },
  ],
  problem: {
    eyebrow: "The problem",
    heading: "You want to dominate your market and grow past $1M.",
    paras: [
      "Most home inspectors run as owner-operators, somewhere around $300K to $400K a year. That's a real business. You want something bigger: to dominate your market and grow past $1M a year.",
      "One multi-location inspection company came to us when its ad spend had flattened and its conversion rate was stuck in the single digits. Maybe you've hit the same wall: spend that's stopped growing and a conversion rate that won't move. Maybe your reports don't match your CRM either.",
    ],
  },
  casesEyebrow: "Case study",
  casesHeading: "How a multi-location inspection company broke $3M, then $5M",
  cases: [
    {
      slug: "home-inspection",
      label: "Multi-location home inspection company",
      headline: "+$1M revenue. $3M barrier broken.",
      challenge: "Ad spend had flattened and the conversion rate was stuck in the single digits.",
      results: [
        { value: "+$1M", label: "revenue added" },
        { value: "7% → 18%", label: "conversion rate" },
        { value: "$10K", label: "a month saved in ad spend" },
      ],
      since: "Since then, they broke $4M, then $5M the year after.",
    },
    {
      label: "Same company, five channels",
      headline: "+20% leads and 411K YouTube views.",
      challenge:
        "We built out five channels: Facebook, Local Services Ads, YouTube, email, and local SEO with Google Business Profile.",
      results: [
        { value: "418", label: "Local Services Ads leads" },
        { value: "+20%", label: "lead growth" },
        { value: "411K", label: "YouTube views" },
      ],
    },
  ],
  fitYes: [
    "You own a home inspection company and want to dominate your market, not just stay busy.",
    "You want to grow past $1M a year in revenue.",
    "You want a monthly meeting on the numbers, and to see which channel, campaign and page produced each digital lead.",
  ],
  fitNo: [
    "You're happy as an owner-operator and don't plan to grow.",
    "You want a one-time fix instead of marketing run every month.",
    "You want someone to promise you rankings.",
  ],
  faqs: [
    {
      q: "Do you work with home inspection companies specifically?",
      a: "Yes. One of our clients, a multi-location home inspection company, added $1M in revenue and broke the $3M barrier, then went on to break $4M and $5M. Its conversion rate went from 7% to 18%, and it saved $10K a month in ad spend.",
    },
    {
      q: "I'm an owner-operator under $1M. Is this call for me?",
      a: "This call is for inspection company owners who want to dominate their market and grow past $1M a year. If that's where you're headed, book a time and Joel will go through it with you himself.",
    },
    ...DEFAULT_COPY.faqs,
  ],
};

export default function StrategyCallHomeInspectionPage() {
  return <StrategyCallLanding copy={INSPECTION_COPY} />;
}
