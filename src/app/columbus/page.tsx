import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { CTABand } from "@/components/sections/CTABand";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BreadcrumbSchema } from "@/components/schema/StructuredData";
import { BUSINESS } from "@/lib/constants";
import { OHIO } from "@/lib/columbus";

// Columbus and Westerville, OH city page (Joel, 2026-12-17). Local facts come
// from ~/Documents/ASP-Codex/asp-columbus-page-2026-12/fact-pack.json.

const PAGE_TITLE = "Columbus Home Service Marketing | ASP in Westerville, OH";
const PAGE_DESCRIPTION =
  "One generic campaign won't fit Columbus, Westerville and Delaware County. ASP runs done-for-you marketing for home service owners. You own all your data.";
const PAGE_URL = "https://www.aspbranding.com/columbus";
const TEL = `tel:+1${BUSINESS.phoneLink}`;

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ASP",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ASP: Assess. Strategize. Perform." }],
  },
  twitter: { card: "summary_large_image", creator: "@aspbranding", title: PAGE_TITLE, description: PAGE_DESCRIPTION, images: ["/og-image.png"] },
};

const HOMES = [
  { area: "Columbus", old: "49.8%", owner: "44.1%" },
  { area: "Westerville", old: "46.3%", owner: "72.5%" },
  { area: "Franklin County", old: "51.5%", owner: "52.8%" },
  { area: "Delaware County", old: "19.7%", owner: "78.5%" },
];

const AREAS = ["Columbus", "Westerville", "Dublin", "Worthington", "Gahanna", "New Albany", "Powell", "Delaware"];

const RESULTS = [
  "An HVAC company in Arizona passed $3M in yearly revenue after two years stuck, with Local Services Ads leads at $29.27 each.",
  "ChatGPT named an Austin outdoor living company and linked to the page ASP built for it.",
  "Our home inspection clients on the Growth System average a 4 to 5 times return on ad spend.",
];

const FAQS = [
  {
    question: "Where is ASP based, and what is the Westerville address?",
    answer:
      "ASP is headquartered in Austin, Texas, and has an Ohio location at 185 Old County Line Rd, Westerville, OH 43081. Hours are Monday to Friday, 9 AM to 5 PM. The phone number is (512) 200-3190. We work with home service businesses across the US, and this page is for owners in Columbus, Westerville and the surrounding area.",
  },
  {
    question: "Should I advertise in Columbus or the suburbs first?",
    answer:
      "Start with the job, then pick the place. If you want repair and replacement work, we'd test Columbus first, where about half of the homes were built before 1980. An older house can still have new equipment, so ask each caller how old theirs is. If you sell maintenance plans or upgrades to homeowners, we'd test Delaware County, where 78.5% of occupied homes are owner-occupied. Both figures are Census Bureau estimates for 2020-2024. Let your own booked jobs settle it.",
  },
  {
    question: "I'm licensed in Columbus. Can I advertise in Dublin too?",
    answer:
      "Check with Dublin before you do. It has its own contractor registration for HVAC, plumbing, electrical and remodeling, though roofers don't need to register. Google's Local Services Ads policy also says that if your license is limited to a certain area, you shouldn't advertise service outside it. For any other suburb, ask that city what it requires.",
  },
  {
    question: "How many central Ohio cities can I list on my Google Business Profile?",
    answer:
      "Google lets you set up to 20 service areas, using cities, postal codes or other areas. The whole area shouldn't reach more than about two hours' drive from your base. If you only travel to customers and have no storefront with clear signs, Google allows one service-area profile and says to hide your address. We'd list the cities where you want work.",
  },
  {
    question: "When should I move my HVAC ads from heating to cooling?",
    answer:
      "We'd shift gradually through spring. In NOAA's 1991-2020 averages for Columbus, the last spring freeze comes after April 18 in about half of years. Keep furnace repair ads running into late April while you bring up AC tune-ups. About 21 days a year reach 90 degrees or higher, so have AC repair and replacement ads ready before summer.",
  },
  {
    question: "What budget and commitment does ASP ask for?",
    answer:
      "Plan on at least $2,000 to $3,000 a month for marketing in total, counting both our fees and your ad spend. Below $1,000 a month in ad spend, paid ads probably aren't the right start, and we'd begin with your website and AEO, which is the work of showing up in Google's AI answers. The first term is at least 6 months, and most contracts run 12.",
  },
];

