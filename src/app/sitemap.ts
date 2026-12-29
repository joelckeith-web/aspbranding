import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog/posts";
import { getPublishedTradePages, tradePageUrl, type TradePageKind } from "@/lib/trade-pages";
import { REPLAY, REPLAY_PATH, replayIndexable } from "@/lib/webinar-replay";

const BASE = "https://www.aspbranding.com";

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/growth-system", priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-integration", priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-consulting", priority: 0.8, changeFrequency: "monthly" },
  { path: "/chatgpt-ads-management", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" },
  { path: "/seo", priority: 0.9, changeFrequency: "monthly" },
  { path: "/jacksonville", priority: 0.8, changeFrequency: "monthly" },
  { path: "/ppc", priority: 0.9, changeFrequency: "monthly" },
  { path: "/meta-ads", priority: 0.8, changeFrequency: "monthly" },
  { path: "/custom-ai-solutions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/website-design", priority: 0.9, changeFrequency: "monthly" },
  { path: "/aeo", priority: 0.8, changeFrequency: "monthly" },
  { path: "/geo", priority: 0.7, changeFrequency: "monthly" },
  { path: "/what-you-own", priority: 0.8, changeFrequency: "monthly" },
  { path: "/local-seo-pro", priority: 0.8, changeFrequency: "monthly" },
  { path: "/content-creation", priority: 0.8, changeFrequency: "monthly" },
  { path: "/podcast", priority: 0.8, changeFrequency: "monthly" },
  { path: "/fractional", priority: 0.8, changeFrequency: "monthly" },
  { path: "/diagnostic", priority: 0.7, changeFrequency: "monthly" },
  { path: "/ai-readiness", priority: 0.7, changeFrequency: "monthly" },
  { path: "/marketing-budget-calculator", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/press", priority: 0.5, changeFrequency: "monthly" },
  { path: "/press/home-inspection-call-study", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  let posts: Awaited<ReturnType<typeof getAllPosts>> = [];
  try {
    posts = await getAllPosts();
  } catch {
    posts = [];
  }

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified:
      (post.frontmatter as { dateModified?: string }).dateModified
        ? new Date((post.frontmatter as { dateModified?: string }).dateModified!)
        : post.frontmatter.publishDate
        ? new Date(post.frontmatter.publishDate)
        : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const tradeKinds: TradePageKind[] = ["industry", "seo", "ppc", "partner"];
  const tradeEntries: MetadataRoute.Sitemap = tradeKinds.flatMap((kind) =>
    getPublishedTradePages(kind).map((p) => ({
      url: `${BASE}${tradePageUrl(p)}`,
      lastModified: new Date(p.dateModified),
      changeFrequency: "monthly" as const,
      priority: kind === "industry" ? 0.8 : 0.7,
    })),
  );
  const industriesIndex: MetadataRoute.Sitemap = getPublishedTradePages("industry").length
    ? [{ url: `${BASE}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.8 }]
    : [];

  // Webinar replay: listed for search engines only once its video and
  // transcript are in. It is never linked from the nav or any page.
  const replayEntry: MetadataRoute.Sitemap =
    replayIndexable() && REPLAY.uploadDate
      ? [{ url: `${BASE}${REPLAY_PATH}`, lastModified: new Date(REPLAY.uploadDate), changeFrequency: "yearly", priority: 0.5 }]
      : [];

  return [...staticEntries, ...industriesIndex, ...tradeEntries, ...blogEntries, ...replayEntry];
}
