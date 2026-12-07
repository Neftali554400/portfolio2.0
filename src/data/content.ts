/**
 * Section content. Edit freely — components render whatever is here.
 * Positioning: WordPress site maintenance & fixes is the core; customer success is how the work is done;
 * QA and AI are skills still being honed (described honestly as such).
 * Case-study figures and the testimonial are PLACEHOLDERS: swap in real ones before publishing.
 */
import type { CaseStudy, Faq, Service, Step, Testimonial } from "./types";

export const services: Service[] = [
  {
    id: "wp",
    icon: "wrench",
    badge: "Core",
    title: "WordPress Site Maintenance & Fixes",
    text: "Sites kept updated, backed up, secure and fast — and fixed quickly when something breaks, with the root cause found, not just patched.",
    skills: ["Core, theme & plugin updates", "Backups & restores", "Security scans & malware cleanup", "Speed & Core Web Vitals", "Bug, form & checkout fixes"],
  },
  {
    id: "cs",
    icon: "heart",
    title: "Client Success & Agency Support",
    text: "Clear, calm communication from first report to final fix — for direct clients and white-label agency partners, so everyone knows what's happening and why.",
    skills: ["White-label agency accounts", "Ticket handling & triage", "Proactive status updates", "Monthly care reports"],
  },
  {
    id: "growing",
    icon: "spark",
    badge: "Growing skill",
    title: "QA & AI-Assisted Workflows",
    text: "Skills I'm actively honing to catch issues earlier and work faster — always with a human check before anything reaches a client.",
    skills: ["Pre/post-update testing", "Playwright & Cypress basics", "AI-assisted diagnosis", "AI-drafted client replies"],
  },
];

/** Bento terminal: a weekly maintenance run */
export const maintenanceRun = {
  command: "wp maintenance run --site=client-store.com",
  steps: [
    "backup › full site snapshot verified",
    "core › WordPress updated to latest",
    "plugins › 23 updated, 0 conflicts",
    "security › malware scan clean",
    "uptime › homepage 200 OK · 0.8s",
    "checkout › test order placed",
  ],
};

/** Bento "fix queue" tile — illustrative weekly open site-fix tickets; maintenance plan starts at `liveAt` (bar index). */
export const backlog = {
  weeks: [42, 47, 39, 45, 36, 28, 24, 21, 19, 17, 16, 15],
  liveAt: 4,
  drop: 64, // % reduction shown on the tile
};

/** Bento "AI-assisted support" tile: conversations rotate automatically ("me" = Michael, "ai" = assistant). */
export const chatScenarios: { topic: string; messages: { from: "me" | "ai"; text: string }[] }[] = [
  {
    topic: "Contact form",
    messages: [
      { from: "me", text: "Client says their contact form stopped sending emails 😩" },
      { from: "ai", text: "Likely the SMTP plugin's auth expired after last night's update. Here are the fix steps + a draft reply to the client." },
      { from: "me", text: "Confirmed — fixing now. Send the update?" },
      { from: "ai", text: "Sent ✓ Test email delivered, ticket closed." },
    ],
  },
  {
    topic: "White screen",
    messages: [
      { from: "me", text: "Site shows a white screen after this morning's plugin updates 😬" },
      { from: "ai", text: "Debug log shows a fatal error in a slider plugin on PHP 8.2. Safest fix: roll it back with WP-CLI, then report it to the vendor." },
      { from: "me", text: "Rolled back — site's up. Draft the client update?" },
      { from: "ai", text: "Done ✓ Plugin added to the hold list for future updates." },
    ],
  },
  {
    topic: "Slow site",
    messages: [
      { from: "me", text: "Agency partner says their client's homepage takes 7s on mobile 🐢" },
      { from: "ai", text: "Biggest wins: a 3.4 MB hero image, two render-blocking scripts and no page cache. Prioritised fix list ready." },
      { from: "me", text: "Image + caching fixes applied. New score?" },
      { from: "ai", text: "Mobile PageSpeed 41 → 88 ✓ Summary ready for the agency's report." },
    ],
  },
  {
    topic: "Malware alert",
    messages: [
      { from: "me", text: "Wordfence flagged suspicious files on a WooCommerce store 🚨" },
      { from: "ai", text: "3 injected PHP files in /uploads and an unknown admin user. Steps: maintenance mode, remove, reset keys & passwords." },
      { from: "me", text: "Cleaned and hardened. Anything else?" },
      { from: "ai", text: "Scan clean ✓ Firewall rule + daily scans on. Client notice drafted." },
    ],
  },
];

// TODO: replace with your real case studies (keep each to problem → action → one result metric).
export const work: CaseStudy[] = [
  {
    id: "hacked",
    client: "[WooCommerce store]",
    tag: "Security & Recovery",
    title: "A hacked store, cleaned and back online the same day",
    problem: "Malware was redirecting shoppers to spam sites and the host had suspended the account.",
    action: "Restored a clean backup, removed the infection, patched the vulnerable plugin, hardened logins and set up daily scans.",
    result: { value: "[6] h", label: "from hacked to fully back online" },
    art: "flow",
  },
  {
    id: "speed",
    client: "[White-label agency partner]",
    tag: "Performance",
    title: "From a slow, heavy site to green Core Web Vitals",
    problem: "Pages took 6+ seconds to load on mobile and leads were bouncing before the form appeared.",
    action: "Cleaned up unused plugins, optimised images and caching, fixed render-blocking scripts and moved assets to a CDN.",
    result: { value: "[38]→[92]", label: "mobile PageSpeed score" },
    art: "health",
  },
  {
    id: "updates",
    client: "[Membership site]",
    tag: "Maintenance + QA",
    title: "Plugin updates without the weekend breakages",
    problem: "Every update cycle broke something — logins, forms or layouts — and clients found out first.",
    action: "Moved updates to staging first with a test checklist (and my first automated checks), then rolled out with a backup ready.",
    result: { value: "[0]", label: "broken updates in six months" },
    art: "tests",
  },
];

