import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { STUDY_RELEASE, STUDY_NATIONAL_OUTLETS, STUDY_LOCAL_TV_OUTLETS } from "@/data/press";
import { OutletGroup } from "@/components/press/OutletGroup";
import { StatTiles } from "@/components/press/StatTiles";
import { BreadcrumbSchema } from "@/components/blog/SchemaMarkup";

// ASP's own full version of the December 2026 call study release. The study
// article (/blog/what-20000-...) owns the charts, advice and FAQ; this page
// carries findings, method and coverage only, so the two do not compete.

const BASE = "https://www.aspbranding.com";
const URL = `${BASE}${STUDY_RELEASE.href}`;
const META_TITLE = "Study: Home Inspection Companies Missed 28% of Calls";
const META_DESCRIPTION =
  "ASP studied nearly 20,000 inbound calls to multiple home inspection companies. They missed 28%, and 52% of booking or price calls booked on the call.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: STUDY_RELEASE.href },
  openGraph: {
    type: "article",
    siteName: "ASP",
    url: URL,
    title: STUDY_RELEASE.title,
    description: META_DESCRIPTION,
    publishedTime: STUDY_RELEASE.date,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ASP" }],
  },
  twitter: { card: "summary_large_image", title: STUDY_RELEASE.title, description: META_DESCRIPTION, images: ["/og-image.png"] },
};

const newsArticle = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "@id": `${URL}#release`,
  headline: STUDY_RELEASE.title,
  description: META_DESCRIPTION,
  url: URL,
  mainEntityOfPage: URL,
  datePublished: `${STUDY_RELEASE.date}T14:00:00Z`,
  dateModified: "2026-12-28T12:00:00Z",
  dateline: STUDY_RELEASE.dateline,
  inLanguage: "en-US",
  image: `${BASE}/og-image.png`,
  author: { "@type": "Organization", "@id": `${BASE}/#organization`, name: "ASP", url: BASE },
  publisher: {
    "@type": "Organization",
    "@id": `${BASE}/#organization`,
    name: "ASP",
    logo: { "@type": "ImageObject", url: `${BASE}/images/logos/asp-logo.png` },
  },
  isBasedOn: `${BASE}${STUDY_RELEASE.studyHref}`,
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 text-[17px] leading-relaxed text-gray-700 [&_p]:m-0 [&_ul]:m-0 [&_ul]:pl-5 [&_ul]:list-disc [&_li]:mb-1.5 [&_strong]:text-asp-blue">
      <h2 className="m-0 font-black text-2xl leading-tight text-asp-blue">{title}</h2>
      {children}
    </section>
  );
}

const linkClass = "font-bold text-asp-blue underline hover:text-asp-purple";