function OhioSchema() {
  const json = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${PAGE_URL}#location`,
    name: "ASP",
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    telephone: `+1${BUSINESS.phoneLink}`,
    image: "https://www.aspbranding.com/og-image.png",
    parentOrganization: { "@id": "https://www.aspbranding.com/#organization" },
    address: {
      "@type": "PostalAddress",
      streetAddress: OHIO.street,
      addressLocality: OHIO.city,
      addressRegion: OHIO.state,
      postalCode: OHIO.zip,
      addressCountry: "US",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    areaServed: AREAS.map((name) => ({ "@type": "City", name: `${name}, OH` })),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }} />
  );
}

const A = ({ href, children }: { href: string; children: React.ReactNode }) =>
  href.startsWith("/") ? (
    <Link href={href} className="font-semibold text-asp-blue underline underline-offset-4 hover:text-asp-purple">
      {children}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="font-semibold text-asp-blue underline underline-offset-4 hover:text-asp-purple"
    >
      {children}
    </a>
  );
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-6 text-3xl font-black leading-tight text-asp-blue md:text-4xl">{children}</h2>
);
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-5 text-lg leading-relaxed text-gray-700">{children}</p>
);
/** The "what we'd do about it" half of each local fact. */
const Advice = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-[var(--radius-asp-lg)] border border-asp-purple/20 bg-asp-purple/[0.05] p-6 text-lg leading-relaxed text-gray-700">
    {children}
  </div>
);
const Stat = ({ n, children }: { n: string; children: React.ReactNode }) => (
  <div className="rounded-[var(--radius-asp-lg)] bg-asp-black p-6 text-white">
    <p className="text-4xl font-black text-asp-blue-light">{n}</p>
    <p className="mt-2 text-sm leading-relaxed text-white/75">{children}</p>
  </div>
);

