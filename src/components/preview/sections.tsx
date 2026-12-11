/*
  Segment options for the /preview/home design study. Copy is reused verbatim
  from the live homepage components (Hero, GrowthSystem, ResultsBanner,
  Industries, Testimonials, WhyChoose, ConsultationCTA, ClientLogos). Only the
  presentation and motion change. Round 2 (Dec 11): Industries and
  Results kept as built; the other segments replaced with new options. Testimonials are attributed "ASP client".
*/
import Link from "next/link";
import type { CSSProperties } from "react";
import industries from "@/data/industries.json";
import testimonials from "@/data/testimonials.json";
import { BUSINESS } from "@/lib/constants";
import { HeroVideoBackground } from "@/components/sections/HeroVideoBackground";
import { BrandIcon, type BrandIconName } from "@/components/ui/BrandIcon";
import { VikingInterview } from "@/components/sections/VikingInterview";
import { QcInterview } from "@/components/sections/QcInterview";
import { CountUp, Reveal, ViewScene } from "./motion";
import { Stars } from "./Stars";

/* ── Shared copy (verbatim from live components) ── */
const HERO = {
  eyebrow: "AI integrators for home service businesses",
  sub: "We integrate AI, marketing, and operations into the growth systems modern home service businesses run on every day. More leads. More closed jobs. More margin — without trading away your data or your brand.",
};
const BADGES = [
  { file: "hcp-affiliate.png", alt: "Housecall Pro Affiliate" },
  { file: "google-partner-light.png", alt: "Google Partner — ASP" },
  { file: "meta-business-partner.webp", alt: "Meta Business Partner — ASP" },
  { file: "nahb-light.png", alt: "NAHB Member — ASP" },
  { file: "nefba-light.png", alt: "Northeast Florida Builders Association Member — ASP" },
  { file: "superior-service-color.png", alt: "Superior Service Award" },
];
const CLIENTS = [
  { name: "Titan Inspection Services", file: "titan-inspection.jpg" },
  { name: "Viking Heating & Air Conditioning", file: "viking-hvac.jpg" },
  { name: "Good Faith Inspections", file: "good-faith-inspections.png" },
  { name: "Mr. Wright Flooring", file: "mrwright-flooring.png" },
  { name: "Outdoor Renovations", file: "outdoor-renovations.jpg" },
  { name: "Airstrike HVAC", file: "airstrike-hvac.jpg" },
  { name: "1874 Design Studio", file: "1874-design-studio.svg" },
  { name: "Extraordinary Flooring", file: "extraordinary-flooring-logo.svg" },
  { name: "Mr. Rooter", file: "mrr-color-logo.svg" },
  { name: "Window World", file: "brand-logo.svg" },
  { name: "Alpha Solutions", file: "alpha-solutions.webp" },
  { name: "QC Mechanical", file: "qc-mechanical.png" },
];
const SYSTEM_INTRO =
  "Most agencies sell you ads. We build the growth system around your business — the marketing that gets the lead, the operations that convert it, and the follow-up that keeps the margin.";
const OUTCOMES = [
  {
    label: "More Leads",
    headline: "Leads your pipeline actually needs.",
    body: "Local SEO, Google Business Profile, paid media, AEO visibility. Engineered for owner-operators who need predictable lead flow — not vanity traffic.",
    img: "/images/backgrounds/hero-trades-2.jpg",
  },
  {
    label: "Better Operations",
    headline: "AI that works the job, not the dashboard.",
    body: "We're a Housecall Pro Affiliate. We set up the HCP AI tools — CSR AI, dispatch, attribution, reporting — so every lead is answered, tracked, and attributed to the channel that delivered it.",
    img: "/images/backgrounds/viking-attic-tech.jpg",
  },
  {
    label: "Stronger Margin",
    headline: "Follow-up systems that protect profit.",
    body: "Quote-to-close sequences, win-back automations, review capture, and the reporting that proves what's actually moving revenue. Marketing earns its seat at the table.",
    img: "/images/backgrounds/viking-rooftop-crew.jpg",
  },
];
const TILES = [
  { stat: "4–5×", unit: "ROAS", label: "Average return on ad spend for home inspection clients on the Growth System." },
  { stat: "+25%", unit: "Attributed Revenue", label: "Average yearly attributed revenue increase across home inspection clients." },
  { stat: "3×", unit: "Lead Volume", label: "Average increase in qualified inbound leads within the first 6 months on the Growth System." },
  { stat: "100%", unit: "Yours", label: "You own the data. You own the assets. Every time." },
];
const RESULTS_HEAD = "What the Growth System delivers for our clients.";
const RESULTS_SUB =
  "Industry-level averages pulled from our active book of business. Anonymized by client, reported by trade.";
