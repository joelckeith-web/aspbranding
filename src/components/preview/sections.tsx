/*
  Segment options for the /preview/home design study. Copy is reused verbatim
  from the live homepage components (Hero, GrowthSystem, ResultsBanner,
  Industries, Testimonials, WhyChoose, ConsultationCTA, ClientLogos). Only the
  presentation and motion change. Testimonials are attributed "ASP client".
*/
import Link from "next/link";
import type { CSSProperties } from "react";
import industries from "@/data/industries.json";
import testimonials from "@/data/testimonials.json";
import { BUSINESS } from "@/lib/constants";
import { HeroVideoBackground } from "@/components/sections/HeroVideoBackground";
import {
  CountUp,
  HorizontalScene,
  PinnedScene,
  Reveal,
  Spotlight,
  ViewScene,
  WordScrub,
} from "./motion";
import { QuoteRotator, Stars } from "./QuoteRotator";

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

function HeroCtas() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Link href="/contact" className="pv-btn pv-btn-primary">
        Book a growth audit <span className="pv-arrow" aria-hidden>&rarr;</span>
      </Link>
      <Link href="#pricing" className="pv-btn pv-btn-ghost">
        See the Growth System
      </Link>
      <a href={`tel:${BUSINESS.phoneLink}`} className="text-white/70 hover:text-white font-semibold underline underline-offset-4 decoration-white/30">
        or call {BUSINESS.phone}
      </a>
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

/* ═════════════ HERO ═════════════ */

/** A — Cinematic shrink: full-bleed footage contracts into a framed card. */
export function HeroA() {
  return (
    <PinnedScene length={2} stageClassName="bg-[var(--ink)]">
      <div className="pv-hero-a-frame absolute inset-0 overflow-hidden">
        <div className="pv-hero-a-media absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/backgrounds/hero-poster.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <HeroVideoBackground youtubeId="qpT2xpI5Lu4" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[rgba(5,7,13,0.35)] to-[rgba(5,7,13,0.55)]" />
      </div>

      <div className={`pv-hero-a-copy relative z-10 h-full flex flex-col justify-end pb-[14vh] ${wrap}`}>
        <span className="pv-eyebrow mb-6">{HERO.eyebrow}</span>
        <h1 className="font-black leading-[0.88] text-[clamp(3.2rem,10vw,9.5rem)]">
          <span className="pv-line"><span style={{ "--d": "100ms" } as CSSProperties}>Assess.</span></span>
          <span className="pv-line"><span style={{ "--d": "260ms" } as CSSProperties}>Strategize.</span></span>
          <span className="pv-line"><span className="pv-grad-text" style={{ "--d": "420ms" } as CSSProperties}>PERFORM.</span></span>
        </h1>
      </div>

      <div className={`pv-hero-a-after absolute inset-0 z-10 flex items-center ${wrap}`}>
        <div className="max-w-2xl rounded-3xl bg-[rgba(5,7,13,0.72)] backdrop-blur-md border border-white/10 p-8 md:p-12 shadow-[0_30px_80px_-20px_rgba(0,35,102,0.8)]">
          <p className="text-xl md:text-2xl leading-relaxed text-white/90 mb-8 max-w-[60ch]">{HERO.sub}</p>
          <HeroCtas />
          <Badges className="mt-10" />
        </div>
      </div>
    </PinnedScene>
  );
}

/** B — Type as a window: PERFORM. carries the footage inside its letters. */
export function HeroB() {
  return (
    <ViewScene as="section" className="relative min-h-[100dvh] pt-32 pb-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(76,201,240,0.16), transparent 70%), radial-gradient(ellipse 60% 40% at 80% 90%, rgba(159,76,255,0.18), transparent 70%)" }} />
      <div className={`relative ${wrap}`}>
        <span className="pv-eyebrow mb-6">{HERO.eyebrow}</span>
        <h1 className="font-black">
          <span className="pv-line text-[clamp(2rem,5vw,4.5rem)] leading-none text-white/85">
            <span style={{ "--d": "80ms" } as CSSProperties}>Assess. Strategize.</span>
          </span>
          <span className="pv-line">
            <span className="pv-window-word block leading-[0.82] text-[clamp(3.6rem,14vw,13rem)]" style={{ "--d": "240ms" } as CSSProperties}>
              PERFORM.
            </span>
          </span>
        </h1>
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 items-end mt-6">
          <Reveal delay={500}>
            <p className="text-lg md:text-xl leading-relaxed text-white/75 max-w-[58ch]">{HERO.sub}</p>
          </Reveal>
          <Reveal delay={650}>
            <HeroCtas />
          </Reveal>
        </div>
        <Reveal delay={800}>
          <Badges className="mt-14 pt-10 border-t border-white/10" />
        </Reveal>
      </div>
    </ViewScene>
  );
}

