# Personal site — Customer Success × AI × QA

Single-page personal website built with **Astro 7**, **Tailwind CSS 4**, **GSAP + ScrollTrigger** and **Lenis**.
Static output, ~0 config deploys to Netlify, Vercel or Cloudflare Pages.

Lighthouse (local, mobile & desktop): **100 / 100 / 100 / 100**.

## Setup

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site → dist/
npm run preview    # serve the built site
```

## Edit your content

| What | Where |
| --- | --- |
| Name, title, city, timezone, email, LinkedIn, GitHub, booking link, form endpoint | `src/data/profile.ts` |
| Hero lines, stats (animated counters), tools marquee, About text | `src/data/profile.ts` |
| Services, case studies, process steps, testimonial, FAQs, bento terminal/chat lines | `src/data/content.ts` |
| Your portrait | replace `src/assets/portrait.png` (transparent PNG works best) |
| Social share image | replace `public/og.png` (1200×630) |
| Logo (animated cursor, used in nav + intro) | `src/assets/logo-animated.svg` — **temporary text logo; replace with the final SVG** (rendered by `src/components/ui/Logo.astro`) |
| Favicon / iOS icon | `public/favicon.svg`, `public/favicon-32.png`, `public/apple-touch-icon.png` (check + cursor mark, no name — keep or replace with the new logo kit) |
| Domain (canonical, sitemap, OG URLs) | `SITE_URL` in `astro.config.mjs` or `SITE_URL=https://… npm run build` |
| Colours, fonts, radii, easing | `@theme` block in `src/styles.css` |
| Dark-mode palette | `html[data-theme="dark"]` block in `src/styles.css` (toggle: `src/components/ui/ThemeToggle.astro`) |
| Impact calculator assumptions | `src/scripts/impact.ts` (+ the disclaimer in `Calculator.astro`) |

Everything in `[square brackets]` or marked `TODO` is a placeholder — **case-study numbers, stats and the testimonial are examples; replace them with real ones before publishing.**

In About, wrap words in `*asterisks*` to get the scroll-painted highlight.

### Contact form
The form posts to [Formspree](https://formspree.io): create a free form and paste its URL into `profile.formEndpoint`
(e.g. `https://formspree.io/f/abcdwxyz`). Until then the form validates but shows a "not configured" message instead of sending.
Web3Forms works too — change the endpoint and add its `access_key` hidden input in `Footer.astro`.

## Structure

```
src/
  pages/index.astro         one page, composed from components
  layouts/Layout.astro      <head>: SEO, Open Graph, JSON-LD, skip link
  components/               Nav, Intro, Hero, Marquee, About, Services, Bento,
                            Calculator, Work, Process, Testimonial, Faq, Cta, Footer
  components/ui/            Button (magnetic), SectionLabel, Icon
  data/                     typed content — edit these
  scripts/motion.ts         Lenis, scroll reveals, counters, parallax, cursor, magnetic, tilt
  scripts/impact.ts         calculator model
  styles.css                design tokens + keyframes
tests/site.spec.ts          Playwright
```

## Motion & accessibility
- **Terminal splash** (`src/components/Splash.astro`): prints a boot sequence and waits for **Enter** (click/tap the key, or press Enter; **Esc** skips). Shown once per browser session — add `?splash` to the URL to force it, `?nosplash` to disable it. No JS → no splash. The page behind is `inert` while it's open, and hero animations start after launch.
- **Light / dark mode**: starts in light mode for every new visitor; the sun/moon toggle switches it (choice saved in `localStorage`). Resolved in `<head>` before first paint, so there's no flash. Dark sections, dark chips and accent fills keep their light-mode pairing in both themes. Switching uses a circular View Transition from the toggle (instant with reduced motion).
- Hero line reveal is pure CSS, so it never waits on JavaScript (fast LCP).
- Hero: interactive canvas dot grid (glows/pushes around the cursor, periodic scan pulse), floating glass stat cards with mouse parallax, hand-drawn underline. The canvas starts after first paint and pauses when off-screen or the tab is hidden.
- Scroll reveals, counters, parallax, pinned Process scroll and the word-by-word quote use GSAP ScrollTrigger.
- Custom cursor, magnetic buttons and 3D tilt run only on fine-pointer (mouse) devices.
- `prefers-reduced-motion: reduce` disables Lenis, parallax, pinning, split-text and the intro; all content is shown statically.
- Content is never hidden without JS: hidden reveal states only apply once a `js-motion` class is set in `<head>`.

## Tests

```bash
npx playwright install chromium   # first time only
npm test
# or use an installed Chrome instead of downloading Chromium:
PW_CHANNEL=chrome npm test
```

Covers: nav anchors scroll to sections, mobile menu open/Escape/close-on-navigate, FAQ toggle (mouse + keyboard),
contact-form validation, no console errors while scrolling, reduced-motion static content, single H1 / skip link / alt text.
Runs on a desktop (1440×900) and a mobile (Pixel 7) project.

## Deploy

Build command `npm run build`, output directory `dist`, Node 22+.

- **Netlify** — New site → import repo → build `npm run build`, publish `dist`.
- **Vercel** — Import repo; the Astro preset is detected automatically.
- **Cloudflare Pages** — Framework preset *Astro*, build `npm run build`, output `dist`.

Set the `SITE_URL` environment variable to your domain on the host so the sitemap and Open Graph tags are correct.
