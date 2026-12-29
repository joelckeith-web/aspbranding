import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";

// Showcase page for the Dec 15, 2026 newsletter ("What every recorded sales
// call can teach your team"). NOT in the sitemap, nav or llms.txt; noindex.
// Traffic arrives from the newsletter link only.
//
// A real ASP customer call review with the client removed: no company name,
// towns, phone lines, tool names or caller details, and totals rounded.
// Built in the site's own section style (case-studies page). The PDF in
// /public/downloads carries the same findings in report form; its source is
// C:/Users/Joel/code/asp-call-review-public/src2.html.

export const metadata: Metadata = {
  title: "What Customers Say When They Call — A Year of Recorded Calls",
  description:
    "Twelve months of recorded inbound calls at multiple home inspection companies: missed calls, why people call, what they ask, what holds them back and how sales calls end.",
  robots: { index: false, follow: false },
};

const PDF = "/downloads/asp-customer-call-review.pdf";
const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

const MISSED_BY_MONTH = [30, 31, 39, 29, 28, 32, 30, 33, 26, 15, 14, 17];
const VOLUME = [1100, 1350, 1550, 1850, 1900, 1950, 2000, 1800, 1900, 1650, 1250, 1050];

const BY_DAY: [string, number, number][] = [
  ["Mon", 2761, 1217], ["Tue", 2497, 872], ["Wed", 2395, 1007], ["Thu", 2172, 815],
  ["Fri", 2177, 822], ["Sat", 1140, 373], ["Sun", 891, 239],
];
const BY_HOUR: [string, number, number][] = [
  ["7 AM", 149, 84], ["8 AM", 998, 504], ["9 AM", 1425, 648], ["10 AM", 1597, 635], ["11 AM", 1515, 546],
  ["12 PM", 1479, 506], ["1 PM", 1388, 439], ["2 PM", 1358, 414], ["3 PM", 1188, 541], ["4 PM", 1124, 433],
  ["5 PM", 777, 305], ["6 PM", 535, 160], ["7 PM", 387, 75], ["8 PM", 58, 23],
];

