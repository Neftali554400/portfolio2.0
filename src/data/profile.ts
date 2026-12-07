/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME FIRST. Everything personal lives in this file.
 *  Anything in [square brackets] or marked TODO is a placeholder.
 * ─────────────────────────────────────────────────────────────
 */
import type { Link, Stat } from "./types";

export const profile = {
  name: "Michael Obinali",
  firstName: "Michael",
  initials: "MO",
  title: "Customer Success Manager | AI Builder | QA Engineer",
  city: "Jos, Nigeria",
  /** IANA timezone for the live clock tile, e.g. "Europe/London", "America/New_York". */
  timezone: "Africa/Lagos", // West Africa Time (covers all of Nigeria)
  timezoneLabel: "WAT (UTC+1)",
  /** Outcome-focused tagline: shown on the portrait card and used to open the meta description. */
  tagline: "I help SaaS teams keep customers longer — with AI workflows and rock-solid QA.",
  email: "michael.neftali@gmail.com",
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO
  github: "https://github.com/Neftali554400",
  booking: "https://calendly.com/michael-neftali/30min",
  /** Formspree endpoint, e.g. https://formspree.io/f/abcdwxyz (create a free form at formspree.io). */
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID", // TODO
};

export const seo = {
  title: `${profile.name} — Customer Success, AI Workflows & QA`,
  // ~155 chars: tagline first so it shows in search results and link previews
  description: `${profile.tagline} Customer Success Manager, AI builder and QA engineer in ${profile.city}.`,
};

export const nav: Link[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "Customer Success × AI × QA",
  // Each string is one animated line of the H1.
  lines: [`${profile.firstName} —`, "I keep customers happy,", "products reliable", "and workflows smart."],
  sub: "I pair customer-first account management with AI automation and test engineering — so your clients stay longer and your product breaks less.",
};

// TODO: replace with your real numbers.
export const stats: Stat[] = [
  { value: 120, suffix: "+", label: "Clients managed" },
  { value: 3, suffix: "+", label: "Years in QA" },
  { value: 40, label: "Automations built" },
  { value: 96, suffix: "%", label: "CSAT / retention" },
];

export const tools = [
  "HubSpot", "Slack", "Playwright", "Cypress", "Selenium", "TypeScript", "Claude", "ChatGPT",
  "Zapier", "n8n", "Jira", "WordPress", "Notion", "Intercom", "Postman", "GitHub Actions",
];

export const about = {
  // Words wrapped in *asterisks* get highlighted as you scroll.
  paragraphs: [
    "I started in *customer success*, where I learned that most churn starts long before a customer complains — in a slow onboarding, a broken form, a question nobody answered.",
    "So I learned to fix the causes. ~3 years of *QA engineering* — manual and automated testing for web and mobile with Playwright, Cypress and Selenium — taught me to catch problems before customers do.",
    "Today I combine both with *AI workflow building*: assistants, triage bots and automations in Claude, ChatGPT, Zapier and n8n that give teams their time back.",
  ],
  facts: [
    { k: "Based in", v: profile.city },
    { k: "Experience", v: "5 yrs CS · 3 yrs QA" },
    { k: "Working style", v: "Remote · async-friendly" },
  ],
};
