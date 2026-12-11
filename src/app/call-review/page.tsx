import type { Metadata } from "next";
import Link from "next/link";
import { Lato } from "next/font/google";
import { REPORT_HTML } from "./report";
import "./call-review.css";

// Showcase page for the Dec 15, 2026 newsletter ("What every recorded sales
// call can teach your team"). NOT in the sitemap, nav or llms.txt; noindex.
// Traffic arrives from the newsletter link only.
//
// The report is a real ASP call review with the client removed: no company
// name, towns, phone lines, tool names or caller details, and totals rounded.
// Source + PDF build: C:/Users/Joel/code/asp-call-review-public (src2.html).
// The PDF in /public/downloads is rendered from the same source.

const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato", display: "swap" });

export const metadata: Metadata = {
  title: "What Customers Say When They Call — A Year of Recorded Calls",
  description:
    "Twelve months of recorded inbound calls at one home inspection company: missed calls, why people call, what they ask, what holds them back and how sales calls end.",
  robots: { index: false, follow: false },
};

const PDF = "/downloads/asp-customer-call-review.pdf";

export default function CallReviewPage() {
  return (
    <main className={lato.variable}>
      <section className="cr-intro bg-asp-surface-navy text-white">
        <div className="container mx-auto px-4 pt-32 pb-14 md:pt-40 md:pb-20 max-w-4xl">
          <h1 className="font-bold text-3xl md:text-5xl leading-[1.1] mb-5">
            What a year of recorded customer calls showed one home inspection company
          </h1>
          <p className="text-lg text-white/80 mb-8 max-w-3xl">
            We read twelve months of inbound calls for a home inspection company: when calls get missed, why people
            call, what they ask, what holds them back and how sales calls end. The company and every caller&apos;s
            details are left out, and totals are rounded.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={PDF}
              className="inline-flex items-center rounded-md bg-asp-blue-light px-6 py-3 font-semibold text-asp-surface-navy hover:opacity-90"
            >
              Download the PDF
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Talk to ASP about your calls
            </Link>
          </div>
        </div>
      </section>

      <div className="cr py-6" dangerouslySetInnerHTML={{ __html: REPORT_HTML }} />

      <section className="cr-cta bg-asp-surface-navy text-white">
        <div className="container mx-auto px-4 py-14 max-w-4xl">
          <h2 className="font-bold text-2xl md:text-3xl mb-4">Your calls already hold this</h2>
          <p className="text-white/80 mb-4">If your business records calls, a year of them can answer the same questions for you:</p>
          <ul className="list-disc pl-6 space-y-2 text-white/80 mb-8">
            <li>Which hours and days you miss calls, and how many missed callers you never get back</li>
            <li>Why people call, what they ask and what stops them booking, month by month</li>
            <li>How often your team books on the first call, and how often anyone asks where the caller came from</li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md bg-asp-blue-light px-6 py-3 font-semibold text-asp-surface-navy hover:opacity-90"
            >
              Talk to ASP
            </Link>
            <a
              href={PDF}
              className="inline-flex items-center rounded-md border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Download the PDF
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