export const process: Step[] = [
  { title: "Audit", text: "A full health check: updates, plugins, security, backups, speed and anything already broken.", points: ["Site Health & plugin review", "Prioritised fix list"] },
  { title: "Stabilise & fix", text: "Urgent issues first — then the root causes, so the same problem doesn't come back next month.", points: ["Bug & conflict fixes", "Security hardening"] },
  { title: "Maintain", text: "Scheduled updates tested on staging, verified backups and monitoring — quietly, every week.", points: ["Updates, backups, uptime", "Pre/post-update checks"] },
  { title: "Report & improve", text: "Clear monthly reports in plain language, plus suggestions to keep the site fast and safe.", points: ["Monthly care report", "Speed & security tweaks"] },
];

// TODO: replace with real testimonials (and ask permission to use names/photos).
// All companies below are well-known fictional demo names (Microsoft sample companies) — illustrative only.
export const testimonials: Testimonial[] = [
  {
    quote: "When a plugin update broke our checkout, Michael had the store back online in under 30 minutes, fixed the real cause, and kept us posted the whole way. That's why we stay.",
    name: "Sarah Whitfield",
    role: "Operations Manager",
    company: "Northwind Traders",
    initials: "SW",
    ticket: {
      id: "#4821",
      subject: "Checkout broken after plugin update",
      timeline: [
        { time: "Mon 09:12", text: "Store checkout failing after WooCommerce update" },
        { time: "Mon 09:40", text: "Rolled back from backup · store live again" },
        { time: "Mon 15:20", text: "Conflict fixed on staging · update re-applied safely" },
      ],
      csat: 5,
      meta: [{ k: "Downtime", v: "28 min" }, { k: "Care plan", v: "Renewed" }],
    },
  },
  {
    quote: "As our white-label partner, Michael is invisible to our clients in the best way — sites stay updated, problems get fixed before they notice, and his reports make us look great.",
    name: "Daniel Reyes",
    role: "Agency Director",
    company: "Contoso Digital",
    initials: "DR",
    ticket: {
      id: "#5307",
      subject: "Client site hacked overnight",
      timeline: [
        { time: "Tue 07:30", text: "Malware alert on an agency client's site" },
        { time: "Tue 08:15", text: "Cleaned, restored and all passwords reset" },
        { time: "Tue 11:00", text: "Incident report sent in the agency's branding" },
      ],
      csat: 5,
      meta: [{ k: "Downtime", v: "45 min" }, { k: "Report", v: "White-label" }],
    },
  },
  {
    quote: "Our site went from painfully slow to fast in a week. Michael explained every change in plain English, and enquiries picked up straight away.",
    name: "Priya Nair",
    role: "Marketing Lead",
    company: "Fabrikam Studio",
    initials: "PN",
    ticket: {
      id: "#5562",
      subject: "Homepage slow on mobile",
      timeline: [
        { time: "Wed 10:02", text: "Mobile load time of 7.1s reported" },
        { time: "Thu 14:30", text: "Images, caching and scripts optimised" },
        { time: "Fri 09:15", text: "PageSpeed 41 → 88 confirmed with the client" },
      ],
      csat: 5,
      meta: [{ k: "PageSpeed", v: "41 → 88" }, { k: "Care plan", v: "Started" }],
    },
  },
  {
    quote: "I don't think about our website anymore — and that's the point. Updates, backups and the odd emergency are just handled, and Michael always tells us what he did.",
    name: "Tom Becker",
    role: "Founder",
    company: "Tailspin Toys",
    initials: "TB",
    ticket: {
      id: "#5718",
      subject: "Contact form not sending emails",
      timeline: [
        { time: "Mon 16:40", text: "Contact form emails failing" },
        { time: "Mon 17:05", text: "SMTP login renewed · test email delivered" },
        { time: "Mon 17:10", text: "Logged in the monthly care report" },
      ],
      csat: 5,
      meta: [{ k: "Fix time", v: "25 min" }, { k: "Care plan", v: "Renewed" }],
    },
  },
];

export const faqs: Faq[] = [
  { q: "What does WordPress maintenance include?", a: "Core, theme and plugin updates (tested first), verified backups, security scans and hardening, uptime monitoring, speed checks and a monthly report — plus fixes when something breaks." },
  { q: "How fast can you fix a broken site?", a: "Urgent issues like a down site, broken checkout or hacked pages come first: I can usually restore service quickly from a backup, then find and fix the root cause so it doesn't happen again." },
  { q: "Which tools do you use?", a: "WordPress and WooCommerce with WP-CLI, cPanel, Cloudflare, Wordfence, UpdraftPlus, Query Monitor and PageSpeed Insights — plus HubSpot, Jira and Slack for client communication." },
  { q: "Where do QA and AI fit in?", a: "They're skills I'm actively building. I test sites before and after updates (including my first automated checks with Playwright and Cypress) and use AI to speed up diagnosis and draft replies — always reviewed by me before anything reaches a client." },
  { q: "Do you work with agencies?", a: "Yes — at Seahawk I manage multiple white-label agency accounts. The agency keeps the client relationship and branding; I keep their clients' WordPress sites maintained, fixed and reported on behind the scenes." },
  { q: "What kind of work do you take on?", a: "I'm currently a Customer Success Manager at Seahawk. I'm open to conversations about WordPress care, white-label support and customer success roles focused on WordPress maintenance." },
];
