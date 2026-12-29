import type { Metadata } from "next";
import Link from "next/link";
import {
  PRESS_RELEASE,
  RANKING,
  STUDY_RELEASE,
  STUDY_NATIONAL_OUTLETS,
  NATIONAL_OUTLETS,
  LOCAL_TV_OUTLETS,
  LOCAL_TV_TOTAL,
  LOCAL_PAPER_OUTLETS,
} from "@/data/press";
import { OutletGroup } from "@/components/press/OutletGroup";
import { StatTiles } from "@/components/press/StatTiles";

const META_TITLE = "ASP Press Releases: Call Study and Company News";
const META_DESCRIPTION =
  "Read ASP's news releases: a December 2026 study of nearly 20,000 home inspection calls and the October 22, 2026 news on expanding marketing and AI services.";

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESCRIPTION,
  alternates: { canonical: "/press" },
  openGraph: {
    type: "website",
    siteName: "ASP",
    url: "https://www.aspbranding.com/press",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ASP" }],
  },
  twitter: { card: "summary_large_image", title: META_TITLE, description: META_DESCRIPTION, images: ["/og-image.png"] },
};

export default function PressPage() {
  return (
    <main id="primary" className="site-main">
      <section className="bg-asp-surface-navy text-white pt-36 pb-14 md:pt-40 md:pb-16">
        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-blue-light mb-4">Press</span>
          <h1 className="font-black text-3xl md:text-5xl leading-tight max-w-4xl mb-4">ASP news and press releases</h1>
          <p className="text-white/75 text-base md:text-lg m-0">
            Read ASP&apos;s news releases and see where each one was published.
          </p>
        </div>
      </section>

      <section className="bg-asp-surface-light py-10 md:py-12">
        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-black text-2xl md:text-3xl leading-tight max-w-4xl mb-3">
            <Link href={STUDY_RELEASE.href} className="text-asp-blue hover:text-asp-purple no-underline">
              {STUDY_RELEASE.title}
            </Link>
          </h2>
          <p className="text-gray-600 text-sm md:text-base m-0">
            <time dateTime={STUDY_RELEASE.date}>{STUDY_RELEASE.dateLabel}</time> · {STUDY_RELEASE.dateline} · Distributed by{" "}
            {STUDY_RELEASE.wire}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-16 bg-white">
        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-14">
          <div className="flex flex-col gap-6">
            <p className="text-lg leading-relaxed text-gray-800 m-0">{STUDY_RELEASE.summary}</p>
            <StatTiles stats={STUDY_RELEASE.stats} />
            <div className="flex flex-wrap gap-3">
              <Link
                href={STUDY_RELEASE.href}
                className="inline-block bg-asp-purple text-white font-bold py-3.5 px-6 rounded-[var(--radius-asp-md)] hover:bg-asp-blue no-underline"
              >
                Read the full release
              </Link>
              <Link
                href={STUDY_RELEASE.studyHref}
                className="inline-block border border-gray-300 text-asp-blue font-bold py-3.5 px-6 rounded-[var(--radius-asp-md)] hover:border-asp-blue no-underline"
              >
                Read the full study
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <OutletGroup label="National and financial" outlets={STUDY_NATIONAL_OUTLETS} />
          </div>
        </div>
      </section>

      <section className="bg-asp-surface-light py-10 md:py-12">
        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-black text-2xl md:text-3xl leading-tight text-asp-blue max-w-4xl mb-3">{PRESS_RELEASE.title}</h2>
          <p className="text-gray-600 text-sm md:text-base m-0">
            <time dateTime={PRESS_RELEASE.date}>{PRESS_RELEASE.dateLabel}</time> · {PRESS_RELEASE.dateline} · Distributed by{" "}
            {PRESS_RELEASE.wire}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-16 bg-white">
        <div className="max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-14">
          <div className="flex flex-col gap-6">
            <p className="text-lg leading-relaxed text-gray-800 m-0">
              ASP was listed on TopMarketingAgencies.com&apos;s 2026 page of home services marketing agencies. In 2026, ASP
              is expanding its marketing and AI services for home service companies, including answer engine optimization
              and AI tools that help owners run their businesses more efficiently.
            </p>
            <figure className="m-0 rounded-[var(--radius-asp-xl)] bg-asp-surface-light p-7">
              <blockquote className="m-0 text-xl leading-snug font-semibold text-asp-blue">
                &ldquo;This ranking means a lot to everyone on our team, because it reflects the work we do for our clients
                every day.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-gray-500">Joel Keith, CEO, ASP</figcaption>
            </figure>
            <div className="flex flex-wrap gap-3">
              <a
                href={PRESS_RELEASE.url}
                target="_blank"
                rel="noopener"
                className="inline-block bg-asp-purple text-white font-bold py-3.5 px-6 rounded-[var(--radius-asp-md)] hover:bg-asp-blue no-underline"
              >
                Read the full release on AP News
              </a>
              <a
                href={RANKING.url}
                target="_blank"
                rel="noopener"
                className="inline-block border border-gray-300 text-asp-blue font-bold py-3.5 px-6 rounded-[var(--radius-asp-md)] hover:border-asp-blue no-underline"
              >
                See the TopMarketingAgencies.com list
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <OutletGroup label="National and financial" outlets={NATIONAL_OUTLETS} />
            <OutletGroup
              label="Local TV station sites"
              outlets={LOCAL_TV_OUTLETS}
              more={`and ${LOCAL_TV_TOTAL - LOCAL_TV_OUTLETS.length} more station sites`}
            />
            <OutletGroup label="Local newspaper sites" outlets={LOCAL_PAPER_OUTLETS} />
            <p className="border-t border-gray-200 pt-4 text-sm text-gray-500 m-0">
              Media inquiries: <Link href="/contact">contact us</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
