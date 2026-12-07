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
  title: "Customer Success Manager · WordPress Site Maintenance",
  city: "Jos, Nigeria",
  /** IANA timezone for the live clock tile, e.g. "Europe/London", "America/New_York". */
  timezone: "Africa/Lagos", // West Africa Time (covers all of Nigeria)
  timezoneLabel: "WAT (UTC+1)",
  /** Outcome-focused tagline: shown on the portrait card and used to open the meta description. */
  tagline: "I keep WordPress sites fast, secure and fixed — and the clients behind them happy.",
  email: "michael.neftali@gmail.com",
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO
  github: "https://github.com/Neftali554400",
  booking: "https://calendly.com/michael-neftali/30min",
  /** Formspree endpoint, e.g. https://formspree.io/f/abcdwxyz (create a free form at formspree.io). */
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID", // TODO
};

export const seo = {
  title: `${profile.name} — WordPress Maintenance & Customer Success`,
  // ≤160 chars: tagline first so it shows in search results and link previews
  description: `${profile.tagline} WordPress maintenance and customer success in ${profile.city}.`,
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
  badge: "WordPress care × Customer success",
  // Each string is one animated line of the H1. The last word gets the drawn underline.
  lines: [`${profile.firstName} —`, "I keep WordPress sites", "fast, secure", "and always fixed."],
  sub: "Updates, backups, security, speed and quick fixes when something breaks — handled end to end, with clients kept in the loop. I'm also sharpening my QA and AI skills to catch issues earlier.",
};

// TODO: replace with your real numbers.
export const stats: Stat[] = [
  { value: 120, suffix: "+", label: "WordPress sites maintained" },
  { value: 5, suffix: "+", label: "Years in customer success" },
  { value: 1500, suffix: "+", label: "Fixes & tickets resolved" },
  { value: 96, suffix: "%", label: "Client satisfaction" },
];

export const tools = [
  "WordPress", "WooCommerce", "Elementor", "WP-CLI", "cPanel", "Cloudflare", "Wordfence", "UpdraftPlus",
  "Query Monitor", "PageSpeed Insights", "HubSpot", "Jira", "Slack", "Playwright", "Cypress", "ChatGPT", "Claude",
];

export const about = {
  // Words wrapped in *asterisks* get highlighted as you scroll.
  paragraphs: [
    "My core is *WordPress site maintenance*: keeping client sites updated, backed up, secure and fast — and jumping on fixes when a plugin update, a form or a checkout breaks.",
    "I do it with a *customer success* mindset. Five years of working with clients taught me that a fix is only half the job; the other half is clear, calm communication until they're confident it's sorted.",
    "I'm also honing *QA and AI* skills — testing sites before and after updates, and using AI to diagnose issues and draft updates faster — so problems get caught before clients ever see them.",
  ],
  facts: [
    { k: "Based in", v: profile.city },
    { k: "Core focus", v: "WordPress maintenance & fixes" },
    { k: "Experience", v: "5 yrs CS · 3 yrs QA" },
  ],
};