/* ═════════════ PROOF (client logos) ═════════════ */

function LogoRow({ reverse = false }: { reverse?: boolean }) {
  const list = reverse ? [...CLIENTS].reverse() : CLIENTS;
  return (
    <div className="pv-fade-edges overflow-hidden">
      <div className={`pv-marq ${reverse ? "pv-marq-rev" : ""} flex w-max items-center`} style={{ "--dur": reverse ? "55s" : "45s" } as CSSProperties}>
        {[...list, ...list].map((c, i) => (
          <div key={i} className="shrink-0 pr-6" aria-hidden={i >= list.length || undefined}>
            <div className="h-24 w-44 rounded-2xl bg-white flex items-center justify-center p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/clients/${c.file}`} alt={i >= list.length ? "" : c.name} className="max-h-full max-w-full object-contain" loading="lazy" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A — Counter-rotating logo rails. */
export function ProofA() {
  return (
    <section className="py-20 space-y-5">
      <div className={`${wrap} mb-6`}><span className="pv-eyebrow">Trusted by Growing Businesses</span></div>
      <LogoRow />
      <LogoRow reverse />
    </section>
  );
}

/** B — Logo wall, tiles flip up in sequence. */
export function ProofB() {
  return (
    <section className={`py-24 ${wrap}`}>
      <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-center">
        <Reveal>
          <span className="pv-eyebrow mb-5">Trusted by Growing Businesses</span>
          <h2 className="font-black text-4xl md:text-5xl leading-[0.95] mt-4">
            Real operators. <span className="text-white/40">Real results.</span>
          </h2>
        </Reveal>
        <Reveal className="pv-tile-wrap">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {CLIENTS.map((c, i) => (
              <div key={c.file} className="pv-tile aspect-[4/3] rounded-xl bg-white flex items-center justify-center p-4 hover:-translate-y-1 transition-transform" style={{ "--d": `${i * 70}ms` } as CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/clients/${c.file}`} alt={c.name} className="max-h-full max-w-full object-contain" loading="lazy" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═════════════ GROWTH SYSTEM ═════════════ */

function SystemHead({ center = false }: { center?: boolean }) {
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : "max-w-2xl"}>
      <span className="pv-eyebrow mb-5">The product</span>
      <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-5">One system. Three outcomes.</h2>
      <p className="text-white/65 text-lg leading-relaxed">
        {SYSTEM_INTRO}{" "}
        <span className="text-[var(--cyan)] font-semibold">You own the data. You own the assets. We deliver the results.</span>
      </p>
    </div>
  );
}

/** A — Pinned story: the stage holds while three outcomes play through. */
export function SystemA() {
  return (
    <section id="system">
      <div className={`${wrap} pt-28 pb-10`}>
        <Reveal><SystemHead /></Reveal>
      </div>
      <PinnedScene length={3.2} steps={3}>
        <div className={`h-full grid md:grid-cols-[0.8fr_1.2fr] gap-10 items-center ${wrap}`}>
          <div className="flex gap-6">
            <div className="w-px bg-white/10 relative">
              <div className="pv-rail-fill absolute inset-0 bg-gradient-to-b from-[var(--cyan)] to-[var(--violet)]" />
            </div>
            <ol className="space-y-8">
              {OUTCOMES.map((o, i) => (
                <li key={o.label} className="pv-step-tab font-black text-3xl md:text-5xl leading-none" data-i={i}>
                  <span className="block text-xs tracking-[0.2em] font-bold mb-2 opacity-60">0{i + 1}</span>
                  {o.label}
                </li>
              ))}
            </ol>
          </div>
          <div className="relative h-[62vh]">
            {OUTCOMES.map((o, i) => (
              <article key={o.label} className="pv-step-panel rounded-3xl overflow-hidden" data-i={i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.img} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[rgba(5,7,13,0.6)] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                  <h3 className="font-black text-3xl md:text-5xl leading-[1] mb-4">{o.headline}</h3>
                  <p className="text-white/75 text-lg leading-relaxed max-w-[52ch]">{o.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </PinnedScene>
      <div className={`${wrap} pb-16`}>
        <Link href="/solutions" className="pv-btn pv-btn-ghost">How the system works <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
      </div>
    </section>
  );
}

/** B — Horizontal rail: vertical scroll drives the three outcomes sideways. */
export function SystemB() {
  return (
    <section id="system">
      <HorizontalScene
        head={
          <div className={`${wrap} w-full mb-10`}>
            <SystemHead />
          </div>
        }
      >
        {OUTCOMES.map((o, i) => (
          <article key={o.label} className="relative w-[82vw] md:w-[52vw] h-[52vh] rounded-3xl overflow-hidden shrink-0 border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={o.img} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--ink)] via-[rgba(5,7,13,0.7)] to-transparent" />
            <div className="absolute top-6 left-8 font-black text-[7rem] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)]">0{i + 1}</div>
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
              <span className="pv-eyebrow mb-3">{o.label}</span>
              <h3 className="font-black text-2xl md:text-4xl leading-[1.02] mt-3 mb-3">{o.headline}</h3>
              <p className="text-white/75 leading-relaxed max-w-[52ch]">{o.body}</p>
            </div>
          </article>
        ))}
        <div className="w-[60vw] md:w-[30vw] h-[52vh] shrink-0 flex items-center">
          <Link href="/solutions" className="pv-btn pv-btn-primary">How the system works <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
        </div>
      </HorizontalScene>
    </section>
  );
}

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

/* ═════════════ TESTIMONIALS ═════════════ */

/** A — One quote, stage-sized, auto-advancing. */
export function VoicesA() {
  const quotes = verifiedQuotes.filter((q) => q.length <= 300);
  return (
    <section className={`py-28 ${wrap}`}>
      <span className="pv-eyebrow mb-10">From the operators we work with</span>
      <div className="mt-10"><QuoteRotator quotes={quotes} /></div>
    </section>
  );
}

/** B — Masonry wall with staggered entry. */
export function VoicesB() {
  return (
    <section className={`py-28 ${wrap}`}>
      <Reveal className="mb-12">
        <span className="pv-eyebrow mb-5">From the operators we work with</span>
        <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4">Real operators. Real results.</h2>
      </Reveal>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-5">
        {verifiedQuotes.map((q, i) => (
          <Reveal key={i} delay={(i % 3) * 120} className="break-inside-avoid mb-5">
            <figure className="rounded-2xl bg-white/[0.04] border border-white/10 p-7 hover:border-white/25 transition-colors">
              <blockquote className="text-white/85 leading-relaxed">&ldquo;{q}&rdquo;</blockquote>
              <figcaption className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between text-sm text-white/55 font-semibold">
                <Stars /> ASP client
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═════════════ OWNERSHIP (Why ASP) ═════════════ */

/** A — Manifesto: the ownership paragraph lights word by word as you scroll. */
export function WhyA() {
  return (
    <section>
      <PinnedScene length={2.4}>
        <div className={`h-full flex flex-col justify-center ${wrap}`}>
          <span className="pv-eyebrow mb-8">The difference</span>
          <h2 className="font-black text-2xl md:text-3xl text-[var(--cyan)] mb-8">{WHY_HEAD}</h2>
          <WordScrub text={WHY_BODY} className="font-bold text-[clamp(1.6rem,3.4vw,3.2rem)] leading-[1.18] tracking-tight max-w-[30ch] md:max-w-none" />
        </div>
      </PinnedScene>
      <div className={`${wrap} grid md:grid-cols-2 gap-x-16 pb-28`}>
        {PROOFS.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 120} className="border-t border-white/10 py-10">
            <div className="flex gap-6">
              <span className="font-black text-[var(--cyan)] tabular-nums">0{i + 1}</span>
              <div>
                <h3 className="font-black text-2xl mb-3">{p.title}</h3>
                <p className="text-white/65 leading-relaxed">{p.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** B — Split screen: headline holds on the left while the proof cards stack on the right. */
export function WhyB() {
  return (
    <section className={`py-28 ${wrap} grid md:grid-cols-2 gap-12`}>
      <div className="md:sticky md:top-[16vh] self-start">
        <span className="pv-eyebrow mb-5">The difference</span>
        <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-6">{WHY_HEAD}</h2>
        <p className="text-white/65 text-lg leading-relaxed max-w-[56ch]">{WHY_BODY}</p>
      </div>
      <div className="space-y-[10vh] pb-[6vh]">
        {PROOFS.map((p, i) => (
          <div key={p.title} className="pv-stack-card rounded-3xl p-10 bg-[var(--ink-2)] border border-white/10 shadow-[0_-24px_60px_-24px_rgba(0,0,0,0.95)]" style={{ "--i": i } as CSSProperties}>
            <div className="font-black text-6xl text-transparent [-webkit-text-stroke:1.5px_rgba(76,201,240,0.7)] mb-6">0{i + 1}</div>
            <h3 className="font-black text-3xl mb-3">{p.title}</h3>
            <p className="text-white/70 text-lg leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═════════════ FINAL CTA ═════════════ */

function CtaList() {
  return (
    <ul className="space-y-3">
      {DELIVERABLES.map((d) => (
        <li key={d} className="flex gap-3 text-white/80">
          <span className="text-[var(--cyan)]" aria-hidden>&#10003;</span>
          {d}
        </li>
      ))}
    </ul>
  );
}

/** A — Circle wipe: the brand gradient opens out from the centre as the headline settles. */
export function CtaA() {
  return (
    <PinnedScene length={2}>
      <div className="pv-cta-a-bg absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 20%, #0a2a6b, #002366 40%, #1a0b3d 100%)" }} />
      <div className={`relative h-full flex flex-col justify-center ${wrap}`}>
        <span className="pv-eyebrow mb-6">Take the Next Step</span>
        <h2 className="pv-cta-a-title origin-left font-black text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.95] max-w-[16ch]">
          Ready to Take Control of Your Marketing?
        </h2>
        <div className="pv-cta-a-rest grid md:grid-cols-2 gap-10 mt-10">
          <div>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-[52ch]">{CTA_BODY}</p>
            <div className="flex flex-wrap gap-4">
              <a href={`tel:${BUSINESS.phoneLink}`} className="pv-btn pv-btn-primary">Call {BUSINESS.phone}</a>
              <Link href="/contact" className="pv-btn pv-btn-ghost">Get Started Now <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
            </div>
          </div>
          <CtaList />
        </div>
      </div>
    </PinnedScene>
  );
}

/** B — Spotlight card: the border follows the cursor. */
export function CtaB() {
  return (
    <section className={`py-28 ${wrap}`}>
      <Reveal>
        <Spotlight className="rounded-[2rem] bg-[var(--ink-2)] p-10 md:p-16 grid md:grid-cols-[1.2fr_1fr] gap-12">
          <div>
            <span className="pv-eyebrow mb-6">Take the Next Step</span>
            <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-4">Ready to Take Control of Your Marketing?</h2>
            <p className="text-[var(--cyan)] font-bold text-lg mb-4">Ready to Break Your Revenue Barrier?</p>
            <p className="text-white/70 leading-relaxed mb-8 max-w-[52ch]">{CTA_BODY}</p>
            <div className="flex flex-wrap gap-4">
              <a href={`tel:${BUSINESS.phoneLink}`} className="pv-btn pv-btn-primary">Call {BUSINESS.phone}</a>
              <Link href="/contact" className="pv-btn pv-btn-ghost">Get Started Now <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
            </div>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-8 self-center">
            <h3 className="font-bold text-xl mb-6">What You&apos;ll Get:</h3>
            <CtaList />
          </div>
        </Spotlight>
      </Reveal>
    </section>
  );
}
