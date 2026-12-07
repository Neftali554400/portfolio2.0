/**
 * Section content. Edit freely — components render whatever is here.
 * Case-study figures and the testimonial are PLACEHOLDERS: swap in real ones before publishing.
 */
import type { CaseStudy, Faq, Service, Step, Testimonial } from "./types";

export const services: Service[] = [
  {
    id: "cs",
    icon: "heart",
    title: "Customer Success Management",
    text: "Onboarding, adoption and renewals handled with care — and with data, so problems surface before they become churn.",
    skills: ["Onboarding & adoption plans", "Health scoring & QBRs", "Renewals & expansion", "Voice-of-customer loops"],
  },
  {
    id: "ai",
    icon: "spark",
    title: "AI Workflow & Automation Building",
    text: "Assistants and automations that remove the repetitive work from support, success and ops — built to be trusted, not just demoed.",
    skills: ["AI assistants & prompt design", "Ticket triage & summarisation", "Zapier / n8n workflows", "CRM & help-desk integrations"],
  },
  {
    id: "qa",
    icon: "check",
    title: "Quality Assurance & Test Automation",
    text: "Manual and automated testing for web and mobile, wired into CI so every release ships with evidence it works.",
    skills: ["Playwright + TypeScript", "Cypress & Selenium", "Regression & smoke suites", "Bug triage & release sign-off"],
  },
];

export const terminalTests = [
  "checkout flow › pays with saved card",
  "contact form › validates and submits",
  "login › rejects wrong password",
  "onboarding › completes 5-step wizard",
  "billing › downloads invoice PDF",
  "mobile nav › opens and traps focus",
];

/** Bento "backlog" tile — illustrative weekly open tickets; AI triage goes live at `liveAt` (bar index). */
export const backlog = {
  weeks: [142, 151, 138, 146, 131, 104, 92, 83, 74, 69, 63, 60],
  liveAt: 4,
  drop: 58, // % reduction shown on the tile
};

export const chat = [
  { from: "user", text: "Customer says their invoice export is broken 😩" },
  { from: "ai", text: "Found it: known bug in v2.3 export. Drafted a reply with the workaround + linked ticket QA-482." },
  { from: "user", text: "Perfect — send it and flag the account?" },
  { from: "ai", text: "Sent ✓ Health score updated, CSM alerted." },
];

// TODO: replace with your real case studies (keep each to problem → action → one result metric).
export const work: CaseStudy[] = [
  {
    id: "churn",
    client: "[B2B SaaS client]",
    tag: "Customer Success",
    title: "Turning silent churn into a renewal playbook",
    problem: "Accounts were leaving without warning — no health signals, no renewal process.",
    action: "Built a health score from product usage + ticket data and a 90-day renewal playbook in HubSpot.",
    result: { value: "−[30]%", label: "churn in two quarters" },
    art: "health",
  },
  {
    id: "triage",
    client: "[Support team]",
    tag: "AI Automation",
    title: "An AI triage assistant for a busy help desk",
    problem: "Agents spent hours tagging, routing and summarising repetitive tickets.",
    action: "Designed a Claude-powered triage flow in n8n: classify, summarise, route and draft replies for review.",
    result: { value: "[12] h", label: "saved every week" },
    art: "flow",
  },
  {
    id: "regression",
    client: "[E-commerce product]",
    tag: "QA Automation",
    title: "From manual regression to a 9-minute CI suite",
    problem: "A two-day manual regression slowed releases and still let checkout bugs through.",
    action: "Automated critical paths with Playwright + TypeScript and ran them on every pull request.",
    result: { value: "[85]%", label: "fewer production bugs" },
    art: "tests",
  },
];

export const process: Step[] = [
  { title: "Listen", text: "Interviews, ticket mining and journey mapping to find where customers actually struggle.", points: ["Stakeholder & customer calls", "Ticket & churn analysis"] },
  { title: "Audit & Test", text: "I test the product the way customers use it and document every friction point and defect.", points: ["Exploratory + regression testing", "Prioritised issue log"] },
  { title: "Automate with AI", text: "Repetitive work becomes workflows and assistants — always with a human in the loop.", points: ["Assistants, triage, alerts", "Automated test suites in CI"] },
  { title: "Measure & Improve", text: "Health scores, CSAT and defect rates tell us what's working; we iterate every cycle.", points: ["Dashboards & QBR reporting", "Monthly improvement loop"] },
];

// TODO: replace with a real testimonial (and ask permission to use their name/photo).
export const testimonial: Testimonial = {
  // Fictional sample client (Northwind Traders is a well-known made-up demo company) — swap for a real testimonial before launch.
  quote: "Michael didn't just manage our account — he found the bugs our customers were hitting, automated the fixes we kept repeating, and our renewals went up because of it.",
  name: "Sarah Whitfield",
  role: "Head of Customer Experience",
  company: "Northwind Traders",
  initials: "SW",
  ticket: {
    id: "#4821",
    subject: "Invoice export failing for EU customers",
    timeline: [
      { time: "Mon 09:12", text: "Bug reported by 14 customers" },
      { time: "Mon 11:40", text: "Reproduced in QA · regression test added" },
      { time: "Tue 16:05", text: "Fix shipped · AI reply sent to all 14" },
    ],
    csat: 5,
    meta: [
      { k: "Renewal", v: "Signed" },
      { k: "Churn risk", v: "Low" },
    ],
  },
};

export const faqs: Faq[] = [
  { q: "How do you usually work with a team?", a: "I start with a short discovery — calls, tickets and product walkthroughs — then agree goals and a weekly rhythm. I work async-first with clear written updates, and join your Slack, CRM and issue tracker so nothing lives in a silo." },
  { q: "Which tools do you work with?", a: "HubSpot, Intercom and Jira on the customer side; Playwright with TypeScript, Cypress and Selenium for testing; and Claude, ChatGPT, Zapier and n8n for AI workflows. I'm happy to learn your stack." },
  { q: "What's your availability?", a: "I'm currently open to full-time roles and freelance projects, with overlap across European and US hours. Book a call and I'll confirm a start date." },
  { q: "How do you use AI responsibly?", a: "AI drafts, sorts and summarises; people decide. I keep a human review step on anything customer-facing, avoid sending sensitive data to tools without approval, and measure accuracy before scaling a workflow." },
  { q: "What kinds of engagements do you take on?", a: "Full-time Customer Success roles, fixed-scope projects (e.g. a test automation suite or an AI triage workflow) and ongoing monthly retainers for CS ops, automation and QA." },
];
