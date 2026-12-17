import { FAQSection } from "@/components/sections/FAQSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StrategyCallForm } from "@/components/sections/StrategyCallForm";
import { ExitGuidePop } from "@/components/sections/ExitGuidePop";
import testimonials from "@/data/testimonials.json";

// Trade landing pages (7FA #9, rebuilt 2026-12-17). Joel: "not enough difference
// between them ... There needs to be information specific to that industry."
// Every section except the form and the short "Joel + ownership" block comes from
// the page's own copy file, and each page has its own centerpiece, photos,
// reviews and section order. Noindex, not in the sitemap or nav.

type Item = { title: string; body: string };
type Photo = { src: string; alt: string; position?: string };

export type NicheCopy = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroLead: string;
  heroGradient: string;
  heroSub: string;
  proof: { stat: string; label: string; source: string }[];
  problem: { eyebrow: string; heading: string; paras: string[] };
  feature: { eyebrow: string; heading: string; intro: string } & (
    | { kind: "audiences"; columns: { title: string; points: string[] }[] }
    | { kind: "seasons"; seasons: (Item & { season: string })[] }
    | { kind: "path"; stops: Item[] }
  );
  services: { eyebrow: string; heading: string; cards: Item[] };
  case: {
    eyebrow: string;
    heading: string;
    label: string;
    headline: string;
    challenge: string;
    whatWeDid: string[];
    results: { value: string; label: string }[];
    since?: string;
  };
  steps: { heading: string; items: Item[] };
  fitYes: string[];
  fitNo: string[];
  faqs: { q: string; a: string }[];
  closing: { heading: string; body: string };
};

export type SectionKey = "problem" | "feature" | "services" | "case" | "steps" | "reviews" | "fit" | "faq";

export type NicheConfig = {
  copy: NicheCopy;
  order: SectionKey[];
  hero: Photo;
  problemPhoto: Photo;
  /** Reviewers shown on this page only. Real names (Joel 12/11), never the invented ones. */
  reviewers: string[];
  caseSlug?: string;
};

const WIDE = "max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8";
const PAD = "py-14 md:py-16 lg:py-20";
const CARD = "rounded-[var(--radius-asp-xl)] border border-gray-200 bg-white shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)]";
const H2 = "font-black text-3xl md:text-4xl 2xl:text-5xl leading-tight text-balance";

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <span className={`inline-block font-bold text-xs uppercase tracking-widest mb-4 ${dark ? "text-asp-blue-light" : "text-asp-purple"}`}>
      {children}
    </span>
  );
}

function ApplyCTA({ align = "center" }: { align?: "center" | "left" }) {
  return (
    <div className={`${align === "center" ? "text-center" : "text-left"} mt-10`}>
      <a
        href="#apply"
        className="inline-block bg-asp-purple text-white font-black tracking-tight py-4 px-8 sm:px-12 rounded-[var(--radius-asp-lg)] no-underline text-lg [text-shadow:0_2px_4px_rgba(0,0,0,0.45)] shadow-[0_10px_28px_-6px_rgba(159,76,255,0.7)] hover:bg-[#8A34F0] transition-colors"
      >
        Apply for a strategy call
      </a>
    </div>
  );
}

