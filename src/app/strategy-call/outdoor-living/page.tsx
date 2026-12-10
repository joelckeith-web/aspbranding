import type { Metadata } from "next";
import { StrategyCallLanding, DEFAULT_COPY, type StrategyCallCopy } from "../StrategyCallLanding";

// Outdoor living / landscaping version of the paid strategy-call page (Joel,
// 2026-12-10, 7FA #9). Same layout and form as /strategy-call. All proof is
// the Austin outdoor living client, unnamed (Joel 12/2). Copy drafted by the
// bounded writer from the 2026-12-10 packet, then citation-checked. Noindex,
// not in the sitemap or nav.

export const metadata: Metadata = {
  title: "Outdoor Living Marketing Strategy Call",
  description:
    "Book a strategy call with Joel Keith. Done-for-you marketing for outdoor living and landscaping companies that want more high-ticket jobs and revenue.",
  keywords: ["outdoor living marketing", "landscaping company marketing", "outdoor remodeling leads"],
  robots: { index: false, follow: false },
};

const OUTDOOR_COPY: StrategyCallCopy = {
  ...DEFAULT_COPY,
  heroEyebrow: "Strategy call for outdoor living owners",
  heroLead: "Do you want more",
  heroGradient: "outdoor living jobs and more revenue?",
  heroSub:
    "We run your marketing every month, done for you, aimed at driving revenue for your outdoor living company. Follow our onboarding process and within 30 days you'll see which channel, campaign and page produced each digital lead.",
  proof: [
    { stat: "Nearly 2x", label: "Revenue after a website rebuild", source: "Outdoor living company, Austin" },
    { stat: "$310K", label: "Project estimate, homeowner found them via ChatGPT", source: "Outdoor living company, Austin" },
    { stat: "$500K", label: "Pipeline from ChatGPT and Google AI Overviews", source: "Outdoor living company, Austin" },
    { stat: "$5M", label: "Revenue it is on track to break", source: "Commercial flooring and coatings company" },
  ],
  problem: {
    eyebrow: "The problem",
    heading: "Spring work gets marketed in the fall.",
    paras: [
      "Outdoor work is seasonal. These are big projects with long decisions, and homeowners research your company after they click an ad. If your marketing wakes up when the weather does, you're already behind.",
      "Maybe an agency spent months on branding and awareness and you saw almost no leads. Maybe their reports don't match your CRM, and nobody can tell you why something worked or didn't. You should know what's bringing in your site visits.",
    ],
  },
  casesEyebrow: "Case studies",
  casesHeading: "Outdoor living results, plus a related high-ticket trade",
  cases: [
    {
      label: "Outdoor living company, Austin",
      headline: "Nearly doubled its revenue after a website rebuild.",
      challenge: "We rebuilt its website and measured the results in its own job records.",
      results: [
        { value: "Nearly 2x", label: "revenue after a website rebuild" },
        { value: "$310K", label: "project estimate from a ChatGPT find" },
        { value: "$500K", label: "pipeline of new work from ChatGPT and AI Overviews" },
      ],
    },
    {
      slug: "commercial-flooring",
      label: "Commercial flooring and coatings company",
      headline: "On track to break $5M.",
      challenge: "We focused on the searches its buyers use for concrete floors and coatings.",
      results: [
        { value: "$5M", label: "revenue it is on track to break" },
        { value: "#1", label: "“Concrete Flooring Company”" },
        { value: "#7 → #3", label: "“Epoxy Coatings”" },
      ],
    },
  ],
  fitYes: [
    "You run an outdoor living, outdoor remodeling or landscaping company doing $500K or more a year and want to pass $1M.",
    "You'll market in the fall for spring work and fund ad spend on top of the monthly fee.",
    "You keep your jobs in one system, so booked jobs can be traced back to the digital leads that started them.",
  ],
  fitNo: [
    "You'd turn ads off after a week or two.",
    "You're looking for freelancer rates.",
    "You only want to market once the weather turns.",
  ],
  faqs: [
    {
      q: "Why start marketing in the fall?",
      a: "Outdoor work is seasonal, and spring projects get marketed in the fall. Big backyard projects come with long decisions, so starting early gives homeowners time to find you, research you and book a site visit.",
    },
    {
      q: "Can homeowners really find us through ChatGPT?",
      a: "It happened for an Austin outdoor living company. A homeowner found it through ChatGPT and became a paying client with a $310K project estimate. The same company had $500K in pipeline of new work from ChatGPT and Google's AI Overviews. Nobody can promise a spot in AI answers, but it's something we work toward.",
    },
    ...DEFAULT_COPY.faqs,
  ],
};

export default function StrategyCallOutdoorLivingPage() {
  return <StrategyCallLanding copy={OUTDOOR_COPY} />;
}
