/*
  Homepage redesign sections (Joel's picks, Dec 11). Copy is verbatim from the
  live homepage components; only layout and motion change. Reviews show the
  reviewer's first name and last initial (Joel, 2026-12-11). The hero and client
  logos stay the live components.
*/
import Link from "next/link";
import type { CSSProperties } from "react";
import industries from "@/data/industries.json";
import testimonials from "@/data/testimonials.json";
import { BUSINESS } from "@/lib/constants";
import { VikingInterview } from "@/components/sections/VikingInterview";
import { ContactForm } from "@/components/sections/ContactForm";
import { CountUp, Reveal, ViewScene } from "./motion";
import { Stars } from "./Stars";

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
    body: "We're an Official Housecall Pro Affiliate Partner, and we build custom Jobber integrations. We set up Housecall Pro's AI tools, starting with CSR AI, or wire your website into Jobber, so every website lead is tracked and attributed to the channel that delivered it.",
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
  { stat: "4–5×", unit: "ROAS", label: "Average return on ad spend across clients on the Growth System." },
  { stat: "+25%", unit: "Attributed Revenue", label: "Average yearly attributed revenue increase across clients." },
  { stat: "3×", unit: "Lead Volume", label: "Average increase in qualified inbound leads within the first 6 months on the Growth System." },
  { stat: "100%", unit: "Yours", label: "You own the data. You own the assets. Every time." },
];
const RESULTS_HEAD = "What the Growth System delivers for our clients.";
const RESULTS_SUB =
  "Averages across our clients.";
const INDUSTRIES_SUB =
  "We build growth systems for home service businesses — the trades that keep neighborhoods running. Whether you're in a category below or something adjacent, if you rely on local leads to grow, we've probably worked with a business like yours.";
const WHY_HEAD = "Premium work, without the traps most agencies set.";
const WHY_BODY =
  "Most home service marketing agencies rent you traffic, rent you tools, and either keep your data when you leave — or charge you a steep fee to hand it over. We work the other way around. You own your website, your ad accounts, your CRM data, your content, your automations. Everything we build goes in your name from day one, at no exit cost.";
const PROOFS = [
  { title: "You own everything.", body: "Domain, hosting, content, data, creative assets, automations. Signed over at onboarding. In writing. No handover fees, ever." },
  { title: "Housecall Pro and Jobber.", body: "Official Housecall Pro Affiliate Partner. We know the HCP AI stack cold and we train your team on it. We also build custom Jobber integrations that send each website lead to the right person." },
  { title: "Real AI, not AI slop.", body: "We're not shipping half-baked AI experiments. Every integration we build is a proven system that's increased revenue and internal efficiency for real home service operators. If it doesn't move a number, we don't ship it." },
  { title: "Operator-led.", body: "Led by a marketing operator who has spent years inside home service companies. Our leadership team owns a home service business, so every play we run is one we've run on our own P&L first." },
];
const CTA_BODY =
  "Schedule your ASP Growth System™ assessment to discover which proven package will systematically break through your revenue ceiling. We'll analyze your current position and recommend the system that fits where your business is now.";

// Only reviews with a real first name and last initial (from recorded calls
// and emails, 2026-11-18). The bare first names added in May 2026 were
// invented and are never shown here.
const reviews = (testimonials as { firstName: string; quote: string; verified: boolean }[])
  .filter((t) => t.verified && /\s[A-Z]\.$/.test(t.firstName) && t.quote.length <= 300)
  .map((t) => ({ name: t.firstName, quote: t.quote }));

const wrap = "max-w-[80rem] mx-auto px-5 sm:px-8";

/* ═════════════ GROWTH SYSTEM: zig-zag rows on black ═════════════ */

