"use client";

import { usePathname } from "next/navigation";
import { JAX } from "@/lib/jacksonville";

// Site-wide Organization/WebSite JSON-LD (moved from layout.tsx). On /jacksonville
// the company telephone is left out so that page carries only its 904 line
// (Joel, 2026-12-11). Client component so it can read the route; it still renders
// on the server.
export function SiteSchema() {
  const jax = usePathname() === JAX.path;
  const data = {
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
                  "@id": "https://www.aspbranding.com/#organization",
                  name: "ASP",
                  alternateName: "ASP - Assess. Strategize. Perform.",
                  description:
                    "AI integrators for home service businesses. Marketing, operations, and follow-up integrated into one growth system.",
                  url: "https://www.aspbranding.com",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://www.aspbranding.com/images/logos/asp-logo.png",
                  },
                  image: "https://www.aspbranding.com/images/logos/asp-logo.png",
                  email: "info@aspbranding.com",
                  telephone: "+1-512-200-3190",
                  priceRange: "$$",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Austin",
                    addressRegion: "TX",
                    addressCountry: "US",
                  },
                  areaServed: { "@type": "Country", name: "United States" },
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "ASP Growth System",
                    itemListElement: [
                      { "@type": "Offer", name: "Foundation", priceCurrency: "USD", price: "2500" },
                      { "@type": "Offer", name: "Growth", priceCurrency: "USD", price: "3850" },
                      { "@type": "Offer", name: "Local SEO Pro", priceCurrency: "USD", price: "1200" },
                      { "@type": "Offer", name: "Content Creation Package", priceCurrency: "USD", price: "499" },
                      { "@type": "Offer", name: "Podcast Studio", priceCurrency: "USD", price: "497" },
                    ],
                  },
                  sameAs: [
                    "https://www.facebook.com/ASPBranding/",
                    "https://www.instagram.com/aspbranding",
                    "https://www.linkedin.com/company/atomicsoulsproductions/",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.aspbranding.com/#website",
                  url: "https://www.aspbranding.com",
                  name: "ASP",
                  description:
                    "AI integrators for home service businesses. Marketing, operations, and follow-up integrated into one growth system.",
                  publisher: { "@id": "https://www.aspbranding.com/#organization" },
                  inLanguage: "en-US",
                },
              ],
            };
  if (jax) {
    for (const node of data["@graph"] as Record<string, unknown>[]) delete node.telephone;
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