function Tick({ no = false }: { no?: boolean }) {
  return (
    <svg className={`w-5 h-5 shrink-0 mt-0.5 ${no ? "text-gray-400" : "text-asp-purple"}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={no ? "M6 18L18 6M6 6l12 12" : "M5 13l4 4L19 7"} />
    </svg>
  );
}

function Glow() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(ellipse 55% 60% at 15% 15%, rgba(76, 201, 240, 0.22), transparent 62%), radial-gradient(ellipse 55% 55% at 88% 85%, rgba(159, 76, 255, 0.22), transparent 62%)",
      }}
    />
  );
}

function Problem({ c, photo }: { c: NicheCopy["problem"]; photo: Photo }) {
  return (
    <section className={`${PAD} bg-white`}>
      <div className={`${WIDE} grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
        <ScrollReveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={`${H2} text-asp-blue mb-6`}>{c.heading}</h2>
          {c.paras.map((p) => (
            <p key={p} className="text-gray-700 text-lg leading-relaxed mb-5">{p}</p>
          ))}
        </ScrollReveal>
        <ScrollReveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="block w-full aspect-[4/3] object-cover rounded-[var(--radius-asp-xl)] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)]"
            style={{ objectPosition: photo.position }}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

function Feature({ f }: { f: NicheCopy["feature"] }) {
  return (
    <section className={`relative ${PAD} bg-asp-surface-navy text-white overflow-hidden`}>
      <Glow />
      <div className={`relative z-10 ${WIDE}`}>
        <ScrollReveal>
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <Eyebrow dark>{f.eyebrow}</Eyebrow>
            <h2 className={`${H2} mb-5`}>{f.heading}</h2>
            <p className="text-white/75 text-lg leading-relaxed">{f.intro}</p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          {f.kind === "audiences" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {f.columns.map((col) => (
                <div key={col.title} className="rounded-[var(--radius-asp-xl)] border border-white/15 bg-white/[0.06] p-8">
                  <h3 className="font-black text-2xl mb-5">{col.title}</h3>
                  <ul className="list-none p-0 m-0 divide-y divide-white/10">
                    {col.points.map((p) => (
                      <li key={p} className="py-4 text-white/80 leading-relaxed">{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {f.kind === "seasons" && (
            <ol className="list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-[var(--radius-asp-xl)] overflow-hidden bg-white/15 border border-white/15">
              {f.seasons.map((s, i) => (
                <li key={s.season} className="bg-asp-surface-navy p-7">
                  <div className="h-1.5 rounded-full mb-5" style={{ background: ["#E08A3C", "#7FB7E6", "#6CC070", "#F2C94C"][i] }} aria-hidden />
                  <p className="font-bold text-asp-blue-light mb-1">{s.season}</p>
                  <h3 className="font-black text-xl mb-3">{s.title}</h3>
                  <p className="text-white/75 leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          )}
          {f.kind === "path" && (
            <ol className="list-none p-0 m-0 grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
              {f.stops.map((s, i) => (
                <li key={s.title} className="relative pl-14 lg:pl-0 lg:pt-14">
                  {i < f.stops.length - 1 && (
                    <span aria-hidden className="absolute bg-asp-purple/60 left-[17px] top-9 bottom-[-2rem] w-0.5 lg:left-9 lg:top-[17px] lg:bottom-auto lg:right-[-1.5rem] lg:w-auto lg:h-0.5" />
                  )}
                  <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-asp-blue-light to-asp-purple font-black text-sm">
                    {i + 1}
                  </span>
                  <h3 className="font-black text-xl mb-2">{s.title}</h3>
                  <p className="text-white/75 leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          )}
        </ScrollReveal>
        <ApplyCTA />
      </div>
    </section>
  );
}

function Services({ s }: { s: NicheCopy["services"] }) {
  return (
    <section className={`${PAD} bg-asp-surface-light`}>
      <div className={WIDE}>
        <ScrollReveal>
          <div className="mb-10 max-w-3xl">
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <h2 className={`${H2} text-asp-blue`}>{s.heading}</h2>
          </div>
        </ScrollReveal>
        <ScrollReveal animation="stagger">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {s.cards.map((c) => (
              <article key={c.title} className={`${CARD} p-7`}>
                <h3 className="font-black text-xl text-asp-blue mb-2">{c.title}</h3>
                <p className="text-gray-700 leading-relaxed">{c.body}</p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Case({ c, slug }: { c: NicheCopy["case"]; slug?: string }) {
  return (
    <section className={`${PAD} bg-white`}>
      <div className={WIDE}>
        <ScrollReveal>
          <div className="text-center mb-10 max-w-4xl mx-auto">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className={`${H2} text-asp-blue`}>{c.heading}</h2>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <article className={`${CARD} p-7 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10`}>
            <div>
              <p className="text-asp-purple font-bold text-sm mb-3">{c.label}</p>
              <h3 className="font-black text-2xl md:text-3xl text-asp-blue leading-tight mb-4">{c.headline}</h3>
              <p className="text-gray-700 leading-relaxed mb-6">{c.challenge}</p>
              <p className="font-bold text-asp-blue mb-3">What we did</p>
              <ul className="list-none p-0 m-0 space-y-3">
                {c.whatWeDid.map((w) => (
                  <li key={w} className="flex gap-3 text-gray-700 leading-relaxed"><Tick />{w}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                {c.results.map((r) => (
                  <div key={r.label} className="rounded-[var(--radius-asp-lg)] bg-asp-surface-light p-4 sm:p-5 last:odd:col-span-2">
                    <p className="font-black text-xl sm:text-2xl md:text-3xl bg-clip-text text-transparent bg-gradient-to-r from-asp-blue to-asp-purple mb-1">{r.value}</p>
                    <p className="text-gray-700 text-sm leading-snug">{r.label}</p>
                  </div>
                ))}
              </div>
              {c.since && <p className="rounded-[var(--radius-asp-lg)] bg-asp-surface-navy text-white font-bold px-5 py-4">{c.since}</p>}
              {slug && (
                <a href={`/case-studies#${slug}`} className="font-bold text-asp-blue underline underline-offset-4 hover:text-asp-purple transition-colors">
                  Read the full case study
                </a>
              )}
            </div>
          </article>
        </ScrollReveal>
        <ApplyCTA />
      </div>
    </section>
  );
}

function Steps({ s }: { s: NicheCopy["steps"] }) {
  return (
    <section className={`${PAD} bg-asp-surface-light`}>
      <div className={WIDE}>
        <ScrollReveal>
          <h2 className={`${H2} text-asp-blue mb-10 max-w-3xl`}>{s.heading}</h2>
          <ol className="list-none p-0 m-0 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {s.items.map((it, i) => (
              <li key={it.title} className="border-t-2 border-asp-purple pt-5">
                <h3 className="font-black text-xl text-asp-blue mb-2">{i + 1}. {it.title}</h3>
                <p className="text-gray-700 leading-relaxed">{it.body}</p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Reviews({ names }: { names: string[] }) {
  const list = names.map((n) => testimonials.find((t) => t.firstName === n)).filter((t) => t !== undefined);
  return (
    <section className={`${PAD} bg-white`}>
      <div className={WIDE}>
        <h2 className={`${H2} text-asp-blue mb-10 text-center`}>What our clients say</h2>
        <div className={`grid grid-cols-1 gap-6 ${list.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {list.map((t) => (
            <blockquote key={t.firstName} className={`${CARD} m-0 p-7 flex flex-col`}>
              <p className="text-gray-700 text-lg leading-relaxed mb-5">{t.quote}</p>
              <footer className="mt-auto font-bold text-asp-blue">{t.firstName}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fit({ yes, no }: { yes: string[]; no: string[] }) {
  return (
    <section className={`${PAD} bg-asp-surface-light`}>
      <div className={`${WIDE} grid grid-cols-1 md:grid-cols-2 gap-6`}>
        {[
          { title: "Who this is for", items: yes, no: false },
          { title: "Who this is not for", items: no, no: true },
        ].map((g) => (
          <div key={g.title} className={`${CARD} p-7 md:p-8`}>
            <h2 className="font-black text-2xl text-asp-blue mb-5">{g.title}</h2>
            <ul className="list-none p-0 m-0 space-y-4">
              {g.items.map((t) => (
                <li key={t} className="flex gap-3 text-gray-700 leading-relaxed"><Tick no={g.no} />{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NicheLanding({ copy, order, hero, problemPhoto, reviewers, caseSlug }: NicheConfig) {
  const sections: Record<SectionKey, React.ReactNode> = {
    problem: <Problem key="problem" c={copy.problem} photo={problemPhoto} />,
    feature: <Feature key="feature" f={copy.feature} />,
    services: <Services key="services" s={copy.services} />,
    case: <Case key="case" c={copy.case} slug={caseSlug} />,
    steps: <Steps key="steps" s={copy.steps} />,
    reviews: <Reviews key="reviews" names={reviewers} />,
    fit: <Fit key="fit" yes={copy.fitYes} no={copy.fitNo} />,
    faq: <FAQSection key="faq" items={copy.faqs} eyebrow="Before you apply" heading="Common questions." compact />,
  };

  return (
    <main id="primary" className="site-main">
      <section className="relative bg-asp-black text-white overflow-hidden">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-cover opacity-70" style={{ backgroundImage: `url(${hero.src})`, backgroundPosition: hero.position ?? "center" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-asp-black/40 via-asp-black/85 to-asp-black lg:bg-gradient-to-r lg:from-asp-black lg:via-asp-black/80 lg:to-asp-black/30" />
        </div>
        {/* Phones: headline, then form, then the rest (same order as /strategy-call). */}
        <div className={`relative z-10 ${WIDE} pt-20 pb-14 lg:pt-32 lg:pb-20`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-x-14 gap-y-5 lg:gap-y-0 items-start">
            <div className="lg:pt-6 lg:col-start-1 lg:row-start-1">
              <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-blue-light mb-3 lg:mb-4">{copy.heroEyebrow}</span>
              <h1 className="font-black text-3xl md:text-5xl 2xl:text-6xl leading-[1.08] lg:mb-5 text-balance">
                {copy.heroLead} <span className="hero-text-gradient">{copy.heroGradient}</span>
              </h1>
            </div>
            <div id="apply" className="scroll-mt-24 lg:col-start-2 lg:row-start-1 lg:row-span-2">
              <StrategyCallForm title="Apply for a strategy call" successHref="/strategy-call/booked" />
            </div>
            <p className="mt-5 lg:mt-0 lg:col-start-1 lg:row-start-2 text-white/80 text-lg leading-relaxed">{copy.heroSub}</p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-white border-b border-gray-200">
        <dl className={`${WIDE} m-0 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8`}>
          {copy.proof.map((p) => (
            <div key={p.label} className="flex flex-col">
              <dt className="order-2 text-asp-blue font-bold text-sm mt-1">{p.label}</dt>
              <dd className="order-1 m-0 font-black text-3xl lg:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-asp-blue to-asp-purple">{p.stat}</dd>
              <dd className="order-3 m-0 mt-1 text-gray-600 text-xs leading-relaxed">{p.source}</dd>
            </div>
          ))}
        </dl>
      </section>

      {order.map((k) => sections[k])}

      {/* The one block every trade page shares. */}
      <section className={`relative ${PAD} bg-asp-surface-navy text-white overflow-hidden`}>
        <Glow />
        <div className={`relative z-10 ${WIDE} grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center`}>
          <div className="lg:col-span-2 relative mx-auto w-full max-w-sm rounded-[var(--radius-asp-xl)] overflow-hidden bg-gradient-to-br from-asp-blue-light/40 via-asp-blue/50 to-asp-purple/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/team/joel-cutout.webp" alt="Joel Keith, partner at ASP" width={900} height={1344} loading="lazy" className="relative block w-full h-auto" />
          </div>
          <div className="lg:col-span-3">
            <h2 className={`${H2} mb-5`}>{copy.closing.heading}</h2>
            <p className="text-white/80 text-lg leading-relaxed mb-5">{copy.closing.body}</p>
            <p className="text-white/70 leading-relaxed">
              I&apos;m Joel Keith, a partner at ASP, and I run every sales call myself. We&apos;ll go over price on the call. You own the
              website, the ad accounts and the data, all in your name.
            </p>
            <ApplyCTA align="left" />
          </div>
        </div>
      </section>

      <ExitGuidePop />
    </main>
  );
}