const INDUSTRIES_SUB =
  "We build growth systems for home service businesses — the trades that keep neighborhoods running. Whether you're in a category below or something adjacent, if you rely on local leads to grow, we've probably worked with a business like yours.";
const WHY_HEAD = "Premium work, without the traps most agencies set.";
const WHY_BODY =
  "Most home service marketing agencies rent you traffic, rent you tools, and either keep your data when you leave — or charge you a steep fee to hand it over. We work the other way around. You own your website, your ad accounts, your CRM data, your content, your automations. Everything we build goes in your name from day one, at no exit cost.";
const PROOFS = [
  { title: "You own everything.", body: "Domain, hosting, content, data, creative assets, automations. Signed over at onboarding. In writing. No handover fees, ever." },
  { title: "Housecall Pro native.", body: "Housecall Pro Affiliate. We know the HCP AI stack cold and we train your team on it." },
  { title: "Real AI, not AI slop.", body: "We're not shipping half-baked AI experiments. Every integration we build is a proven system that's increased revenue and internal efficiency for real home service operators. If it doesn't move a number, we don't ship it." },
  { title: "Operator-led.", body: "Led by a marketing operator who has spent years inside home service companies. Our leadership team owns a home service business, so every play we run is one we've run on our own P&L first." },
];
const DELIVERABLES = [
  "Complete ASP Growth System™ assessment",
  "Revenue barrier analysis and breakthrough strategy",
  "Custom package recommendation based on your revenue stage",
  "90-day systematic implementation roadmap",
  "No-obligation consultation with our growth specialists",
];
const CTA_BODY =
  "Schedule your ASP Growth System™ assessment to discover which proven package will systematically break through your revenue ceiling. We'll analyze your current position and recommend the system that fits where your business is now.";

const verifiedQuotes = (testimonials as { quote: string; verified: boolean }[])
  .filter((t) => t.verified)
  .map((t) => t.quote);

const wrap = "max-w-[80rem] mx-auto px-5 sm:px-8";

/* ═════════════ RESULTS ═════════════ */