type Row = [string, ...number[]];
const WHY: Row[] = [
  ["Book a new inspection", 35, 38, 40, 41, 42, 43, 42, 40, 40, 38, 40, 39, 40],
  ["Price or availability question", 17, 14, 14, 15, 13, 14, 14, 16, 18, 20, 17, 19, 16],
  ["Reschedule, cancel or change", 13, 13, 13, 16, 14, 14, 15, 16, 13, 13, 13, 11, 14],
  ["Payment, invoice or agreement", 16, 15, 12, 9, 10, 10, 9, 9, 9, 9, 10, 11, 11],
  ["Report or results", 3, 6, 6, 5, 8, 7, 6, 5, 6, 7, 6, 5, 6],
  ["Access and arrival", 5, 5, 5, 5, 4, 5, 5, 6, 4, 6, 4, 5, 5],
  ["Complaint", 1, 2, 1, 1, 1, 2, 1, 2, 2, 1, 1, 2, 1],
  ["Other", 9, 8, 8, 8, 8, 5, 6, 6, 8, 6, 8, 7, 7],
];
const SERVICES: Row[] = [
  ["Home inspection", 38.1, 35.8, 32.6, 40.5, 40.4, 41.2, 37.2, 38.1, 40.4, 37.2, 40.1, 40.3, 38.7],
  ["Sewer scope", 20.8, 21.0, 25.7, 22.6, 26.0, 27.1, 25.7, 25.5, 25.4, 22.8, 26.9, 25.1, 24.7],
  ["New construction", 5.2, 2.8, 3.5, 2.8, 2.7, 3.4, 3.1, 2.7, 2.2, 3.9, 3.5, 3.6, 3.2],
  ["Pre-listing", 2.3, 4.0, 2.2, 4.7, 4.6, 4.4, 4.3, 2.9, 3.7, 3.1, 2.1, 2.1, 3.5],
  ["Condo", 2.5, 2.3, 3.2, 4.0, 3.6, 2.6, 3.2, 3.5, 3.4, 2.4, 1.9, 2.4, 3.0],
  ["Mold", 2.2, 2.8, 2.7, 1.0, 2.1, 2.1, 2.9, 1.2, 2.7, 2.2, 1.9, 3.0, 2.2],
  ["Well and water", 1.0, 0.4, 0.8, 0.3, 0.1, 0.5, 0.5, 1.2, 3.7, 2.7, 2.9, 1.9, 1.3],
  ["Re-inspection", 2.9, 1.9, 1.2, 2.0, 2.6, 2.0, 1.1, 1.2, 2.2, 2.3, 1.9, 1.7, 1.9],
  ["Commercial", 1.6, 1.9, 1.1, 2.0, 0.7, 1.2, 1.2, 1.3, 1.4, 2.0, 2.2, 0.9, 1.4],
  ["Thermal imaging", 0.6, 1.2, 1.2, 0.6, 1.3, 0.8, 1.3, 0.5, 0.7, 1.0, 0.9, 0.7, 0.9],
  ["Air quality", 0.6, 1.3, 0.8, 0.5, 1.0, 0.5, 0.6, 0.5, 1.0, 0.9, 0.2, 0.9, 0.7],
];
const QUESTIONS: [string, number, string][] = [
  ["Price", 17, "What it costs for their home, and whether there is a discount. “Is there a cash discount?” “What does a condo inspection cost?”"],
  ["How soon", 14, "Whether the company can come today, tomorrow or on a specific day. “Can you inspect tomorrow?” “Is there availability Friday?”"],
  ["How to pay", 12, "Payment methods and where to pay. “Can I pay by Venmo?” “Are checks accepted?”"],
  ["The report", 9, "When it arrives and what can be done with it. “Is a same-day report available?” “Can the report be updated after repairs?”"],
  ["Add-on tests", 7, "Which extra tests are offered. “Is thermal imaging available?” “Do you do pest inspections?”"],
  ["What is included", 5, "What the inspection covers. “Can you evaluate the roof and attic?”"],
  ["A specific inspector", 5, "Callers asking for an inspector by name, or for the same one as last time."],
  ["Sewer scope", 5, "Adding or removing a sewer scope on a booking. “What if there is no cleanout?”"],
  ["Service area", 3, "Whether the company serves their town."],
  ["How long it takes", 2, "How long the inspection runs, and how long lab results take."],
];
const QUESTIONS_BY_MONTH: Row[] = [
  ["Price", 20, 19, 16, 18, 13, 18, 16, 17, 17, 16, 15, 15, 17],
  ["How soon", 8, 12, 14, 17, 14, 19, 13, 14, 14, 15, 12, 12, 14],
  ["How to pay", 18, 18, 15, 11, 14, 11, 13, 12, 8, 11, 11, 13, 12],
  ["The report", 9, 10, 10, 8, 10, 8, 10, 8, 9, 8, 9, 9, 9],
  ["Add-on tests", 6, 5, 6, 4, 7, 4, 7, 6, 9, 10, 8, 9, 7],
  ["What is included", 6, 7, 6, 5, 4, 6, 5, 5, 3, 5, 5, 6, 5],
  ["A specific inspector", 7, 4, 4, 5, 5, 6, 4, 6, 5, 5, 6, 4, 5],
  ["Sewer scope", 4, 4, 8, 6, 7, 5, 6, 6, 5, 4, 4, 5, 5],
  ["Service area", 2, 1, 2, 2, 2, 2, 3, 2, 5, 4, 3, 3, 3],
];
const HESITATIONS: [string, number][] = [
  ["Has to check with someone first (seller, agent, spouse, client)", 26],
  ["Timing: no slot soon enough, or a schedule conflict", 22],
  ["Price: too high, comparing, cheaper quote elsewhere", 13],
  ["Deal not final: offer not accepted or not under contract", 9],
  ["Unsure about add-ons, mostly the sewer scope", 8],
  ["Unhappy with a report or past service", 3],
  ["Service not offered or outside the area", 2],
  ["Access or property not ready", 1],
  ["Other", 14],
];
const HESITATIONS_BY_MONTH: Row[] = [
  ["Has to check with someone", 24, 17, 29, 25, 23, 28, 29, 25, 31, 26, 30, 25, 26],
  ["Timing", 16, 18, 30, 28, 28, 25, 23, 18, 19, 17, 14, 21, 22],
  ["Price", 16, 11, 11, 13, 13, 13, 15, 16, 14, 11, 13, 17, 13],
  ["Deal not final", 16, 9, 7, 7, 8, 7, 9, 10, 7, 11, 13, 8, 9],
  ["Unsure about add-ons", 8, 8, 5, 9, 10, 8, 10, 11, 8, 10, 6, 5, 8],
];
const SALES_BY_MONTH: Row[] = [
  ["Booked on the call", 53, 55, 50, 49, 54, 52, 53, 54, 53, 50, 51, 52, 52],
  ["Callback pending", 19, 23, 28, 24, 20, 27, 22, 26, 18, 27, 22, 22, 23],
  ["Price given, no booking", 22, 16, 17, 21, 21, 16, 19, 13, 24, 16, 20, 17, 19],
  ["Said no or went elsewhere", 4, 4, 3, 3, 1, 3, 2, 4, 3, 4, 4, 3, 3],
];
const SOURCES: [string, string][] = [
  ["Google or an online search, no mention of an ad", "43%"],
  ["Their agent or realtor", "17%"],
  ["Friend, family or other referral", "12%"],
  ["Used the company before", "8%"],
  ["Yelp", "2%"],
  ["Reviews", "1%"],
  ["Facebook or Instagram, no mention of an ad", "under 1%"],
  ["No clear answer", "18%"],
];
const WHO: Row[] = [
  ["Real estate agent", 7, 11, 18, 17, 19, 22, 19, 25, 24, 21, 26, 24, 20],
  ["Past or current client", 32, 35, 29, 28, 28, 25, 29, 24, 24, 21, 20, 21, 26],
  ["Buyer", 5, 4, 6, 8, 8, 8, 9, 11, 11, 10, 8, 8, 8],
  ["Homeowner", 4, 4, 4, 3, 3, 4, 4, 5, 4, 4, 4, 4, 4],
  ["Seller", 1, 2, 1, 2, 3, 3, 3, 2, 2, 2, 1, 1, 2],
  ["Not stated", 45, 40, 36, 35, 32, 34, 32, 27, 29, 38, 35, 35, 34],
];
const SEASONS: [string, string][] = [
  ["Dec to Feb", "The quietest months. Payment and invoice calls take their largest share of the year (15% to 16% in December and January, against 9% in summer). Price is the top question."],
  ["Mar to May", "Volume jumps in March and stays up. “How soon can you come” becomes a leading question, and timing is the main reason a call ends without a booking."],
  ["Jun to Aug", "The peak. Booking calls are at their highest share. Well and water calls start climbing in August, along with questions about add-on tests and service area."],
  ["Sep to Nov", "Volume falls from October. Price-and-availability calls take a larger share than in spring, and missed calls drop to about 15%."],
];
const TAKEAWAYS = [
  "Missed calls are the first thing to look at. More than one inbound call in four went unanswered over the year, and the rate only came down in September.",
  "Price is asked in every month and is where most unbooked sales calls end. Pages and ads that state the price for a caller's home size answer it before the call.",
  "In spring the question shifts to speed. Ads and pages from March through May should lead with how soon you can be there.",
  "Payment questions are a steady share of calls and peak in winter. A short “how to pay” answer on the site and in booking emails would remove many of them.",
  "Sewer scope is named in about a quarter of calls all year. It is the add-on to explain best.",
  "Well and water interest rose from August on. That page and its FAQs are worth finishing before next summer.",
  "The on-call booking rate holds near 50% to 55% in every month, busy or slow.",
  "Only about 7% of new booking and price callers are asked how they found the company. Asking every one, and recording it where bookings are kept, is the way to see where leads come from.",
];

