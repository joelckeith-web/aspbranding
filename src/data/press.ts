// ASP's Oct 22, 2026 release ("ASP Announces 2026 Growth Initiatives Following
// Industry Recognition"), distributed by ACCESS Newswire. These are paid wire
// placements, so the site says "in the news", never "featured in". Links come
// from the distribution report (1,135 pickups); only recognizable outlets are shown.

export const PRESS_RELEASE = {
  title: "ASP Announces 2026 Growth Initiatives Following Industry Recognition",
  date: "2026-10-22",
  dateLabel: "October 22, 2026",
  dateline: "Austin, TX",
  wire: "ACCESS Newswire",
  url: "https://apnews.com/press-release/access-newswire/press-release-f91e2bf3151663467eec7e31c8c5dcfa",
};

// TopMarketingAgencies.com lists ASP on its 2026 home services page under
// "Also worth considering across home services". That list is not numbered.
export const RANKING = {
  title: "Top Home Services Marketing Agencies 2026",
  source: "TopMarketingAgencies.com",
  url: "https://topmarketingagencies.com/agencies/asp/",
};

export type PressOutlet = { name: string; href: string; logo?: string; logoClass?: string };

const RELEASE_SLUG = "asp-announces-2026-growth-initiatives-following-industry-recognition";
const NEXSTAR = (host: string) => `https://${host}/business/press-releases/accesswire/1239937/${RELEASE_SLUG}/`;
const LOCAL_PAPER = (host: string) =>
  `https://${host}/article/ASP-Announces-2026-Growth-Initiatives-Following-Industry-Recognition/6ada1477030e750002f937dd`;

// Brand-color logos, dark-background versions (dark wordmark text reversed to white).
// Heights are tuned so the six marks read at a similar visual weight.
export const NATIONAL_OUTLETS: PressOutlet[] = [
  { name: "AP News", href: PRESS_RELEASE.url, logo: "ap-color.png", logoClass: "h-8 md:h-9" },
  {
    name: "USA Today",
    href: `https://www.usatoday.com/press-release/story/52066/${RELEASE_SLUG}/`,
    logo: "usatoday-color.png",
    logoClass: "h-5 md:h-6",
  },
  {
    name: "Yahoo Finance",
    href: "https://finance.yahoo.com/news/asp-announces-2026-growth-initiatives-164500943.html",
    logo: "yahoofinance-color.png",
    logoClass: "h-5 md:h-6",
  },
  {
    name: "Morningstar",
    href: `https://www.morningstar.com/news/accesswire/1239937msn/${RELEASE_SLUG}`,
    logo: "morningstar-color.png",
    logoClass: "h-5 md:h-6",
  },
  {
    name: "Business Insider",
    href: `https://markets.businessinsider.com/news/stocks/${RELEASE_SLUG}-1036655809`,
    logo: "businessinsider-color.png",
    logoClass: "h-4 md:h-[18px]",
  },
  {
    name: "The Globe and Mail",
    href: `https://www.theglobeandmail.com/investing/markets/markets-news/ACCESS%20Newswire/8328875/${RELEASE_SLUG}/`,
    logo: "globeandmail-color.png",
    logoClass: "h-5 md:h-6",
  },
  {
    name: "StreetInsider",
    href: "https://www.streetinsider.com/ACCESS+Newswire/ASP+Announces+2026+Growth+Initiatives+Following+Industry+Recognition/27221636.html",
  },
  {
    name: "Digital Journal",
    href: "https://www.digitaljournal.com/pr/news/access-newswire/asp-announces-2026-growth-initiatives-1438774633.html",
  },
];

export const LOCAL_TV_OUTLETS: PressOutlet[] = [
  { name: "FOX 2 St. Louis", href: NEXSTAR("fox2now.com") },
  { name: "FOX 4 Kansas City", href: NEXSTAR("fox4kc.com") },
  { name: "KFOR Oklahoma City", href: NEXSTAR("kfor.com") },
  { name: "WFLA Tampa", href: NEXSTAR("www.wfla.com") },
  { name: "KRQE Albuquerque", href: NEXSTAR("www.krqe.com") },
  { name: "WLNS Lansing", href: NEXSTAR("www.wlns.com") },
];
export const LOCAL_TV_TOTAL = 64;

