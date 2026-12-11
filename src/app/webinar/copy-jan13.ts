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
    "subhead": "Joel Keith, CEO of ASP, shows the math behind a marketing budget: the share of revenue to start from in your trade, how to work out what it costs you to win a customer, and what to fix when that number is too high. Attendees take home a set of AI prompts to run the math on their own numbers.",
    "dateLine": "The webinar is live on Zoom on {{DATE}}. It lasts 60 minutes, and it is free."
  },
  "learn": {
    "header": "Here is what we will cover.",
    "items": [
      {
        "title": "Start from the right share of revenue for your trade.",
        "body": "Joel covers the share of revenue to start from in your trade, and how it changes when you want to hold steady or grow."
      },
      {
        "title": "Work backward from your revenue goal to a budget.",
        "body": "Joel shows the math step by step: the jobs you need, the leads it takes to win them at your close rate, and what those leads cost."
      },
      {
        "title": "Work out what it costs you to win a customer.",
        "body": "Joel covers how to work out your cost per customer the right way, counting phone calls as well as forms, and how to tell whether that cost is healthy for your business."
      },
      {
        "title": "Find the weak link when the number is too high.",
        "body": "A high cost per customer usually points to a problem somewhere between the first call and the signed job, such as missed calls, slow follow-up, pricing or sales training. Joel shows how to find it, including what your close rate says about your pricing."
      },
      {
        "title": "Use AI for the first pass, and always check its work.",
        "body": "Attendees take home a set of AI prompts, a light version of the system ASP uses, and Joel shows why a person always checks the AI's work."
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
      "a": "The Zoom link comes by email. If you sign up before the date is set, we email it to you as soon as it is."
    },
    {
      "q": "Will there be a replay?",
      "a": "Yes. The webinar is live, and the recording is available to watch on demand afterward."
    }
  ],
  "finalCta": {
    "header": "Sign up for the free webinar.",
    "body": "Join Joel Keith live on Zoom on {{DATE}} for 60 minutes on what to spend in 2027 and what a customer should cost you.",
    "button": "Sign me up"
  },
  "form": {
    "heading": "Sign up to get the Zoom link.",
    "subtext": "It is free, and we email you the Zoom link.",
    "submitLabel": "Send me the link"
  },
  "confirmationEmail": {
    "subject": "You are signed up for the 2027 marketing budget webinar.",
    "body": "Thank you for signing up for my webinar on your 2027 marketing budget.\n\nThe webinar is live on Zoom on {{DATE}} and runs 60 minutes. Use this link to join.\n\n{{ZOOM_LINK}}\n\nI will cover the share of revenue to start your budget from in your trade, how to work backward from your revenue goal to a budget, how to work out what it costs you to win a customer, and what to fix when that number is too high. You will take home a set of AI prompts to run the math on your own numbers.\n\nSee you there.\n\nJoel Keith, ASP"
  }
};