export function HomeSystem() {
  return (
    <section id="system" className="bg-[var(--ink)] py-28">
      <div className={wrap}>
        <Reveal className="max-w-3xl mb-16">
          <span className="pv-eyebrow mb-5">The product</span>
          <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-5">One system. Three outcomes.</h2>
          <p className="text-lg leading-relaxed text-white/65">
            {SYSTEM_INTRO}{" "}
            <span className="font-semibold text-[var(--cyan)]">You own the data. You own the assets. We deliver the results.</span>
          </p>
        </Reveal>
        <div className="space-y-20 md:space-y-28">
          {OUTCOMES.map((o, i) => (
            <div key={o.label} className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <Reveal className={i % 2 ? "md:order-2" : ""}>
                <ViewScene className={`pv-wipe ${i % 2 ? "pv-wipe-r" : ""} relative aspect-[5/4] rounded-3xl overflow-hidden ring-1 ring-white/15 pv-lift-img`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={o.img} alt="" className="pv-par-img absolute inset-x-0 -top-[8%] w-full h-[116%] object-cover" loading="lazy" />
                </ViewScene>
              </Reveal>
              <Reveal delay={150}>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--cyan)]">0{i + 1} · {o.label}</span>
                <h3 className="font-black text-3xl md:text-5xl leading-[1] mt-4 mb-5">{o.headline}</h3>
                <p className="text-white/70 text-lg leading-relaxed max-w-[52ch]">{o.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
        <Link href="/solutions" className="pv-btn pv-btn-ghost mt-16">How the system works <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
      </div>
    </section>
  );
}

/* ═════════════ TESTIMONIALS: featured quote + auto-scrolling row ═════════════ */

function QuoteCard({ q, name }: { q: string; name: string }) {
  return (
    <figure className="h-full rounded-2xl p-7 flex flex-col bg-white border border-asp-blue/10 shadow-[0_14px_34px_-14px_rgba(0,35,102,0.28),0_2px_6px_rgba(0,35,102,0.06)]">
      <Stars />
      <blockquote className="mt-4 leading-relaxed flex-1 text-asp-blue/85">&ldquo;{q}&rdquo;</blockquote>
      <figcaption className="mt-5 pt-5 border-t text-sm font-bold border-asp-blue/10 text-asp-blue">{name}</figcaption>
    </figure>
  );
}

export function HomeVoices() {
  // Nikki's quote sits beside her interview video.
  const featured = reviews.find((r) => r.name === "Nikki B.")!;
  const rest = reviews.filter((r) => r !== featured);
  return (
    <section className="pv-light bg-asp-surface-light py-28 overflow-hidden">
      <div className={wrap}>
        <span className="pv-eyebrow mb-10">From the operators we work with</span>
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 items-center mt-8">
          <Reveal>
            <Stars />
            <blockquote className="font-bold text-2xl md:text-[2.1rem] leading-[1.25] tracking-tight text-asp-blue mt-5">&ldquo;{featured.quote}&rdquo;</blockquote>
            <p className="mt-6 font-bold text-asp-blue">{featured.name}</p>
          </Reveal>
          <Reveal delay={150}><VikingInterview showCaption={false} /></Reveal>
        </div>
      </div>
      {/* Right-to-left loop that never stops unless hovered. The list is
          rendered twice and the track moves -50%, so the seam is invisible. */}
      <Reveal delay={200} className="mt-10 pv-fade-edges overflow-hidden">
        <div className="pv-marq flex w-max items-stretch py-10" style={{ "--dur": `${rest.length * 7}s` } as CSSProperties}>
          {[...rest, ...rest].map((q, i) => (
            <div key={i} className="shrink-0 w-[85vw] sm:w-[380px] pr-5" aria-hidden={i >= rest.length || undefined}>
              <QuoteCard q={q.quote} name={q.name} />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ═════════════ INDUSTRIES: expanding panels ═════════════ */

// Pest Control and Carpet Cleaning share the same people in their images, so
// they sit apart here.
const PANEL_ORDER = ["Roofing", "HVAC", "Pest Control", "Plumbing", "Electrical", "Home Inspection", "Pressure Washing", "Carpet Cleaning"];

export function HomeIndustries() {
  const list = PANEL_ORDER.map((n) => industries.find((i) => i.name === n)).filter((i): i is (typeof industries)[number] => !!i);
  return (
    <section className={`py-24 ${wrap}`}>
      <Reveal className="mb-10 max-w-2xl">
        <span className="pv-eyebrow mb-5">Industries</span>
        <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mt-4 mb-5">Who we help</h2>
        <p className="text-white/60 text-lg leading-relaxed">{INDUSTRIES_SUB}</p>
      </Reveal>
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

/* ═════════════ RESULTS: ledger, 2×2 ═════════════ */

export function HomeResults() {
  return (
    <section className={`py-24 ${wrap}`}>
      <Reveal className="max-w-3xl mb-12">
        <span className="pv-eyebrow mb-5">Results</span>
        <h2 className="font-black text-4xl md:text-5xl leading-[0.95] mt-4 mb-5">{RESULTS_HEAD}</h2>
        <p className="text-white/60 text-lg">{RESULTS_SUB}</p>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-x-14">
        {TILES.map((t, i) => (
          <Reveal key={t.unit} delay={(i % 2) * 120}>
            <div className="pv-rule h-px bg-gradient-to-r from-[var(--violet)] via-white/20 to-transparent" />
            <div className="py-8">
              <div className="flex items-baseline gap-5 flex-wrap">
                <div className="pv-outline-num font-black leading-none text-[clamp(3.25rem,6vw,5.5rem)]">
                  <CountUp value={t.stat} />
                </div>
                <div className="text-xs font-bold tracking-[0.22em] uppercase text-[var(--violet)]">{t.unit}</div>
              </div>
              <p className="text-white/65 leading-relaxed max-w-[44ch] mt-4">{t.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Link href="/case-studies" className="pv-btn pv-btn-ghost mt-6">Read the case studies <span className="pv-arrow" aria-hidden>&rarr;</span></Link>
    </section>
  );
}

/* ═════════════ OWNERSHIP: team photo backdrop ═════════════ */

export function HomeWhy() {
  return (
    <ViewScene as="section" className="relative overflow-hidden py-32">
      <div className="pv-par-media absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/backgrounds/team-at-work.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,7,13,0.95)] via-[rgba(0,18,51,0.85)] to-[rgba(5,7,13,0.6)]" />
      {/* Eases out of the Pricing section's dark edge instead of a hard cut. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#05070d] to-transparent" />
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

/* ═════════════ FINAL CTA: headline left, contact form right ═════════════ */

export function HomeCta() {
  return (
    <ViewScene as="section" className="relative overflow-hidden py-28 md:py-32">
      <div className="pv-par-media absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/backgrounds/viking-rooftop-crew.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-[rgba(0,18,51,0.86)]" />
      <div className={`relative grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 items-center ${wrap}`}>
        <Reveal>
          <h2 className="font-black text-4xl md:text-6xl leading-[0.95] mb-6">Ready to Take Control of Your Marketing?</h2>
          <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-[52ch]">{CTA_BODY}</p>
          <a href={`tel:${BUSINESS.phoneLink}`} className="pv-btn pv-btn-primary">Call {BUSINESS.phone}</a>
        </Reveal>
        <Reveal delay={150}>
          <div className="pv-form rounded-3xl bg-white text-asp-blue p-7 md:p-9 ring-1 ring-white/40 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.85),0_30px_60px_-30px_rgba(76,201,240,0.35)] lg:-translate-y-2">
            <ContactForm label="Homepage CTA" idPrefix="cta-" />
          </div>
        </Reveal>
      </div>
    </ViewScene>
  );
}
