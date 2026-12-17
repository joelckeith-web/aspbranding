import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { CTABand } from "@/components/sections/CTABand";
import { BreadcrumbSchema } from "@/components/schema/StructuredData";
import { BUSINESS } from "@/lib/constants";
import { MEDIA_COPY as COPY, MEDIA_TOPICS } from "@/lib/media-copy";
import { clock, getMediaTranscript, getMediaVideos, isoDuration, type MediaVideo } from "@/lib/media";
import css from "./media.module.css";

// Every video on our YouTube channel, each with its description and full
// transcript (Joel, 2026-12-17). Transcripts are in the page HTML even while
// closed. Player frames load only when they scroll into view.

const PAGE_URL = "https://www.aspbranding.com/media";

export const metadata: Metadata = {
  title: { absolute: COPY.metaTitle },
  description: COPY.metaDescription,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ASP",
    url: PAGE_URL,
    title: COPY.metaTitle,
    description: COPY.metaDescription,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ASP: Assess. Strategize. Perform." }],
  },
  twitter: { card: "summary_large_image", creator: "@aspbranding", title: COPY.metaTitle, description: COPY.metaDescription, images: ["/og-image.png"] },
};

const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

function MediaSchema({ videos }: { videos: MediaVideo[] }) {
  const json = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${PAGE_URL}#page`,
    url: PAGE_URL,
    name: COPY.metaTitle,
    description: COPY.metaDescription,
    publisher: { "@id": "https://www.aspbranding.com/#organization" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: videos.length,
      itemListElement: videos.map((v, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: v.title,
        item: {
          "@type": "VideoObject",
          name: v.title,
          description: v.description,
          thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
          uploadDate: v.uploadDate,
          duration: isoDuration(v.seconds),
          embedUrl: `https://www.youtube.com/embed/${v.id}`,
          url: `${PAGE_URL}#video-${v.id}`,
        },
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }}
    />
  );
}

const Chevron = ({ open }: { open: string }) => (
  <svg
    className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 ${open}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const SUMMARY =
  "flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-asp-blue transition-colors hover:text-asp-purple [&::-webkit-details-marker]:hidden";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function transcriptHtml(video: MediaVideo): string {
  const paragraphs = getMediaTranscript(video.id);
  if (!paragraphs.length) return `<p>${COPY.noSpeech}</p>`;
  return paragraphs
    .map((p) => `<p>${video.kind === "video" ? `<b>${clock(p.seconds)}</b>` : ""}${escape(p.text)}</p>`)
    .join("");
}

function VideoCard({ video, heading: H }: { video: MediaVideo; heading: "h3" | "h4" }) {
  return (
    <article id={`video-${video.id}`} className={video.kind === "short" ? `${css.card} ${css.short}` : css.card}>
      <div className={css.frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&playsinline=1`}
          title={video.title}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <H className={css.title}>{video.title}</H>
      <p className={css.date}>
        {longDate.format(new Date(video.uploadDate))} · {clock(video.seconds)}
      </p>
      <p className={css.desc}>{video.description}</p>
      <details className={css.tx}>
        <summary>{COPY.transcriptLabel}</summary>
        <div
          className={css.body}
          tabIndex={0}
          role="region"
          aria-label={`Transcript: ${video.title}`}
          dangerouslySetInnerHTML={{ __html: transcriptHtml(video) }}
        />
      </details>
    </article>
  );
}

export default function MediaPage() {
  const videos = getMediaVideos();
  const topics = MEDIA_TOPICS.map((t) => {
    const all = videos.filter((v) => v.topic === t.id);
    return { ...t, full: all.filter((v) => v.kind === "video"), shorts: all.filter((v) => v.kind === "short") };
  }).filter((t) => t.full.length + t.shorts.length > 0);

  return (
    <main id="primary" className="site-main">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.aspbranding.com/" },
          { name: "Media", url: PAGE_URL },
        ]}
      />
      <MediaSchema videos={videos} />
      <Hero
        size="compact"
        eyebrow={COPY.eyebrow}
        heading={COPY.heading}
        subheading={COPY.subheading}
        ctaText={COPY.subscribe}
        ctaUrl={BUSINESS.social.youtube}
      />

      <nav aria-label="Video topics" className="border-b border-gray-200 bg-white">
        <ul className="mx-auto flex max-w-[var(--spacing-wide)] flex-wrap gap-2 px-4 py-5 sm:px-6 lg:px-8">
          {topics.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-asp-blue/20 px-4 text-sm font-bold text-asp-blue no-underline transition-colors hover:border-asp-purple hover:text-asp-purple"
              >
                {t.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {topics.map((t, i) => (
        <section key={t.id} id={t.id} className={`scroll-mt-20 py-12 md:py-16 ${i % 2 ? "bg-gray-50" : "bg-white"}`}>
          <div className="mx-auto max-w-[var(--spacing-wide)] px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-black text-asp-blue md:text-4xl">{t.title}</h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-gray-700">{t.intro}</p>
            {t.full.length > 0 && (
              <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
                {t.full.map((v) => (
                  <VideoCard key={v.id} video={v} heading="h3" />
                ))}
              </div>
            )}
            {t.shorts.length > 0 && (
              <details className="group/shorts mt-10 rounded-[var(--radius-asp-lg)] border border-asp-blue/15 bg-white" open={t.full.length === 0}>
                <summary className={`${SUMMARY} px-5 py-4 text-lg`}>
                  <h3 className="m-0 text-lg font-black">
                    {t.shorts.length} {t.shorts.length === 1 ? "short video" : "short videos"}: {t.title}
                  </h3>
                  <Chevron open="group-open/shorts:rotate-180" />
                </summary>
                <div className="grid grid-cols-1 gap-x-6 gap-y-10 px-5 pb-8 pt-3 sm:grid-cols-2 lg:grid-cols-4">
                  {t.shorts.map((v) => (
                    <VideoCard key={v.id} video={v} heading="h4" />
                  ))}
                </div>
              </details>
            )}
          </div>
        </section>
      ))}

      <CTABand
        heading={COPY.ctaHeading}
        subheading={COPY.ctaBody}
        buttonText={`Call ${BUSINESS.phone}`}
        buttonUrl={`tel:+1${BUSINESS.phoneLink}`}
        showPhone={false}
      />
    </main>
  );
}
