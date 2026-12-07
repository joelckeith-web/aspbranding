// Copy for the January 13, 2027 webinar, "Your 2027 Marketing Budget". Drafted
// by the bounded writer from the 2026-12-07 job packet (Joel's topic direction
// and title approval, the live Lead Engine proof lines, the approved bio).
// {{DATE}} / {{ZOOM_LINK}} are filled from src/lib/webinar-jan13.ts.

export type WebinarJan13Copy = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; subhead: string; dateLine: string };
  learn: { header: string; items: { title: string; body: string }[] };
  who: { header: string; body: string };
  proof: { header: string; lines: string[] };
  host: { header: string; joel: string };
  faq: { q: string; a: string }[];
  finalCta: { header: string; body: string; button: string };
  form: { heading: string; subtext: string; submitLabel: string };
  confirmationEmail: { subject: string; body: string };
};

export const WEBINAR_JAN13_COPY: WebinarJan13Copy = {
  "meta": {
    "title": "Plan your 2027 marketing budget in a free ASP webinar.",
    "description": "Join Joel Keith, CEO of ASP, to learn what to spend on marketing in 2027 and what a customer should cost you. It is free and runs 60 minutes live on Zoom."
  },
  "hero": {
    "eyebrow": "This free live webinar is for home service business owners.",
    "h1": "Learn what to spend in 2027 and what a customer should cost you.",
    "subhead": "Joel Keith, CEO of ASP, walks through benchmarks for Google Ads and Meta Ads, what it costs you to win a customer and what a customer is worth to you. Attendees take home a set of AI prompts to help them understand their own numbers.",
    "dateLine": "The webinar is live on Zoom on {{DATE}}. It lasts 60 minutes, and it is free."
  },
  "learn": {
    "header": "Here is what we will cover.",
    "items": [
      {
        "title": "See the benchmarks for Google Ads and Meta Ads.",
        "body": "Joel covers benchmarks for both platforms for owners who are setting a 2027 marketing budget."
      },
      {
        "title": "Learn how to work out what it costs you to win a customer.",
        "body": "Joel covers how to work out what it costs you to win a customer (CAC)."
      },
      {
        "title": "Compare that cost with what a customer is worth to you.",
        "body": "Joel covers how to compare what it costs you to win a customer with what a customer is worth to you over time (LTV)."
      },
      {
        "title": "Use AI for the first pass, and always check its work.",
        "body": "Joel covers how AI can help with the first pass of this cost and customer-value analysis, and why a person always checks the AI's work. Attendees take home a set of AI prompts, a light version of the system ASP uses."
      }
    ]
  },
  "who": {
    "header": "Who is this webinar for?",
    "body": "This webinar is for owners of trades and home service businesses, such as HVAC, plumbing, electrical, roofing and remodeling, who are setting a 2027 marketing budget. The method works for any business, but the examples come from the trades. It is not for agencies or marketers."
  },
  "proof": {
    "header": "ASP works with home service businesses.",
    "lines": [
      "One home service business ASP works with went from $3M one year to $4.2M the next.",
      "One home service business ASP works with had more than $1M in pipeline inside the first 90 days.",
      "ASP is a Housecall Pro Affiliate."
    ]
  },
  "host": {
    "header": "Your host is Joel Keith.",
    "joel": "Joel Keith is the CEO at ASP, a marketing agency for home service businesses. He thinks marketing should be judged on leads, not traffic, meaning forms submitted and calls made, traced back to the channel that produced them. At ASP, the client owns everything, including the website, the accounts and the data. Joel presents this webinar."
  },
  "faq": [
    {
      "q": "Is it free?",
      "a": "Yes, the webinar is free to attend."
    },
    {
      "q": "Who is it for?",
      "a": "It is for owners of trades and home service businesses who are setting a 2027 marketing budget. It is not for agencies or marketers."
    },
    {
      "q": "What do I need to join?",
      "a": "Sign up with the form on this page, then join live on Zoom on {{DATE}}."
    },
    {
      "q": "How do I get the link?",
      "a": "The Zoom link arrives in your confirmation email after you sign up."
    }
  ],
  "finalCta": {
    "header": "Sign up for the free webinar.",
    "body": "Join Joel Keith live on Zoom on {{DATE}} for 60 minutes on what to spend in 2027 and what a customer should cost you.",
    "button": "Sign me up"
  },
  "form": {
    "heading": "Sign up to get the Zoom link.",
    "subtext": "It is free, and your Zoom link arrives in the confirmation email.",
    "submitLabel": "Send me the link"
  },
  "confirmationEmail": {
    "subject": "You are signed up for the 2027 marketing budget webinar.",
    "body": "Thank you for signing up for my webinar on your 2027 marketing budget.\n\nThe webinar is live on Zoom on {{DATE}} and runs 60 minutes. Use this link to join.\n\n{{ZOOM_LINK}}\n\nI will cover benchmarks for Google Ads and Meta Ads, how to work out what it costs you to win a customer and how to compare that cost with what a customer is worth to you. I will also cover how AI can help with the first pass of that analysis and why a person always checks the AI's work. You will take home a set of AI prompts to help you understand your own numbers.\n\nSee you there.\n\nJoel Keith, ASP"
  }
};
