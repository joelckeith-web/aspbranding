import type { Metadata } from "next";
import { StrategyCallLanding, DEFAULT_COPY, type StrategyCallCopy } from "../StrategyCallLanding";

// Flooring and coatings version of the paid strategy-call page (Joel,
// 2026-12-10, 7FA #9). Same layout and form as /strategy-call. Proof is the
// published commercial flooring case study. One case card: the second draft
// card's framing line was opinion, not fact. Copy drafted by the bounded writer
// from the 2026-12-10 packet, then citation-checked. Noindex, not in the
// sitemap or nav.

export const metadata: Metadata = {
  title: "Flooring Marketing Strategy Call",
  description:
    "Book a strategy call with Joel Keith. Done-for-you marketing for flooring, epoxy and concrete coatings companies that want more jobs and revenue.",
  keywords: ["flooring company marketing", "epoxy flooring leads", "concrete coatings marketing"],
  robots: { index: false, follow: false },
};

const FLOORING_COPY: StrategyCallCopy = {
  ...DEFAULT_COPY,
  heroEyebrow: "Strategy call for flooring and coatings owners",
  heroLead: "Do you want more",
  heroGradient: "flooring jobs and more revenue?",
  heroSub:
    "We run your marketing every month, done for you, aimed at driving revenue for your flooring or coatings company. Follow our onboarding process and within 30 days you'll see which channel, campaign and page produced each digital lead.",
  proof: [
    { stat: "$5M", label: "Revenue it is on track to break", source: "Commercial flooring and coatings company" },
    { stat: "#1", label: "Ranked for “Concrete Flooring Company”", source: "Commercial flooring and coatings company" },
    { stat: "#7 → #3", label: "Ranking climb for “Epoxy Coatings”", source: "Commercial flooring and coatings company" },
    { stat: "45.22%", label: "Search visibility", source: "Commercial flooring and coatings company" },
  ],
  problem: {
    eyebrow: "The problem",
    heading: "Your slow months shouldn't leave you short.",
    paras: [
      "If your pipeline isn't full before your slow months, you feel it when they arrive.",
      "And the leads you do get need to be the right ones: the epoxy and coating jobs you actually want. Maybe an old agency sent reports that never matched your CRM, and you couldn't get a straight answer about what was working. You should be able to see what's producing your leads and what isn't.",
    ],
  },
  casesEyebrow: "Case study",
  casesHeading: "What happened for a commercial flooring and coatings company",
  cases: [
    {
      slug: "commercial-flooring",
      label: "Commercial flooring and coatings company",
      headline: "On track to break $5M.",
      challenge: "We went after the searches its buyers use when they need concrete floors and coatings.",
      results: [
        { value: "#1", label: "“Concrete Flooring Company”" },
        { value: "#1", label: "“Floor Coatings”" },
        { value: "#7 → #3", label: "“Epoxy Coatings”" },
      ],
    },
  ],
  fitYes: [
    "You run a residential or commercial flooring or coatings company doing $500K or more a year and want to pass $1M.",
    "You want your pipeline built before your slow season, and you can fund ad spend on top of the monthly fee.",
    "You keep your jobs in one system, so booked jobs can be traced back to the digital leads that started them.",
  ],
  fitNo: [
    "You'd turn ads off after a week or two.",
    "You're looking for freelancer rates.",
    "You'd rather not meet monthly to go over the numbers.",
  ],
  faqs: [
    {
      q: "Do you work with epoxy and concrete coatings companies?",
      a: "Yes. One of our clients, a commercial flooring and concrete coatings company, reached #1 for “Concrete Flooring Company” and “Floor Coatings” and moved from #7 to #3 for “Epoxy Coatings.” It's on track to break $5M. Nobody can promise rankings, and we won't.",
    },
    {
      q: "What about the slow season?",
      a: "If you have slow months, Joel will talk through them with you on the strategy call, so your marketing is set up to build your pipeline before they hit.",
    },
    ...DEFAULT_COPY.faqs,
  ],
};

export default function StrategyCallFlooringPage() {
  return <StrategyCallLanding copy={FLOORING_COPY} />;
}