function Band({ children, tone = "white" }: { children: React.ReactNode; tone?: "white" | "gray" }) {
  return (
    <section className={`py-12 md:py-16 lg:py-20 ${tone === "gray" ? "bg-gray-50" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>{children}</ScrollReveal>
      </div>
    </section>
  );
}
const Two = ({ children }: { children: React.ReactNode }) => (
  <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">{children}</div>
);

export default function ColumbusPage() {
  return (
    <main id="primary" className="site-main">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.aspbranding.com/" },
          { name: "Columbus, OH", url: PAGE_URL },
        ]}
      />
      <OhioSchema />
      <Hero
        eyebrow="Marketing for central Ohio home service owners"
        heading="Is one generic campaign wasting your <span class='hero-text-gradient'>Columbus marketing budget?</span>"
        subheading="The homes in Columbus, Westerville and Delaware County aren't all alike, so you shouldn't run the same ads in all three. ASP does the marketing for you every month, for HVAC companies, remodelers, general contractors and other trades."
        ctaText={`Call ${BUSINESS.phone}`}
        ctaUrl={TEL}
        cta2Text="Book a strategy call"
        cta2Url="/strategy-call"
      />

      <Band>
        <H2>Columbus and Delaware County need different ads</H2>
        <Two>
          <div>
            <P>
              One campaign for all of central Ohio sells the same job to very different homes. Here is how they compare
              in the Census Bureau&apos;s 2020-2024 survey estimates.
            </P>
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="border-b-2 border-asp-blue text-sm text-asp-blue">
                  <th scope="col" className="py-3 pr-3">Area</th>
                  <th scope="col" className="py-3 pr-3">Homes built before 1980</th>
                  <th scope="col" className="py-3">Occupied homes lived in by the owner</th>
                </tr>
              </thead>
              <tbody>
                {HOMES.map((h) => (
                  <tr key={h.area} className="border-b border-gray-200 text-gray-700">
                    <th scope="row" className="py-3 pr-3 font-bold text-asp-blue">{h.area}</th>
                    <td className="py-3 pr-3 tabular-nums">{h.old}</td>
                    <td className="py-3 tabular-nums">{h.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-gray-500">
              Sources: Census Bureau,{" "}
              <A href="https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/5YRData/acsdt5y2024-b25034.dat">year built</A>{" "}
              and{" "}
              <A href="https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/5YRData/acsdt5y2024-b25003.dat">owners and renters</A>.
            </p>
          </div>
          <div>
            <P>
              An older house can have a new furnace, so treat age as a reason to check. Our advice for Columbus is to lead
              with inspections, repair and replacement, and ask each caller how old the system is. More than half of the
              occupied homes in the city are rented, so test a separate page for landlords and property managers.
            </P>
            <P>In Delaware County, we&apos;d put more behind maintenance plans, upgrades and remodeling for homeowners.</P>
            <Advice>
              Westerville sits in both Franklin and Delaware counties. About 24% of its residents were on the Delaware County side in the{" "}
              <A href="https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_39.csv">Census Bureau&apos;s 2025 estimates</A>.
              Ads aimed only at Franklin County miss them, so target Westerville by name.
            </Advice>
          </div>
        </Two>
      </Band>

      <Band tone="gray">
        <H2>Delaware County is adding houses and people</H2>
        <Two>
          <div className="grid gap-4 sm:grid-cols-2">
            <Stat n="1,637">single-family homes permitted in Delaware County in 2025</Stat>
            <Stat n="1,829">single-family homes permitted in Franklin County in 2025</Stat>
          </div>
          <div>
            <P>
              Delaware County had permits for 1,637 single-family homes in 2025, close to Franklin County&apos;s 1,829,
              according to the{" "}
              <A href="https://www2.census.gov/econ/bps/County/co2025a.txt">Census Bureau&apos;s permit survey</A>. Those
              are permits, not finished houses. The county&apos;s{" "}
              <A href="https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/counties/totals/co-est2025-alldata.csv">population grew 13.0%</A>{" "}
              from April 2020 to July 2025.
            </P>
            <P>
              Our advice is to build a page for newer homes in Delaware County and track its calls separately. An HVAC
              company can offer maintenance and add-ons there. A remodeler can lead with finished basements and decks.
            </P>
            <P>
              Franklin County permitted far more housing in total, at 10,494 units, but 8,168 of those were in buildings
              with five or more units. If you sell to homeowners, don&apos;t set your budget by the bigger number.
            </P>
          </div>
        </Two>
      </Band>

      <Band>
        <H2>Show the right license for the city you work in</H2>
        <Two>
          <div>
            <P>
              <A href="https://www.columbus.gov/Business-Development/Business-Licenses-Resources/Contractor-Licenses">Columbus requires contractors</A>{" "}
              to have the proper license or registration before they apply for permits and start a job. What you need
              depends on your trade:
            </P>
            <ul className="mb-5 list-disc space-y-4 pl-6 text-lg leading-relaxed text-gray-700">
              <li>
                <strong className="text-asp-blue">HVAC, plumbing and electrical:</strong> you{" "}
                <A href="https://www.columbus.gov/files/sharedassets/city/v/6/building-and-zoning/document-library/ohio-construction-industry-licensing-board-2026.pdf">register with the city</A>{" "}
                using a current state license and a $25,000 bond.
              </li>
              <li>
                <strong className="text-asp-blue">Roofing and remodeling:</strong> for work on existing one-, two- and
                three-family homes, the city issues its own{" "}
                <A href="https://www.columbus.gov/files/sharedassets/city/v/3/building-and-zoning/contractor-applications/home-improvement-limited-contractor-application-2026.pdf">limited license</A>{" "}
                for fields like roofing and a{" "}
                <A href="https://www.columbus.gov/files/sharedassets/city/v/2/bzs/contractor-applications/home-improvement-general-contractor-application-2026.pdf">general license</A>{" "}
                for home improvement.
              </li>
            </ul>
            <P>
              Suburbs can differ.{" "}
              <A href="https://dublinohiousa.gov/applications-permits/contractor-registration/">Dublin has its own yearly registration</A>{" "}
              for HVAC, plumbing, electrical and remodeling contractors, and it doesn&apos;t require roofers to register.
            </P>
          </div>
          <Advice>
            Use the business name on your license everywhere: your website, your listings and your ads.
            If a city issued the license, name the city. When Google verifies a license for Local Services Ads, it{" "}
            <A href="https://support.google.com/localservices/answer/6226575?hl=en">checks state databases</A> and leaves
            you to confirm any city or county license.
          </Advice>
        </Two>
      </Band>

      <CTABand
        heading="Which central Ohio jobs do you want more of?"
        subheading="Tell us the work you want and the cities you want it in."
        buttonText={`Call ${BUSINESS.phone}`}
        buttonUrl={TEL}
        showPhone={false}
      />

      <Band tone="gray">
        <H2>Get furnace campaigns ready before October</H2>
        <Two>
          <div>
            <P>
              Columbus has nearly five times as much heating demand as cooling demand in a normal year, measured in degree
              days, according to{" "}
              <A href="https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-annualseasonal-1991-2020&stations=USW00014821&format=csv">NOAA&apos;s 1991-2020 averages</A>.
              About 103 days a year drop to freezing or below. In half of years, the first fall freeze comes by October 27.
            </P>
            <P>
              If you run an HVAC company, we&apos;d have furnace repair and replacement pages live by early September, with
              the ads written and approved. Run tune-up ads first, then move more budget to repair and replacement as it
              gets colder. Check that plan against your own job records, because your margins matter more than the weather.
            </P>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Stat n="About 103">days a year, on average, when the low hits freezing or below in Columbus</Stat>
            <Stat n="Oct 27">first fall freeze comes by this date in half of years</Stat>
          </div>
        </Two>
      </Band>

      <Band>
        <Two>
          <div>
            <H2>Hundreds of contractors work out of these two counties</H2>
            <P>
              Franklin and Delaware counties had 286 plumbing, heating and air conditioning contractor locations with paid
              employees in 2023, plus 427 for residential remodelers, according to the{" "}
              <A href="https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23co.zip">Census Bureau&apos;s business counts</A>.
              Those counts include commercial-only contractors and leave out people who work alone.
            </P>
            <P>
              Start narrow. Pick the two or three jobs that make you the most money, then choose the
              cities where you want more of them. Fund those first, and add the next city once the first ones are paying
              off.
            </P>
          </div>
          <div>
            <H2>What ASP takes off your plate</H2>
            <P>
              We plan the work and do it every month. Depending on your plan, that covers{" "}
              <A href="/ppc">Google Search and Local Services Ads</A>, <A href="/seo">SEO</A>,{" "}
              <A href="/aeo">visibility in Google&apos;s AI answers</A>, Business Profile cleanup, your website and your
              content.
            </P>
            <P>
              Tracking goes in during the first 30 days, so you can see which channels your digital leads came from. Then
              we meet with you monthly to review the numbers and decide what&apos;s next.
            </P>
            <P>
              Your ad budget goes straight from you to Google or Meta, with no markup from us. And{" "}
              <A href="/what-you-own">you own every asset we build and all your data</A>.
            </P>
          </div>
        </Two>
      </Band>

      <Band tone="gray">
        <Two>
          <div>
            <H2>What our clients have seen</H2>
            <P>These are results from ASP clients. They aren&apos;t a promise about your business.</P>
            <ul className="list-disc space-y-4 pl-6 text-lg leading-relaxed text-gray-700">
              {RESULTS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-asp-xl)] bg-white p-7 shadow-asp-md md:p-9">
            <h2 className="mb-4 text-2xl font-black text-asp-blue md:text-3xl">ASP in Westerville, Ohio</h2>
            <P>
              ASP&apos;s Ohio location is at {OHIO.street} in {OHIO.city}. Our headquarters is in Austin, Texas.
            </P>
            <dl className="space-y-4 text-base leading-relaxed text-gray-700">
              <div>
                <dt className="font-bold text-asp-blue">Address</dt>
                <dd>
                  <address className="not-italic">
                    {OHIO.street}, {OHIO.city}, {OHIO.state} {OHIO.zip}
                  </address>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-asp-blue">Hours</dt>
                <dd>{OHIO.hours}</dd>
              </div>
              <div>
                <dt className="font-bold text-asp-blue">Phone</dt>
                <dd>
                  <A href={TEL}>{BUSINESS.phone}</A>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-asp-blue">Areas</dt>
                <dd>{AREAS.slice(0, -1).join(", ")} and Delaware</dd>
              </div>
            </dl>
          </div>
        </Two>
      </Band>

      <FAQAccordion faqs={FAQS} heading="Marketing questions for central Ohio home service owners" />
      <p className="mx-auto max-w-3xl bg-white px-4 pb-12 text-sm text-gray-500 sm:px-6 lg:px-8">
        Google&apos;s rules:{" "}
        <A href="https://support.google.com/localservices/answer/6245891?hl=en">Local Services Ads policy</A>,{" "}
        <A href="https://support.google.com/business/answer/9157481?hl=en">service areas</A> and{" "}
        <A href="https://support.google.com/business/answer/3038177?hl=en">Business Profile guidelines</A>.
      </p>

      <section className="bg-asp-black py-14 text-white md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-black text-white md:text-4xl">Put your budget where the right jobs are</h2>
          <p className="mb-8 text-lg text-white/70">
            Call{" "}
            <a href={TEL} className="text-white underline">
              {BUSINESS.phone}
            </a>{" "}
            and tell us which jobs pay best and where you want more of them. If you&apos;d rather set a time, book a
            strategy call.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={TEL}
              className="inline-block rounded-[var(--radius-asp-md)] bg-asp-gradient-primary px-8 py-4 text-base font-bold text-white no-underline"
            >
              Call {BUSINESS.phone}
            </a>
            <Link
              href="/strategy-call"
              className="inline-block rounded-[var(--radius-asp-md)] border border-white/30 px-8 py-4 text-base font-bold text-white no-underline hover:bg-white/5"
            >
              Book a strategy call
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