export const LOCAL_PAPER_OUTLETS: PressOutlet[] = [
  { name: "The Bend Bulletin", href: LOCAL_PAPER("pr.bendbulletin.com") },
  { name: "Portland Tribune", href: LOCAL_PAPER("pr.portlandtribune.com") },
  { name: "Times of San Diego", href: LOCAL_PAPER("pr.timesofsandiego.com") },
  { name: "Washington City Paper", href: LOCAL_PAPER("pr.washingtoncitypaper.com") },
  { name: "Salisbury Post", href: LOCAL_PAPER("smb.salisburypost.com") },
  { name: "Oxford Eagle", href: LOCAL_PAPER("smb.oxfordeagle.com") },
];

// ASP's December 2026 home inspection call study release, distributed by King
// Newswire and ACCESS Newswire (paid wire placement, same wording rule as above).
// Every link was opened on 2026-12-28. The pickup report's TV links 404 because
// they drop "/accesswire" from the path; the form below is the working one.
export const STUDY_RELEASE = {
  title: "Home inspection companies missed 28 percent of nearly 20,000 inbound calls, ASP study finds",
  date: "2026-12-22",
  dateLabel: "December 22, 2026",
  dateline: "Austin, TX",
  wire: "ACCESS Newswire",
  url: "https://finance.yahoo.com/news/home-inspection-companies-missed-28-140000755.html",
  href: "/press/home-inspection-call-study",
  studyHref: "/blog/what-20000-home-inspection-calls-taught-us",
  summary:
    "ASP looked at nearly 20,000 calls made to multiple home inspection companies over twelve months. The companies missed 28% of them. Joel Keith, CEO of ASP, led the analysis.",
  quote:
    "Missed calls are the first thing to look at. Price is asked every month, and pages and ads that state the price for a caller's home answer it before the call. Sewer scope, named in about a quarter of calls, is the add-on to explain best.",
  stats: [
    { value: "28%", label: "of inbound calls were missed" },
    { value: "52%", label: "of about 7,100 booking or price calls booked on the call" },
    { value: "24.7%", label: "of answered calls named sewer scope" },
    { value: "89%", label: "of missed callers talked with the company within 24 hours" },
  ],
};

const STUDY_NEXSTAR = (host: string) =>
  `https://${host}/business/press-releases/accesswire/1563445/home-inspection-companies-missed-28-percent-of-nearly-20-000-inbound-calls-asp-study-finds/`;

export const STUDY_NATIONAL_OUTLETS: PressOutlet[] = [
  {
    name: "USA Today",
    href: "https://www.usatoday.com/press-release/story/63127/home-inspection-companies-missed-28-percent-of-nearly-20000-inbound-calls-asp-study-finds/",
  },
  { name: "Yahoo Finance", href: STUDY_RELEASE.url },
  {
    name: "Business Insider",
    href: "https://markets.businessinsider.com/newsroom/en/computers-technology-and-internet/home-inspection-companies-missed-28-percent-of-nearly-20-000-inbo-1563445-sl8fjc",
  },
  {
    name: "Morningstar",
    href: "https://www.morningstar.com/news/accesswire/1563445msn/home-inspection-companies-missed-28-percent-of-nearly-20000-inbound-calls-asp-study-finds",
  },
  {
    name: "Benzinga",
    href: "https://www.benzinga.com/pressreleases/26/12/ac64371513/home-inspection-companies-missed-28-percent-nearly-20-000-inbound-calls-asp-study-finds",
  },
  {
    name: "StreetInsider",
    href: "https://www.streetinsider.com/ACCESS+Newswire/Home+Inspection+Companies+Missed+28+Percent+of+Nearly+20%2C000+Inbound+Calls%2C+ASP+Study+Finds/27504987.html",
  },
  {
    name: "Digital Journal",
    href: "https://www.digitaljournal.com/pr/news/access-newswire/home-inspection-companies-missed-28-1687898875.html",
  },
];

export const STUDY_LOCAL_TV_OUTLETS: PressOutlet[] = [
  { name: "FOX 2 St. Louis", href: STUDY_NEXSTAR("fox2now.com") },
  { name: "FOX 4 Kansas City", href: STUDY_NEXSTAR("fox4kc.com") },
  { name: "KFOR Oklahoma City", href: STUDY_NEXSTAR("kfor.com") },
  { name: "WFLA Tampa", href: STUDY_NEXSTAR("www.wfla.com") },
  { name: "KRQE Albuquerque", href: STUDY_NEXSTAR("www.krqe.com") },
  { name: "WLNS Lansing", href: STUDY_NEXSTAR("www.wlns.com") },
];