/** A — Ledger: outlined numbers fill and count up, rules draw in. */
export function ResultsA() {
  return (
    <section className={`py-28 ${wrap}`}>
      <Reveal className="max-w-3xl mb-16">
        <span className="pv-eyebrow mb-5">Results</span>
        <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-5">{RESULTS_HEAD}</h2>
        <p className="text-white/60 text-lg">{RESULTS_SUB}</p>
      </Reveal>
      <div>
        {TILES.map((t, i) => (
          <Reveal key={t.unit} delay={i * 90}>
            <div className="pv-rule h-px bg-gradient-to-r from-[var(--violet)] via-white/20 to-transparent" />
            <div className="grid md:grid-cols-[minmax(0,1fr)_11rem_minmax(0,1.1fr)] gap-4 md:gap-12 items-center py-8 md:py-10">
              <div className="pv-outline-num font-black leading-none text-[clamp(4rem,10vw,8.5rem)]">
                <CountUp value={t.stat} />
              </div>
              <div className="text-xs font-bold tracking-[0.22em] uppercase text-[var(--violet)]">{t.unit}</div>
              <p className="text-white/65 text-lg leading-relaxed max-w-[44ch]">{t.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Link href="/case-studies" className="pv-btn pv-btn-ghost mt-8">Read the case studies <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
    </section>
  );
}

/** B — Stacked cards: each result pins and the next slides over it. */
export function ResultsB() {
  return (
    <section className={`py-28 ${wrap} grid md:grid-cols-[0.9fr_1.1fr] gap-12`}>
      <div className="md:sticky md:top-[18vh] self-start">
        <span className="pv-eyebrow mb-5">Results</span>
        <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-5">{RESULTS_HEAD}</h2>
        <p className="text-white/60 text-lg mb-8">{RESULTS_SUB}</p>
        <Link href="/case-studies" className="pv-btn pv-btn-ghost">Read the case studies <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
      </div>
      <div className="space-y-[14vh] pb-[10vh]">
        {TILES.map((t, i) => (
          <div
            key={t.unit}
            className="pv-stack-card rounded-3xl p-10 md:p-14 border border-white/10 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.9)]"
            style={{ "--i": i, background: `linear-gradient(140deg, ${["#0d1430", "#14102e", "#0b1a2e", "#130d26"][i]}, #05070d)` } as CSSProperties}
          >
            <div className="text-xs font-bold tracking-[0.22em] uppercase text-[var(--cyan)] mb-6">{t.unit}</div>
            <div className="font-black leading-none text-[clamp(4.5rem,9vw,8rem)] pv-grad-text">{t.stat}</div>
            <p className="text-white/70 text-lg leading-relaxed mt-6 max-w-[40ch]">{t.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═════════════ INDUSTRIES ═════════════ */

function IndustriesHead() {
  return (
    <div className="max-w-2xl">
      <span className="pv-eyebrow mb-5">Industries</span>
      <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-5">Who we help</h2>
      <p className="text-white/60 text-lg leading-relaxed">{INDUSTRIES_SUB}</p>
    </div>
  );
}

/** A — Expanding panels: hover or tab into a trade to open it. */
export function IndustriesA() {
  const list = industries.slice(0, 8);
  return (
    <section className={`py-28 ${wrap}`}>
      <Reveal className="mb-12"><IndustriesHead /></Reveal>
      <Reveal>
        <div className="pv-panels">
          {list.map((ind) => (
            <div key={ind.name} className="pv-panel bg-[var(--ink-2)]" tabIndex={0}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ind.image} alt={ind.name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <span className="pv-panel-name absolute bottom-6 left-1/2 -translate-x-1/2 font-black text-xl whitespace-nowrap">{ind.name}</span>
              <div className="pv-panel-body absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className="font-black text-2xl md:text-3xl mb-2">
                  {ind.name === "HVAC" ? <Link href="/industries/hvac" className="underline underline-offset-4 decoration-white/40">{ind.name}</Link> : ind.name}
                </h3>
                <p className="text-white/75 text-sm md:text-base leading-relaxed max-w-[44ch]">{ind.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
      <p className="mt-8 text-white/40 text-sm">Don&apos;t see your trade listed? Reach out &mdash; there&apos;s a good chance we&apos;ve worked with a business like yours.</p>
    </section>
  );
}

/** B — Kinetic type: trade names drift with scroll over a sliding photo strip. */
export function IndustriesB() {
  const names = industries.map((i) => i.name);
  return (
    <ViewScene as="section" className="py-28 overflow-hidden">
      <div className={`${wrap} mb-14`}><Reveal><IndustriesHead /></Reveal></div>
      <div className="pv-drift-l whitespace-nowrap font-black text-[clamp(3rem,9vw,8rem)] leading-none pv-outline-type">
        {names.slice(0, 7).join("  ·  ")}
      </div>
      <div className="pv-drift-r flex gap-5 my-10 w-max">
        {industries.map((ind) => (
          <figure key={ind.name} className="relative w-[300px] lg:w-[360px] h-[420px] rounded-3xl overflow-hidden shrink-0 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ind.image} alt={ind.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-black text-2xl mb-2">{ind.name}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{ind.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="pv-drift-l whitespace-nowrap font-black text-[clamp(3rem,9vw,8rem)] leading-none pv-outline-type" style={{ marginLeft: "20vw" }}>
        {names.slice(7).join("  ·  ")}
      </div>
    </ViewScene>
  );
}

/* ═════════════ Round 2 (Dec 11): new options for the segments Joel passed on.
   Direction taken from what he kept (Industries, Results, Our Work): real
   photos and real numbers, light sections between dark ones, motion on entry
   only. Nothing pins the page or holds the scroll. ═════════════ */

function HeroCtas({ light = false }: { light?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a href={`tel:${BUSINESS.phoneLink}`} className="pv-btn pv-btn-primary">
        Call {BUSINESS.phone}
      </a>
      <Link href="/contact" className={`pv-btn ${light ? "pv-btn-navy-ghost" : "pv-btn-ghost"}`}>
        Book a growth audit <span className="pv-arrow" aria-hidden>&rarr;</span>
      </Link>
    </div>
  );
}

function Badges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-8 md:gap-10 ${className}`}>
      {BADGES.map((b) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={b.file} src={`/images/badges/${b.file}`} alt={b.alt} className="h-10 md:h-12 w-auto object-contain opacity-80" loading="lazy" />
      ))}
    </div>
  );
}

function HeroHeading({ size }: { size: string }) {
  return (
    <h1 className={`font-black leading-[0.9] ${size}`}>
      <span className="pv-line"><span style={{ "--d": "80ms" } as CSSProperties}>Assess.</span></span>
      <span className="pv-line"><span style={{ "--d": "200ms" } as CSSProperties}>Strategize.</span></span>
      <span className="pv-line"><span className="pv-grad-text" style={{ "--d": "320ms" } as CSSProperties}>PERFORM.</span></span>
    </h1>
  );
}

/* ═════════════ HERO ═════════════ */

/** C — Video hero with a results bar: the footage stays, the proof sits on top of it. */
export function HeroC() {
  return (
    <ViewScene as="section" className="relative min-h-[100dvh] flex flex-col overflow-hidden">
      <div className="pv-par-media absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/backgrounds/hero-poster.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <HeroVideoBackground youtubeId="qpT2xpI5Lu4" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,7,13,0.92)] via-[rgba(5,7,13,0.6)] to-[rgba(5,7,13,0.15)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--ink)] to-transparent" />

      <div className={`relative z-10 flex-1 flex flex-col justify-center pt-32 pb-10 w-full ${wrap}`}>
        <span className="pv-eyebrow mb-6">{HERO.eyebrow}</span>
        <HeroHeading size="text-[clamp(3rem,7.5vw,7rem)]" />
        <Reveal delay={450} className="mt-8 max-w-[56ch]">
          <p className="text-lg md:text-xl leading-relaxed text-white/85">{HERO.sub}</p>
        </Reveal>
        <Reveal delay={600} className="mt-9"><HeroCtas /></Reveal>
      </div>

      <Reveal delay={750} className={`relative z-10 w-full pb-10 ${wrap}`}>
        <div className="rounded-2xl border border-white/15 bg-[rgba(5,7,13,0.55)] backdrop-blur-md grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {TILES.slice(0, 3).map((t) => (
            <div key={t.unit} className="px-6 py-5 flex items-baseline gap-3">
              <span className="font-black text-3xl md:text-4xl text-white tabular-nums"><CountUp value={t.stat} /></span>
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--cyan)]">{t.unit}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </ViewScene>
  );
}

const MOSAIC = [
  ["/images/trades/hvac-0.jpg", "/images/backgrounds/viking-attic-tech.jpg", "/images/trades/roofing-1.jpg"],
  ["/images/proof/dashboard-results.jpg", "/images/trades/plumbing-1.jpg", "/images/trades/landscaping-1.jpg"],
];

/** D — Split with the work: copy on the left, real job photos drifting on the right. */
export function HeroD() {
  return (
    <ViewScene as="section" className="relative min-h-[100dvh] overflow-hidden">
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 15% 40%, rgba(0,35,102,0.75), transparent 70%), radial-gradient(ellipse 50% 50% at 90% 80%, rgba(159,76,255,0.18), transparent 70%)" }} />
      <div className={`relative grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center min-h-[100dvh] pt-32 pb-16 ${wrap}`}>
        <div>
          <span className="pv-eyebrow mb-6">{HERO.eyebrow}</span>
          <HeroHeading size="text-[clamp(3rem,6.5vw,6.25rem)]" />
          <Reveal delay={450} className="mt-8 max-w-[54ch]">
            <p className="text-lg md:text-xl leading-relaxed text-white/80">{HERO.sub}</p>
          </Reveal>
          <Reveal delay={600} className="mt-9"><HeroCtas /></Reveal>
          <Reveal delay={750}><Badges className="mt-12 !gap-6 [&_img]:!h-8 lg:flex-nowrap" /></Reveal>
        </div>
        <div className="pv-mosaic relative h-[78vh] min-h-[520px] hidden lg:grid grid-cols-2 gap-4">
          {MOSAIC.map((col, c) => (
            <div key={c} className={`flex flex-col gap-4 ${c === 0 ? "pv-col-up" : "pv-col-down pt-16"}`}>
              {col.map((src, i) => (
                <Reveal key={src} delay={300 + (c * 3 + i) * 110} className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" />
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </ViewScene>
  );
}

/* ═════════════ PROOF (client logos) ═════════════ */

const LOGO_AREA = 5200;
const RATIOS: Record<string, number> = {
  "titan-inspection.jpg": 1.49, "viking-hvac.jpg": 2.46, "good-faith-inspections.png": 1.03,
  "mrwright-flooring.png": 1.15, "outdoor-renovations.jpg": 1.04, "airstrike-hvac.jpg": 1.87,
  "1874-design-studio.svg": 1.0, "extraordinary-flooring-logo.svg": 1.21, "mrr-color-logo.svg": 1.71,
  "brand-logo.svg": 2.87, "alpha-solutions.webp": 2.87, "qc-mechanical.png": 3.74,
};
function logoSize(file: string, area = LOGO_AREA) {
  const r = RATIOS[file] ?? 1.5;
  const h = Math.sqrt(area / r);
  return { height: `${Math.round(h)}px`, width: `${Math.round(h * r)}px` };
}

/** C — White strip (the live layout), logos in grey that colour in on hover. */
export function ProofC() {
  return (
    <section className="pv-light bg-white py-12">
      <p className="text-center text-xs uppercase tracking-[0.22em] text-asp-blue/55 font-bold mb-8 px-4">Trusted by Growing Businesses</p>
      <div className="pv-fade-edges overflow-hidden">
        <div className="pv-marq flex w-max items-center" style={{ "--dur": "50s" } as CSSProperties}>
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <div key={i} className="shrink-0 px-8 md:px-10 flex items-center" aria-hidden={i >= CLIENTS.length || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/clients/${c.file}`} alt={i >= CLIENTS.length ? "" : c.name} style={logoSize(c.file)} className="pv-logo-grey object-contain" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** D — Logo grid on white, cells fade up in sequence, partner badges underneath. */
export function ProofD() {
  return (
    <section className="pv-light bg-white py-20">
      <div className={wrap}>
        <Reveal className="text-center mb-10">
          <span className="pv-eyebrow">Trusted by Growing Businesses</span>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-l border-asp-blue/10">
          {CLIENTS.map((c, i) => (
            <Reveal key={c.file} delay={i * 60} className="border-r border-b border-asp-blue/10 h-32 flex items-center justify-center p-5 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/clients/${c.file}`} alt={c.name} style={logoSize(c.file, 4200)} className="object-contain transition-transform duration-500 group-hover:scale-110" loading="lazy" />
            </Reveal>
          ))}
        </div>
        <Reveal delay={300} className="mt-10 rounded-2xl bg-asp-blue px-8 py-6">
          <Badges className="justify-center" />
        </Reveal>
      </div>
    </section>
  );
}

/* ═════════════ GROWTH SYSTEM ═════════════ */

function SystemHead({ light = false }: { light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <span className="pv-eyebrow mb-5">The product</span>
      <h2 className={`font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-5 ${light ? "text-asp-blue" : ""}`}>One system. Three outcomes.</h2>
      <p className={`text-lg leading-relaxed ${light ? "text-asp-blue/70" : "text-white/65"}`}>
        {SYSTEM_INTRO}{" "}
        <span className={`font-semibold ${light ? "text-asp-purple" : "text-[var(--cyan)]"}`}>You own the data. You own the assets. We deliver the results.</span>
      </p>
    </div>
  );
}

/** C — Three photo columns that rise in sequence; photos wipe open on entry. */
export function SystemC() {
  return (
    <section id="system" className="py-28" style={{ background: "linear-gradient(180deg, var(--ink), #001233 55%, var(--ink))" }}>
      <div className={wrap}>
        <Reveal className="mb-14"><SystemHead /></Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {OUTCOMES.map((o, i) => (
            <Reveal key={o.label} delay={i * 140} as="div" className="group">
              <div className="pv-wipe relative aspect-[4/5] rounded-2xl overflow-hidden mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-5 bottom-5 text-xs font-bold tracking-[0.2em] uppercase text-white">0{i + 1} · {o.label}</span>
              </div>
              <h3 className="font-black text-2xl md:text-[1.7rem] leading-tight mb-3">{o.headline}</h3>
              <p className="text-white/65 leading-relaxed">{o.body}</p>
            </Reveal>
          ))}
        </div>
        <Link href="/solutions" className="pv-btn pv-btn-ghost mt-12">How the system works <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
      </div>
    </section>
  );
}

/** D — Zig-zag rows on a light background; photos wipe in from the side and drift slightly. */
export function SystemD() {
  return (
    <section id="system" className="pv-light bg-asp-surface-light py-28">
      <div className={wrap}>
        <Reveal className="mb-16"><SystemHead light /></Reveal>
        <div className="space-y-20 md:space-y-28">
          {OUTCOMES.map((o, i) => (
            <div key={o.label} className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <Reveal className={i % 2 ? "md:order-2" : ""}>
                <ViewScene className={`pv-wipe ${i % 2 ? "pv-wipe-r" : ""} relative aspect-[5/4] rounded-3xl overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,35,102,0.55)]`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={o.img} alt="" className="pv-par-img absolute inset-x-0 -top-[8%] w-full h-[116%] object-cover" loading="lazy" />
                </ViewScene>
              </Reveal>
              <Reveal delay={150}>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-asp-purple">0{i + 1} · {o.label}</span>
                <h3 className="font-black text-3xl md:text-5xl leading-[1] text-asp-blue mt-4 mb-5">{o.headline}</h3>
                <p className="text-asp-blue/70 text-lg leading-relaxed max-w-[52ch]">{o.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
        <Link href="/solutions" className="pv-btn pv-btn-navy mt-16">How the system works <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
      </div>
    </section>
  );
}

/* ═════════════ TESTIMONIALS ═════════════ */

function QuoteCard({ q, light = true }: { q: string; light?: boolean }) {
  return (
    <figure className={`h-full rounded-2xl p-7 flex flex-col ${light ? "bg-white border border-asp-blue/10 shadow-[0_20px_40px_-28px_rgba(0,35,102,0.45)]" : "bg-white/[0.04] border border-white/10"}`}>
      <Stars />
      <blockquote className={`mt-4 leading-relaxed flex-1 ${light ? "text-asp-blue/85" : "text-white/85"}`}>&ldquo;{q}&rdquo;</blockquote>
      <figcaption className={`mt-5 pt-5 border-t text-sm font-semibold ${light ? "border-asp-blue/10 text-asp-blue/55" : "border-white/10 text-white/55"}`}>ASP client</figcaption>
    </figure>
  );
}

/** C — Video interviews first, short quotes underneath. */
export function VoicesC() {
  const short = verifiedQuotes.filter((q) => q.length <= 220).slice(0, 3);
  return (
    <section className="pv-light bg-asp-surface-light py-28">
      <div className={wrap}>
        <Reveal className="max-w-3xl mb-12">
          <span className="pv-eyebrow mb-5">From the operators we work with</span>
          <h2 className="font-black text-4xl md:text-6xl leading-[0.95] text-asp-blue mt-4">Real operators. Real results.</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-8">
          <Reveal><VikingInterview /></Reveal>
          <Reveal delay={150}><QcInterview /></Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {short.map((q, i) => (
            <Reveal key={i} delay={i * 120}><QuoteCard q={q} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** D — One featured quote beside an interview, then a swipeable row of the rest. */
export function VoicesD() {
  const [featured, ...rest] = verifiedQuotes.filter((q) => q.length <= 300);
  return (
    <section className="pv-light bg-white py-28 overflow-hidden">
      <div className={wrap}>
        <span className="pv-eyebrow mb-10">From the operators we work with</span>
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 items-center mt-8">
          <Reveal>
            <Stars />
            <blockquote className="font-bold text-2xl md:text-[2.1rem] leading-[1.25] tracking-tight text-asp-blue mt-5">&ldquo;{featured}&rdquo;</blockquote>
            <p className="mt-6 text-sm font-semibold text-asp-blue/55">ASP client</p>
          </Reveal>
          <Reveal delay={150}><VikingInterview /></Reveal>
        </div>
      </div>
      <Reveal delay={200} className="mt-16">
        <div className="pv-snap flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 px-[max(1.25rem,calc((100vw-80rem)/2+2rem))] scroll-px-[max(1.25rem,calc((100vw-80rem)/2+2rem))]">
          {rest.map((q, i) => (
            <div key={i} className="snap-start shrink-0 w-[85vw] sm:w-[380px]"><QuoteCard q={q} /></div>
          ))}
        </div>
        <p className={`${wrap} text-sm text-asp-blue/45 mt-2`}>Swipe or scroll sideways for more.</p>
      </Reveal>
    </section>
  );
}

/* ═════════════ OWNERSHIP (Why ASP) ═════════════ */

const PROOF_ICONS: BrandIconName[] = ["key", "respond", "ai", "results"];

/** C — Light section: the ownership promise on the left, four icon cards on the right. */
export function WhyC() {
  return (
    <section className="pv-light bg-asp-surface-light py-28">
      <div className={`grid lg:grid-cols-[0.9fr_1.1fr] gap-14 ${wrap}`}>
        <Reveal className="self-start lg:sticky lg:top-28">
          <span className="pv-eyebrow mb-5">The difference</span>
          <h2 className="font-black text-4xl md:text-5xl leading-[0.98] text-asp-blue mt-4 mb-6">{WHY_HEAD}</h2>
          <p className="text-asp-blue/70 text-lg leading-relaxed">{WHY_BODY}</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-5">
          {PROOFS.map((p, i) => (
            <Reveal key={p.title} delay={i * 110}>
              <div className="h-full rounded-2xl bg-white border border-asp-blue/10 p-7 transition-transform duration-300 hover:-translate-y-1 shadow-[0_20px_40px_-30px_rgba(0,35,102,0.5)]">
                <BrandIcon name={PROOF_ICONS[i]} />
                <h3 className="font-black text-xl text-asp-blue mt-5 mb-2">{p.title}</h3>
                <p className="text-asp-blue/70 leading-relaxed text-[0.95rem]">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** D — Team photo behind the promise, slow drift; the four proofs line up along the bottom. */
export function WhyD() {
  return (
    <ViewScene as="section" className="relative overflow-hidden py-32">
      <div className="pv-par-media absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/backgrounds/team-at-work.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,7,13,0.95)] via-[rgba(0,18,51,0.85)] to-[rgba(5,7,13,0.6)]" />
      <div className={`relative ${wrap}`}>
        <Reveal className="max-w-3xl">
          <span className="pv-eyebrow mb-5">The difference</span>
          <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-6">{WHY_HEAD}</h2>
          <p className="text-white/75 text-lg leading-relaxed">{WHY_BODY}</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {PROOFS.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="pv-rule h-px bg-gradient-to-r from-[var(--cyan)] to-transparent mb-6" />
              <h3 className="font-black text-xl mb-3">{p.title}</h3>
              <p className="text-white/65 leading-relaxed text-[0.95rem]">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </ViewScene>
  );
}

/* ═════════════ FINAL CTA ═════════════ */

function CtaList({ light = false }: { light?: boolean }) {
  return (
    <ul className="space-y-3">
      {DELIVERABLES.map((d) => (
        <li key={d} className={`flex gap-3 ${light ? "text-asp-blue/80" : "text-white/80"}`}>
          <span className={light ? "text-asp-purple" : "text-[var(--cyan)]"} aria-hidden>&#10003;</span>
          {d}
        </li>
      ))}
    </ul>
  );
}

/** C — Joel beside the offer: a person to call, not a form. */
export function CtaC() {
  return (
    <section className="relative overflow-hidden" style={{ background: "radial-gradient(ellipse 70% 80% at 80% 60%, #0b3f8c, #002366 45%, #001233 100%)" }}>
      <div className={`relative grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-end pt-24 ${wrap}`}>
        <Reveal className="pb-24">
          <span className="pv-eyebrow mb-6">Take the Next Step</span>
          <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-4">Ready to Take Control of Your Marketing?</h2>
          <p className="text-[var(--cyan)] font-bold text-lg mb-4">Ready to Break Your Revenue Barrier?</p>
          <p className="text-white/75 leading-relaxed mb-8 max-w-[56ch]">{CTA_BODY}</p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a href={`tel:${BUSINESS.phoneLink}`} className="pv-btn pv-btn-primary">Call {BUSINESS.phone}</a>
            <Link href="/contact" className="pv-btn pv-btn-ghost">Get Started Now <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
          </div>
          <h3 className="font-bold text-lg mb-4">What You&apos;ll Get:</h3>
          <CtaList />
        </Reveal>
        <Reveal delay={200} className="relative hidden lg:block self-end">
          <div aria-hidden className="absolute inset-x-6 bottom-0 h-3/4 rounded-t-full" style={{ background: "radial-gradient(circle at 50% 70%, rgba(76,201,240,0.45), rgba(159,76,255,0.25) 45%, transparent 70%)" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/team/joel-cutout.webp" alt="Joel Keith, ASP" className="pv-rise-img rounded-t-[2rem] relative w-full max-w-[460px] mx-auto h-auto" loading="lazy" />
        </Reveal>
      </div>
    </section>
  );
}

/** D — Full-bleed job-site photo with a slow drift and a single, large call button. */
export function CtaD() {
  return (
    <ViewScene as="section" className="relative overflow-hidden py-32 md:py-40 text-center">
      <div className="pv-par-media absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/backgrounds/viking-rooftop-crew.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-[rgba(0,18,51,0.82)]" />
      <div className={`relative ${wrap} max-w-4xl`}>
        <Reveal>
          <span className="pv-eyebrow mb-6">Take the Next Step</span>
          <h2 className="font-black text-4xl md:text-7xl leading-[0.95] mt-4 mb-6">Ready to Take Control of Your Marketing?</h2>
          <p className="text-white/80 text-lg leading-relaxed mb-10 max-w-[60ch] mx-auto">{CTA_BODY}</p>
        </Reveal>
        <Reveal delay={150} className="flex flex-wrap justify-center gap-4">
          <a href={`tel:${BUSINESS.phoneLink}`} className="pv-btn pv-btn-primary text-lg px-9 py-5">Call {BUSINESS.phone}</a>
          <Link href="/contact" className="pv-btn pv-btn-ghost text-lg px-9 py-5">Get Started Now <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
        </Reveal>
        <Reveal delay={300} className="mt-12 flex flex-wrap justify-center gap-3">
          {DELIVERABLES.map((d) => (
            <span key={d} className="rounded-full border border-white/20 bg-white/5 backdrop-blur px-4 py-2 text-sm text-white/85">{d}</span>
          ))}
        </Reveal>
      </div>
    </ViewScene>
  );
}