export default function CallStudyReleasePage() {
  return (
    <main id="primary" className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(newsArticle) }} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: BASE },
          { name: "Press", url: `${BASE}/press` },
          { name: STUDY_RELEASE.title, url: URL },
        ]}
      />

      <section className="bg-asp-surface-navy text-white pt-36 pb-14 md:pt-40 md:pb-16">
        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/press"
            className="inline-block font-bold text-xs uppercase tracking-widest text-asp-blue-light hover:text-white no-underline mb-4"
          >
            Press
          </Link>
          <h1 className="font-black text-3xl md:text-5xl leading-tight max-w-4xl mb-4">{STUDY_RELEASE.title}</h1>
          <p className="text-white/60 text-sm md:text-base m-0">
            <time dateTime={STUDY_RELEASE.date}>{STUDY_RELEASE.dateLabel}</time> · {STUDY_RELEASE.dateline} · Distributed by{" "}
            {STUDY_RELEASE.wire}
          </p>
        </div>
      </section>

      <div className="py-14 md:py-16 bg-white">
        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-14 lg:gap-16">
          <article className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 text-lg leading-relaxed text-gray-800 [&_p]:m-0">
              <p>
                ASP studied nearly 20,000 inbound calls over twelve months. The calls went to multiple home inspection
                companies ASP works with. The companies missed 28% of about 19,400 inbound calls, or more than one call in
                four.
              </p>
              <p>
                The study also tracked what happened to missed callers, how booking and price calls ended, what callers asked
                and why they held off. Joel Keith, CEO of ASP, led the analysis.
              </p>
            </div>

            <StatTiles stats={STUDY_RELEASE.stats} />

            <Section title="When home inspection calls were missed">
              <p>
                The companies missed 28% of about 19,400 inbound calls. That is about 5,300 missed calls over twelve months.
                The missed rate changed by day and by hour:
              </p>
              <ul>
                <li>On Mondays, 31% of inbound calls were missed, the highest rate of any day.</li>
                <li>On Sundays, 21% of inbound calls were missed, the lowest rate of any day.</li>
                <li>At 7 AM, 36% of inbound calls were missed, the highest rate of any hour.</li>
                <li>At 7 PM, 16% of inbound calls were missed, the lowest rate of any hour.</li>
              </ul>
            </Section>

            <Section title="What happened after a missed call">
              <p>
                Most missed callers still talked with the company soon after. Among missed callers, 89% had a conversation with
                the company within 24 hours. About 600 missed calls had no conversation in the next 24 hours. A conversation
                means 20 seconds or more of talk in either direction.
              </p>
            </Section>

            <figure className="m-0 rounded-[var(--radius-asp-xl)] bg-asp-surface-light p-7">
              <blockquote className="m-0 text-xl leading-snug font-semibold text-asp-blue">
                &ldquo;{STUDY_RELEASE.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-gray-500">Joel Keith, CEO, ASP</figcaption>
            </figure>

            <Section title="How booking and price calls ended">
              <p>About 7,100 calls were about booking or getting a price. Here is how those calls ended:</p>
              <ul>
                <li>In 52% of booking or price calls, the caller booked on the call.</li>
                <li>23% ended with a callback pending.</li>
                <li>In 19%, the caller got a price and did not book.</li>
                <li>In 3%, the caller said no or went elsewhere.</li>
              </ul>
              <p>The share that booked on the call stayed between 49% and 55% every month.</p>
            </Section>

            <Section title="What callers asked home inspection companies">
              <p>
                ASP logged about 8,300 questions from callers. Price was the most common question, and callers asked it every
                month.
              </p>
              <ul>
                <li>Price: 17% of logged questions.</li>
                <li>How soon: 14% of logged questions. It rose to 17% in March and 19% in May.</li>
                <li>How to pay: 12% of logged questions.</li>
              </ul>
              <p>Sewer scope was named in 24.7% of answered calls. That is about a quarter of calls, all year long.</p>
            </Section>

            <Section title="Why callers held back">
              <p>
                ASP logged about 3,800 hesitations during the study. A hesitation is a reason a caller gave for holding back.
                Checking with someone first was the most common, ahead of timing.
              </p>
              <ul>
                <li>Check with someone first: 26% of logged hesitations.</li>
                <li>Timing: 22% of logged hesitations.</li>
                <li>Price: 13% of logged hesitations.</li>
              </ul>
            </Section>

            <Section title="Call volume followed the season">
              <p>
                Call volume at the home inspection companies in the study followed the season, not the week. It started
                building in January and reached its peak from March through August. Volume fell from October into December.
              </p>
            </Section>

            <Section title="Card numbers were read aloud on recorded calls">
              <p>
                Some customers read their payment card number out loud on recorded calls. ASP ran a pattern check for a
                card-length number near words like &ldquo;card,&rdquo; &ldquo;expiration&rdquo; or &ldquo;security
                code.&rdquo; A couple of hundred transcripts contained such a number. Anyone with access to call history can
                read those records.
              </p>
            </Section>

            <Section title="How ASP counted the calls">
              <ul>
                <li>
                  <strong>Whose calls:</strong> The calls went to multiple home inspection companies ASP works with.
                </li>
                <li>
                  <strong>Missed call:</strong> An inbound call nobody answered.
                </li>
                <li>
                  <strong>Conversation:</strong> 20 seconds or more of talk in either direction.
                </li>
                <li>
                  <strong>Booked on the call:</strong> The 52% counts only booking or price calls where the caller booked on
                  the call. Callbacks that booked later are not counted, so the real booking rate is higher.
                </li>
              </ul>
              <p>
                See the charts and what an owner can do about these findings in{" "}
                <Link href={STUDY_RELEASE.studyHref} className={linkClass}>
                  the full study of nearly 20,000 home inspection calls
                </Link>
                . Learn{" "}
                <Link href="/industries/home-inspection" className={linkClass}>
                  how ASP works with home inspection companies
                </Link>
                .
              </p>
            </Section>

            <Section title="About ASP">
              <p>
                ASP is a U.S.-based marketing and operations agency headquartered in Austin, Texas, serving home service
                operators nationwide, including HVAC, plumbing, electrical, roofing, restoration and adjacent trades. Working
                primarily done-for-you on recurring monthly service, ASP provides local SEO, local listing management, paid
                search, paid social advertising, advertising on AI chat platforms, answer engine optimization, AI integration
                and consulting, content creation, web design and marketing attribution. Clients own every asset ASP builds and
                all their data. ASP&apos;s approach: Assess. Strategize. Perform.
              </p>
            </Section>
          </article>

          <aside className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
            <h2 className="m-0 font-black text-2xl leading-tight text-asp-blue">Where this release was published</h2>
            <OutletGroup label="National and financial" outlets={STUDY_NATIONAL_OUTLETS} />
            <OutletGroup label="Local TV station sites" outlets={STUDY_LOCAL_TV_OUTLETS} />
            <div className="border-t border-gray-200 pt-6 text-[15px] text-gray-600">
              <p className="mb-2 mt-0 text-xs font-bold uppercase tracking-[0.12em] text-gray-500">Media contact</p>
              <p className="m-0">
                Joel Keith, CEO, ASP
                <br />
                <a href="mailto:info@aspbranding.com" className={linkClass}>
                  info@aspbranding.com
                </a>
                <br />
                <Link href="/contact" className={linkClass}>
                  Contact page
                </Link>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