const fmt = (v: number, dec: number) => `${v.toFixed(dec)}%`;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-purple mb-3">{children}</span>;
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="text-center mb-10 max-w-3xl mx-auto">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-black text-3xl md:text-4xl text-asp-blue mb-3">{title}</h2>
      {sub && <p className="text-asp-blue/70 text-lg">{sub}</p>}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[var(--radius-asp-lg)] bg-white border border-asp-blue/10 shadow-asp-md p-5">
      <div className="font-black text-2xl lg:text-3xl text-asp-blue leading-tight mb-1">{value}</div>
      <div className="text-sm font-semibold text-asp-blue/60 leading-snug">{label}</div>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-[var(--radius-asp-2xl)] shadow-asp-lg border border-asp-blue/10 p-6 lg:p-8 ${className}`}>
      {children}
    </div>
  );
}

function CardLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold uppercase tracking-widest text-asp-purple mb-4">{children}</p>;
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-xs text-asp-blue/50 leading-relaxed">{children}</p>;
}

function Columns({ values, labels, max, format }: { values: number[]; labels: string[]; max: number; format: (v: number) => string }) {
  return (
    <div className="grid grid-cols-12 gap-1.5 sm:gap-3 items-end h-56">
      {values.map((v, i) => (
        <div key={labels[i]} className="flex flex-col justify-end items-center h-full gap-1">
          <span className="text-[10px] sm:text-xs font-bold text-asp-blue whitespace-nowrap">{format(v)}</span>
          <span className="block w-full rounded-t bg-gradient-to-t from-asp-blue to-asp-purple" style={{ height: `${(v / max) * 80}%` }} />
          <span className="text-[10px] sm:text-xs text-asp-blue/60">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function AnsweredMissed({ rows }: { rows: [string, number, number][] }) {
  const max = Math.max(...rows.map(([, a, m]) => a + m));
  return (
    <div>
      <div className="flex gap-5 text-xs text-asp-blue/60 mb-4">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-asp-blue" />Answered</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-asp-purple" />Missed</span>
        <span className="ml-auto">Share missed</span>
      </div>
      <div className="space-y-2">
        {rows.map(([l, a, m]) => (
          <div key={l} className="grid grid-cols-[3.75rem_1fr_3rem] gap-3 items-center text-sm">
            <span className="text-asp-blue/80">{l}</span>
            <span className="flex h-3 rounded-full overflow-hidden bg-asp-surface-light">
              <span className="block h-full bg-asp-blue" style={{ width: `${(a / max) * 100}%` }} />
              <span className="block h-full bg-asp-purple" style={{ width: `${(m / max) * 100}%` }} />
            </span>
            <span className="text-right font-bold text-asp-purple">{Math.round((100 * m) / (a + m))}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HeatTable({ rows, dec = 0 }: { rows: Row[]; dec?: number }) {
  return (
    <div className="rounded-[var(--radius-asp-2xl)] border border-asp-blue/10 shadow-asp-md overflow-hidden bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-sm tabular-nums">
          <thead>
            <tr className="bg-asp-blue text-white text-xs font-bold uppercase tracking-widest">
              <th className="text-left p-3 sm:p-4 min-w-[11rem]"></th>
              {MONTHS.map((m) => <th key={m} className="p-3 text-right">{m}</th>)}
              <th className="p-3 sm:pr-4 text-right">Year</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, ...vals]) => {
              const year = vals[vals.length - 1];
              const months = vals.slice(0, -1);
              const lo = Math.min(...months);
              const hi = Math.max(...months);
              return (
                <tr key={label} className="border-t border-asp-blue/10">
                  <td className="p-3 sm:pl-4 font-bold text-asp-blue">{label}</td>
                  {months.map((v, i) => {
                    const a = hi > lo ? (v - lo) / (hi - lo) : 0;
                    return (
                      <td key={i} className="p-3 text-right text-asp-blue/80 whitespace-nowrap" style={{ background: `rgba(159, 76, 255, ${(0.03 + a * 0.28).toFixed(2)})` }}>
                        {fmt(v, dec)}
                      </td>
                    );
                  })}
                  <td className="p-3 sm:pr-4 text-right font-bold text-asp-blue whitespace-nowrap">{fmt(year, dec)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function HBars({ rows, max }: { rows: [string, number][]; max: number }) {
  return (
    <div className="space-y-3">
      {rows.map(([l, v]) => (
        <div key={l} className="grid grid-cols-1 sm:grid-cols-[minmax(0,20rem)_1fr_3rem] gap-1 sm:gap-4 items-center text-sm">
          <span className="text-asp-blue/80">{l}</span>
          <span className="flex items-center gap-3">
            <span className="flex-1 h-3 rounded-full bg-asp-surface-light overflow-hidden">
              <span className="block h-full rounded-full bg-gradient-to-r from-asp-blue to-asp-purple" style={{ width: `${(v / max) * 100}%` }} />
            </span>
            <span className="sm:hidden w-10 text-right font-bold text-asp-blue">{v}%</span>
          </span>
          <span className="hidden sm:block text-right font-bold text-asp-blue">{v}%</span>
        </div>
      ))}
    </div>
  );
}

const wrap = "max-w-[var(--spacing-wide)] mx-auto px-4 sm:px-6 lg:px-8";
const section = "py-16 md:py-20 lg:py-24";

export default function CallReviewPage() {
  return (
    <main id="primary" className="site-main">
      <Hero
        eyebrow="Customer call review"
        heading="<span class='whitespace-nowrap'>What customers say</span><br><span class='hero-text-gradient whitespace-nowrap'>when they call.</span>"
        headingClassName="font-black text-[1.75rem] sm:text-5xl lg:text-6xl 2xl:text-[4.25rem] leading-none mb-6"
        subheading="Twelve months of recorded inbound calls at multiple home inspection companies: when calls get missed, why people call, what they ask and what stops them booking. The companies and every caller's details are left out, and totals are rounded."
        ctaText="Download the PDF"
        ctaUrl={PDF}
        cta2Text="Talk to ASP about your calls"
        cta2Url="/contact"
        bgType="image"
        imageUrl="/images/industries/home-inspection.jpg"
        imagePosition="center center"
        size="compact"
      />

      {/* Missed calls */}
      <section className={`${section} bg-white`}>
        <div className={wrap}>
          <SectionHead
            eyebrow="Missed calls"
            title="More than one call in four went unanswered."
            sub="Inbound calls to the companies' main office and paid ad lines over twelve months."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <Stat value="19,400" label="Inbound calls in twelve months" />
            <Stat value="5,300" label="Missed (28% of inbound)" />
            <Stat value="89%" label="Of missed callers were on the phone with the company within 24 hours" />
            <Stat value="About 600" label="Missed calls with no conversation in the next 24 hours" />
          </div>
          <Card>
            <CardLabel>Share of inbound calls missed, by month</CardLabel>
            <Columns values={MISSED_BY_MONTH} labels={MONTHS} max={40} format={(v) => `${v}%`} />
            <Note>
              The missed rate ran between 26% and 39% from December through August, then fell to about 15% from September on. Missed means an inbound call nobody answered. A call counts as recovered when the same number had a conversation of 20 seconds or more with the company, in either direction, within 24 hours.
            </Note>
          </Card>
        </div>
      </section>

      {/* When calls get missed */}
      <section className={`${section} bg-asp-surface-light`}>
        <div className={wrap}>
          <SectionHead eyebrow="When calls get missed" title="Mondays and the first hours of the day are the worst." />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Card><CardLabel>By day of week</CardLabel><AnsweredMissed rows={BY_DAY} /></Card>
            <Card><CardLabel>By hour of the day</CardLabel><AnsweredMissed rows={BY_HOUR} /></Card>
          </div>
        </div>
      </section>

      {/* Volume */}
      <section className={`${section} bg-white`}>
        <div className={wrap}>
          <SectionHead
            eyebrow="Call volume"
            title="Calls follow the season, not the week."
            sub="Inbound calls per month on all three lines, rounded to the nearest 50."
          />
          <Card>
            <Columns values={VOLUME} labels={MONTHS} max={2000} format={(v) => v.toLocaleString("en-US")} />
            <Note>
              Calls build from January, hold at their peak from March through August, and fall from October into December. Every month from December through September was above the same month a year earlier; October and November were below. This report measures calls, not the housing market; ASP&apos;s read is that the fall drop follows the wider slowdown in home sales.
            </Note>
          </Card>
        </div>
      </section>

      {/* Why people call */}
      <section className={`${section} bg-asp-surface-light`}>
        <div className={wrap}>
          <SectionHead
            eyebrow="Why people call"
            title="Four in ten calls are someone trying to book."
            sub="Based on about 12,800 answered calls that have a written call summary. Each figure is the share of that month's answered calls; darker cells are that row's higher months."
          />
          <HeatTable rows={WHY} />
          <div className="mt-14">
            <SectionHead eyebrow="Services" title="Sewer scope comes up in a quarter of calls." sub="Share of each month's answered calls that name the service." />
            <HeatTable rows={SERVICES} dec={1} />
          </div>
        </div>
      </section>

      {/* What callers ask */}
      <section className={`${section} bg-white`}>
        <div className={wrap}>
          <SectionHead
            eyebrow="What callers ask"
            title="The same ten questions come up all year."
            sub="About 8,300 specific questions were logged over the twelve months. These are the ones that repeat, as a share of all logged questions."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {QUESTIONS.map(([h, v, p]) => (
              <div key={h} className="rounded-[var(--radius-asp-lg)] bg-asp-surface-light border border-asp-blue/10 p-5">
                <div className="flex items-baseline justify-between gap-3 mb-1.5">
                  <span className="text-xs font-bold uppercase tracking-widest text-asp-purple">{h}</span>
                  <span className="font-black text-xl text-asp-blue">{v}%</span>
                </div>
                <p className="text-asp-blue/70 text-sm leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
          <CardLabel>Questions by month</CardLabel>
          <HeatTable rows={QUESTIONS_BY_MONTH} />
        </div>
      </section>

      {/* Hesitations */}
      <section className={`${section} bg-asp-surface-light`}>
        <div className={wrap}>
          <SectionHead
            eyebrow="What holds callers back"
            title="Most hesitations are about someone else's say-so or the calendar."
            sub="About 3,800 hesitations were logged over the twelve months. Share of all logged hesitations."
          />
          <Card className="mb-10"><HBars rows={HESITATIONS} max={26} /></Card>
          <CardLabel>Hesitations by month</CardLabel>
          <HeatTable rows={HESITATIONS_BY_MONTH} />
        </div>
      </section>

      {/* Sales calls */}
      <section className={`${section} bg-white`}>
        <div className={wrap}>
          <SectionHead
            eyebrow="How sales calls end"
            title="Half of sales calls book on the spot, every month."
            sub="About 7,100 calls over the twelve months were about booking or getting a price."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <Stat value="52%" label="Booked on the call" />
            <Stat value="23%" label="Ended with a callback pending" />
            <Stat value="19%" label="Got a price and did not book" />
            <Stat value="3%" label="Said no or went elsewhere" />
          </div>
          <CardLabel>Sales calls by month</CardLabel>
          <HeatTable rows={SALES_BY_MONTH} />
          <Note>Callbacks that booked later are not counted, so the real booking rate is higher than the on-call figure.</Note>
        </div>
      </section>

      {/* How callers found the company */}
      <section className={`${section} bg-asp-surface-light`}>
        <div className={wrap}>
          <SectionHead
            eyebrow="How callers found the company"
            title="Almost nobody is asked."
            sub="Checked against the transcript of every answered call, about 12,800 in all."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <Stat value="7,100" label="Calls about booking or getting a price" />
            <Stat value="25%" label="Of those came from agents booking for a client" />
            <Stat value="5,300" label="Came from buyers, sellers, owners and callers who did not say" />
            <Stat value="7%" label="Of those were asked how they heard about the company" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Card>
              <CardLabel>What callers said when asked</CardLabel>
              <ul className="divide-y divide-asp-blue/10">
                {SOURCES.map(([l, v]) => (
                  <li key={l} className="flex justify-between gap-4 py-2.5 text-sm">
                    <span className="text-asp-blue/80">{l}</span>
                    <span className="font-bold text-asp-blue whitespace-nowrap">{v}</span>
                  </li>
                ))}
              </ul>
              <Note>Share of the roughly 440 callers of every type who were asked.</Note>
            </Card>
            <Card>
              <CardLabel>Why &ldquo;Google&rdquo; isn&apos;t the whole answer</CardLabel>
              <ul className="space-y-3">
                {[
                  "Callers who click a Google ad almost always just say “Google”, so search answers include ad clicks that can't be separated out from the call alone.",
                  "Agents are not counted as unasked, because an agent booking for a client is the source.",
                  "Without the question on every new booking, the source can't be recorded where bookings are kept, and there is no way to see which marketing brings in jobs.",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-asp-blue/80 leading-relaxed">
                    <svg className="flex-shrink-0 w-5 h-5 mt-0.5 text-asp-blue-light" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Who is calling */}
      <section className={`${section} bg-white`}>
        <div className={wrap}>
          <SectionHead eyebrow="Who is calling" title="Agents went from 7% of callers in December to about a quarter by fall." />
          <HeatTable rows={WHO} />
          <Note>
            About a third of call summaries do not say whether the caller is a buyer, an agent or an owner, so read these as rough shares. Month-to-month changes here are less reliable than in the tables above.
          </Note>
          <div className="mt-10 rounded-[var(--radius-asp-2xl)] bg-asp-surface-light border border-asp-blue/10 border-l-4 border-l-asp-purple p-6 lg:p-8">
            <CardLabel>Card numbers in call records</CardLabel>
            <p className="text-asp-blue/80 leading-relaxed">
              Some customers read their payment card number out loud on recorded calls. A pattern check found a card-length number next to words like &ldquo;card&rdquo;, &ldquo;expiration&rdquo; or &ldquo;security code&rdquo; in a couple of hundred call transcripts across the companies&apos; call histories, and the count rose every year. Those records sit in the phone system, where anyone with access to call history can read them. If you take payments by phone on a recorded line, check your own recordings.
            </p>
          </div>
        </div>
      </section>

      {/* Seasons */}
      <section className={`${section} bg-asp-surface-light`}>
        <div className={wrap}>
          <SectionHead eyebrow="Through the seasons" title="Each season asks for a different message." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SEASONS.map(([h, p]) => (
              <Card key={h} className="!p-6">
                <CardLabel>{h}</CardLabel>
                <p className="text-asp-blue/80 text-sm leading-relaxed">{p}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What this means */}
      <section className={`${section} bg-white`}>
        <div className={wrap}>
          <article className="bg-white rounded-[var(--radius-asp-2xl)] shadow-asp-lg border border-asp-blue/10 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-2 bg-gradient-to-br from-asp-blue via-asp-blue to-asp-purple text-white p-8 lg:p-10 flex flex-col">
                <p className="text-xs font-bold uppercase tracking-widest text-asp-blue-light mb-5">What this means</p>
                <h2 className="font-black text-2xl lg:text-3xl leading-tight">What the calls say to change on the website and in the ads.</h2>
              </div>
              <ol className="lg:col-span-3 p-8 lg:p-10 space-y-4">
                {TAKEAWAYS.map((t, i) => (
                  <li key={i} className="flex gap-4 text-asp-blue/80 leading-relaxed">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-asp-surface-light border border-asp-blue/10 text-asp-purple font-bold text-sm flex items-center justify-center">{i + 1}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
          <p className="mt-8 text-xs text-asp-blue/50 leading-relaxed max-w-4xl">
            <strong>How this was put together.</strong> Call records come from the cloud phone systems of multiple home inspection companies, covering their main office and paid ad lines. Volume and missed-call figures count every inbound call. Reasons, services, questions and outcomes come from the phone system&apos;s written summary of each answered call over twelve months, read and sorted into the groups shown. &ldquo;Booked&rdquo; means the summary shows an appointment was set on that call; it has not been matched to the booking software. Calls to individual staff lines are not included. The companies are not named, no caller names or numbers appear, and totals are rounded.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 md:py-20 bg-asp-surface-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-black text-3xl md:text-4xl text-asp-blue mb-4">Your calls already hold this.</h2>
          <p className="text-asp-blue/70 text-lg mb-8">
            If your business records calls, a year of them can show when you miss calls, why people call, what stops them booking and how often anyone asks where they came from.
          </p>
          <p className="text-asp-blue/70 text-lg mb-8">
            To see what to do about these numbers, read{" "}
            <Link href="/blog/what-20000-home-inspection-calls-taught-us" className="text-asp-blue underline underline-offset-4">
              our home inspection call study
            </Link>
            .
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-asp-blue-light text-asp-black font-bold px-7 py-3.5 rounded-[var(--radius-asp-lg)] hover:bg-asp-blue hover:text-white transition-colors"
            >
              Talk to ASP about your calls <span aria-hidden>→</span>
            </Link>
            <a
              href={PDF}
              className="inline-flex items-center justify-center gap-2 border-2 border-asp-blue text-asp-blue font-bold px-7 py-3.5 rounded-[var(--radius-asp-lg)] hover:bg-asp-blue hover:text-white transition-colors"
            >
              Download the PDF
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
