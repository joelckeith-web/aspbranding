import type { Metadata } from "next";
import { StrategyCallLanding, DEFAULT_COPY, type StrategyCallCopy } from "../StrategyCallLanding";

// Remodeling version of the paid strategy-call page (Joel, 2026-12-10, 7FA #9:
// niche landing pages). Same layout and form as /strategy-call. ASP has no
// published remodeling case yet, so the proof comes from outdoor living and
// commercial flooring, labeled by company type. Copy drafted by the bounded
// writer from the 2026-12-10 packet, then citation-checked. Noindex, not in
// the sitemap or nav.

export const metadata: Metadata = {
  title: "Remodeling Marketing Strategy Call",
  description:
    "Book a strategy call with Joel Keith. Done-for-you marketing for remodeling and design-build companies, aimed at more qualified leads and more revenue.",
  keywords: ["remodeling marketing agency", "design-build marketing", "remodeling company leads"],
  robots: { index: false, follow: false },
};

const REMODELING_COPY: StrategyCallCopy = {
  ...DEFAULT_COPY,
  heroEyebrow: "Strategy call for remodeling company owners",
  heroLead: "Do you want more",
  heroGradient: "remodeling jobs and more revenue?",
  heroSub:
    "We run your marketing every month, done for you, aimed at filling your calendar with qualified site visits. Follow our onboarding process and within 30 days you'll see which channel, campaign and page produced each digital lead.",
  proof: [
    { stat: "Nearly 2x", label: "Revenue after a website rebuild", source: "Outdoor living company, Austin" },
    { stat: "$310K", label: "Project estimate, homeowner found them via ChatGPT", source: "Outdoor living company, Austin" },
    { stat: "$500K", label: "Pipeline from ChatGPT and Google AI Overviews", source: "Outdoor living company, Austin" },
    { stat: "$5M", label: "Revenue it is on track to break", source: "Commercial flooring and coatings company" },
  ],
  problem: {
    eyebrow: "The problem",
    heading: "You need qualified site visits, not just clicks.",
    paras: [
      "A remodel is a big decision. Homeowners click an ad, then research your company. Every lead still has to get through qualification, a site visit and a design agreement, so volume alone doesn't fill your calendar.",
      "Maybe you've paid an agency for months of branding and awareness and seen almost no leads. Maybe their reports don't match what's in your CRM, and nobody can tell you what's working or why. You should know what's working and what isn't.",
    ],
  },
  casesEyebrow: "Results from related trades",
  casesHeading: "What this looks like in outdoor living and flooring",
  cases: [
    {
      label: "Outdoor living company, Austin",
      headline: "Nearly doubled its revenue after a website rebuild.",
      challenge: "We rebuilt its website and measured the results in its own job records.",
      results: [
        { value: "Nearly 2x", label: "revenue after a website rebuild" },
        { value: "$310K", label: "project estimate from a ChatGPT find" },
        { value: "$500K", label: "pipeline from ChatGPT and AI Overviews" },
      ],
    },
    {
      slug: "commercial-flooring",
      label: "Commercial flooring and coatings company",
      headline: "On track to break $5M.",
      challenge: "We focused on the searches its buyers use for concrete floors and coatings.",
      results: [
        { value: "#1", label: "“Concrete Flooring Company”" },
        { value: "#1", label: "“Floor Coatings”" },
        { value: "#7 → #3", label: "“Epoxy Coatings”" },
      ],
    },
  ],
  fitYes: [
    "You run a remodeling or design-build company doing $500K or more a year and want to pass $1M.",
    "You can fund ad spend on top of the monthly fee.",
    "You keep your jobs in one system, so booked jobs can be traced back to the digital leads that started them.",
  ],
  fitNo: [
    "You'd turn ads off after a week or two.",
    "You're looking for freelancer rates.",
    "Your jobs live in more than one place and you'd rather keep it that way.",
  ],
  faqs: [
    {
      q: "My projects take months to decide. How do you know what's working?",
      a: "That's why we ask you to keep your jobs in one system, so booked jobs can be traced back to the digital leads that started them. Follow our onboarding process and within 30 days you'll see which channel, campaign and page produced each digital lead.",
    },
    {
      q: "Do you have results from remodeling companies?",
      a: "Not as a published case yet. The results on this page come from an outdoor living company in Austin and a commercial flooring and coatings company. Both are high-ticket trades where buyers take time to decide. On the call, Joel will walk you through how that work applies to your company.",
    },
    ...DEFAULT_COPY.faqs,
  ],
};

export default function StrategyCallRemodelingPage() {
  return <StrategyCallLanding copy={REMODELING_COPY} />;
}
