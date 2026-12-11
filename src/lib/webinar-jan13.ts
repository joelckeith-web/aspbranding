// January 13, 2027 webinar: "Your 2027 Marketing Budget". ASP only, Joel Keith
// presents. Registration lives on /webinar/2027-marketing-budget and posts to
// /api/webinar/jan-13. Kept apart from src/lib/webinar.ts (December 9) so the
// December reminder and follow-up crons never see January registrants.
//
// Date TBD (Joel 2026-12-11): sign-ups open now with dateLabel, startsAt and
// zoomUrl null. The page says "in January (date and time to be announced)" and
// the confirmation email promises the date, time and Zoom link by email later.
// `open: false` closes real sign-ups (the route answers 503).

export const WEBINAR_JAN13 = {
  name: "2027 Marketing Budget (January)",
  title: "Your 2027 Marketing Budget: What to Spend and What a Customer Should Cost You",
  dateLabel: null as string | null,
  zoomUrl: null as string | null,
  open: true,
  startsAt: null as string | null,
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

export const DATE_TBD = "in January (date and time to be announced)";

export function fillDateJan13(text: string, fallback = "January, date and time to be announced"): string {
  if (WEBINAR_JAN13.dateLabel) return text.replaceAll("{{DATE}}", WEBINAR_JAN13.dateLabel);
  return text.replaceAll(" on {{DATE}}", ` ${DATE_TBD}`).replaceAll("{{DATE}}", fallback);
}
