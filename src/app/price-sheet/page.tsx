import type { Metadata } from "next";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PriceSheetForm } from "@/components/sections/PriceSheetForm";

// Landing page for the free price sheet promised in the YouTube video "Your
// Competitors Are Hoping You Never Put This on Your Website". Joel 2026-12-23:
// people give their name and email, then download it. NOT in the sitemap or
// nav; noindex, like /audit-kit.

export const metadata: Metadata = {
  title: "3 Prices to Put on Your Website: Free Price Sheet",
  description:
    "Get a free one-page price sheet for home service businesses. Fill in the wording for your fee, your range and your starting price, then post it.",
  robots: { index: false, follow: false },
};

const CONTENTS: { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "The fee",
    body: "This is what it costs to get you out to the property. The wording covers what the fee includes, what you charge after hours and what to say if you don't charge to come out.",
  },
  {
    n: "02",
    title: "The range",
    body: "This is for the jobs you do all the time. You show where most of those jobs land, what's on the low end and what makes the price go up.",
  },
  {
    n: "03",
    title: "The starting price",
    body: "This is for custom work you need to see before you can quote it. You give people a place to start and tell them what changes the price.",
  },
];

const STEPS: { title: string; body: string }[] = [
  { title: "Fill in the blanks", body: "Use your own numbers, and cut anything that isn't true for your business." },
  {
    title: "Run the five checks",
    body: "The checklist at the bottom of the sheet helps you make sure the price is right and everybody who answers your phone knows what the website says.",
  },
  {
    title: "Post your fee first",
    body: "Put it near the top of your home page and contact page, next to your phone number, then come back for the other two.",
  },
];

export default function PriceSheetPage() {
  return (
    <main className="bg-asp-black">
      {/* HERO: no ScrollReveal here, so the form is visible the moment the page
          loads on a phone. */}
      <section className="relative bg-asp-black text-white overflow-hidden">
        <div className="container mx-auto px-4 pt-20 pb-12 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-7xl mx-auto">
            <div>
              <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-blue-light mb-4">
                Free price sheet
              </span>
              <h1 className="text-balance font-black text-4xl md:text-5xl 2xl:text-6xl leading-[1.05] mb-6">
                Put your prices on your website with wording you can fill in.
              </h1>
              <p className="text-lg text-white/70 leading-relaxed">
                This one-page sheet gives your home service business the wording for three prices: your fee,
                your range and your starting price. Add your own numbers and post them, so no one has to
                wait on you to find out what you charge.
              </p>
            </div>

            <div id="get">
              <PriceSheetForm />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section className="relative py-14 md:py-16 lg:py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <ScrollReveal className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-purple mb-4">
              What&apos;s on the sheet
            </span>
            <h2 className="text-balance font-black text-3xl md:text-4xl 2xl:text-5xl text-asp-blue">
              Three prices, and the wording for each one.
            </h2>
          </ScrollReveal>

          <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14 items-center max-w-6xl mx-auto">
            <ScrollReveal>
              <Image
                src="/images/price-sheet-preview.jpg"
                alt="The one-page price sheet, with blanks for the fee, the range and the starting price"
                width={1105}
                height={1430}
                sizes="(min-width: 1024px) 440px, 90vw"
                className="w-full max-w-md mx-auto h-auto rounded-[var(--radius-asp-xl)] border border-gray-200 shadow-asp-xl"
              />
            </ScrollReveal>
            <div className="space-y-4">
            {CONTENTS.map((f, i) => (
              <ScrollReveal key={f.n} delay={i * 60}>
                <div className="flex gap-5 rounded-[var(--radius-asp-xl)] border border-gray-200 bg-gray-50/60 p-6 lg:p-7 shadow-asp-sm">
                  <span className="font-black text-2xl text-asp-blue/30 shrink-0 leading-none pt-1">{f.n}</span>
                  <div>
                    <h3 className="font-black text-lg text-asp-blue mb-2 leading-snug">{f.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{f.body}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO USE IT */}
      <section className="relative py-14 md:py-16 lg:py-20 bg-asp-black text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <ScrollReveal className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block font-bold text-xs uppercase tracking-widest text-asp-blue-light mb-4">
              How to use it
            </span>
            <h2 className="text-balance font-black text-3xl md:text-4xl 2xl:text-5xl leading-tight">
              Start with your fee.
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {STEPS.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 80}>
                <div className="h-full rounded-[var(--radius-asp-xl)] border border-white/10 bg-white/5 p-6 lg:p-7 shadow-asp-md">
                  <span className="font-black text-3xl text-asp-blue-light">{i + 1}</span>
                  <h3 className="font-bold text-lg mt-3 mb-2">{s.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{s.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="max-w-3xl mx-auto text-center mt-12">
            <p className="text-white/70 leading-relaxed mb-6">
              Would you like help getting your prices on your website?
            </p>
            <a
              href="/strategy-call"
              className="inline-block bg-asp-gradient-cta text-white font-semibold px-8 py-4 rounded-[var(--radius-asp-md)] shadow-asp-md hover:shadow-asp-lg transition-all"
            >
              Book a strategy call
            </a>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
