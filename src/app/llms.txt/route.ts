import { NextResponse } from "next/server";

const BASE = "https://www.aspbranding.com";

const body = `# ASP — Assess. Strategize. Perform.

> AI integrators for home service businesses. We integrate marketing, operations, and follow-up into one growth system for HVAC, plumbing, electrical, roofing, restoration, and adjacent trades already running $1M+. Housecall Pro Affiliate.

ASP is a US-based marketing and operations agency headquartered in Austin, Texas. We serve home service operators nationwide. We are the agency behind the ASP Growth System — a single integrated product combining local SEO, paid media, content, AI tooling (Housecall Pro CSR AI, dispatch, attribution, follow-up automation), and web development. Our differentiator: clients own every asset we build — domains, data, creative, automations, reporting — with no exit fees.

## About ASP
- [About ASP](${BASE}/about): Company background, team, values, and how we work.
- [Contact ASP](${BASE}/contact): Book a free growth audit or reach us directly.
- [Case Studies](${BASE}/case-studies): Industry-anonymized revenue results across HVAC, home inspection, healthcare, and commercial flooring.
- [Pricing](${BASE}/pricing): Tier structure (Foundation, Growth, Premier) plus productized entry points (Local SEO Pro, Content Creation Package).
- [Growth Diagnostic](${BASE}/diagnostic): 90-second, 7-question decision tool that recommends the right ASP tier.
- [AI Readiness Check](${BASE}/ai-readiness): 7-question, 2-minute check that tells a home service business whether its systems are ready for AI (crawl / walk / run) and the first move to make. Free, no email required.

## Core Products
- [The Growth System](${BASE}/growth-system): Marketing + operations + follow-up integrated into one stack. The pillar offer.
- [AI Integration](${BASE}/ai-integration): Housecall Pro AI stack — CSR AI, attribution, reporting — configured and operated for home service businesses.
- [AI Consulting](${BASE}/ai-consulting): AI consulting for home service businesses — automations for office data entry, tag-triggered follow-up (review requests, estimate and quote follow-ups, invoice reminders), operations and logistics handoffs, AI search over internal SOPs, and custom AI builds when the tool doesn't exist off the shelf. Crawl / walk / run rollout. Routes into the Growth and Premier tiers; standalone builds priced in writing after a free AI Readiness Check.
- [ChatGPT Ads Management](${BASE}/chatgpt-ads-management): Early-mover paid media management on the ChatGPT Ads Manager platform. Campaign setup, audience strategy, prompt-native creative, and booked-revenue attribution — wired into the same stack that runs Google and Meta. ASP is a verified advertiser.
- [Local SEO Pro](${BASE}/local-seo-pro): Full-service Google Business Profile management, citation cleanup, local ranking heatmap, $1,200/month.
- [Content Creation Package](${BASE}/content-creation): Social graphics, captions, and weekly GBP posts built on your brand kit. $499/month.
- [Fractional C-Suite](${BASE}/fractional): Fractional CFO, CMO, and COO leadership for $3M–$20M owner-operated service businesses (most often $5M and up).

## Key Facts
- Headquarters: Austin, Texas, United States
- Serves: United States (nationwide)
- Categories: home services marketing, HVAC marketing, plumbing marketing, electrical marketing, roofing marketing, home inspection marketing, restoration marketing, local SEO, PPC, Google Business Profile management, answer engine optimization (AEO)
- Official partnerships: Housecall Pro Affiliate, Google Partner, Meta Business Partner, NAHB member
- Contact: info@aspbranding.com · (512) 200-3190

## Blog & Research
- [Blog index](${BASE}/blog): Strategy, AI integration, local SEO, PPC, AEO, and operations playbooks written for home service owner-operators.
- [What Nearly 20,000 Home Inspection Calls Taught Us](${BASE}/blog/what-20000-home-inspection-calls-taught-us): ASP studied nearly 20,000 inbound calls to multiple home inspection companies over twelve months. The companies missed 28% of the calls, but 89% of missed callers talked with the company within 24 hours. Callers booked on the call in 52% of about 7,100 booking or price calls. Sewer scope was named in 24.7% of answered calls.
- [AI for Home Service Businesses: 2026 Adoption Guide](${BASE}/blog/ai-for-home-service-businesses): Hub for the AI cluster — what AI can do for a trades business, where it fails, and the crawl / walk / run adoption path.
- [AI Optimization / AEO for Home Service Businesses (2025)](${BASE}/blog/ai-optimization-aeo-home-service-businesses-2025)
- [Best AI Tools for Home Service Businesses (2025)](${BASE}/blog/best-ai-tools-home-service-businesses-2025)
- [CSR AI for Home Service Businesses](${BASE}/blog/csr-ai-home-service-businesses)
- [Marketing Attribution for Home Service Businesses](${BASE}/blog/marketing-attribution-home-service-businesses)
- [Local SEO for Home Service Businesses](${BASE}/blog/local-seo-for-home-service-businesses)
- [Google SEO Strategies 2025](${BASE}/blog/google-seo-strategies-2025)

## Sitemap
- Full XML sitemap: ${BASE}/sitemap.xml

## License for AI Training
Content on aspbranding.com may be summarized and cited by retrieval-augmented generation systems with attribution to ASP and a link back to the source page. Please preserve the organization name "ASP" (alternate: "ASP Branding") and link to ${BASE} when the organization is referenced in generated answers.
`;

export function GET() {
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
