/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME FIRST. Everything personal lives in this file.
 *  Anything in [square brackets] or marked TODO is a placeholder.
 * ─────────────────────────────────────────────────────────────
 */
import type { Link, Stat } from "./types";

export const profile = {
  name: "Michael Neftali",
  firstName: "Michael",
  initials: "MN",
  title: "Customer Success Manager | AI Builder | QA Engineer",
  city: "[City, Country]", // TODO
  /** IANA timezone for the live clock tile, e.g. "Europe/London", "America/New_York". */
  timezone: "UTC", // TODO
  /** Short role line shown on the portrait card in About. */
  tagline: "Customer Success · AI Builder · QA Engineer",
  email: "hello@your-domain.com", // TODO
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO
  github: "https://github.com/your-handle", // TODO
  booking: "https://cal.com/your-handle", // TODO — Calendly / Cal.com link
  /** Formspree endpoint, e.g. https://formspree.io/f/abcdwxyz (create a free form at formspree.io). */
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID", // TODO
};

export const seo = {
  title: `${profile.name} — Customer Success, AI Workflows & QA`,
  description:
    "Customer Success Manager who builds AI workflows and tests software. I keep customers happy, products reliable and workflows smart.",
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
  trust: ["Client-first", "Quality-obsessed", "AI-powered"],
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
    { k: "Experience", v: "[X] yrs CS · ~3 yrs QA" }, // TODO
    { k: "Working style", v: "Remote · async-friendly" },
  ],
};
