import type { Metadata } from "next";
import { WebinarBudgetPage } from "@/components/sections/WebinarBudgetPage";
import { WEBINAR_JAN13_COPY } from "@/app/webinar/copy-jan13";

// January 13, 2027 webinar registration. NOT in the sitemap or nav; noindex,
// traffic arrives from the newsletter and paid campaigns only.
const copy = WEBINAR_JAN13_COPY;

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
  robots: { index: false, follow: false },
};

export default function MarketingBudgetWebinar() {
  return (
    <WebinarBudgetPage
      copy={copy}
      hero={{ src: "/images/backgrounds/hero-trades-1.jpg", alt: "Home service technician at work", position: "center" }}
    />
  );
}
