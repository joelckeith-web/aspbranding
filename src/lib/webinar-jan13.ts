// January 13, 2027 webinar: "Your 2027 Marketing Budget". ASP only, Joel Keith
// presents. Registration lives on /webinar/2027-marketing-budget and posts to
// /api/webinar/jan-13. Kept apart from src/lib/webinar.ts (December 9) so the
// December reminder and follow-up crons never see January registrants.
//
// zoomUrl null keeps real sign-ups closed (the route answers 503).

export const WEBINAR_JAN13 = {
  name: "2027 Marketing Budget (Jan 13)",
  title: "Your 2027 Marketing Budget: What to Spend and What a Customer Should Cost You",
  dateLabel: "Wednesday, January 13 at 2:00 PM ET" as string | null,
  zoomUrl: null as string | null,
  startsAt: "2027-01-13T14:00:00-05:00" as string | null,
  /** Tab in WEBINAR_SHEET_ID. December uses "Registrations". */
  sheetTab: "Jan 13",
  newsletterTag: "webinar-jan-13-registrant",
  utmCampaign: "webinar-jan-13",
  endpoint: "/api/webinar/jan-13",
};

export const NOT_HOME_SERVICE = "I'm not a home service business";

export const TRADES = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Roofing",
  "Remodeling or construction",
  "Landscaping or outdoor",
  "Other home service",
  NOT_HOME_SERVICE,
] as const;

export function fillDateJan13(text: string, fallback = "Date coming soon"): string {
  if (WEBINAR_JAN13.dateLabel) return text.replaceAll("{{DATE}}", WEBINAR_JAN13.dateLabel);
  return text.replaceAll(" on {{DATE}}", "").replaceAll("{{DATE}}", fallback);
}
