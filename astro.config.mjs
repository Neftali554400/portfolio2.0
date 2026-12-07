// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Live site URL — used for canonical URLs, Open Graph and the sitemap.
// Change this (or set SITE_URL in the host's env) if you add a custom domain.
const SITE_URL = process.env.SITE_URL ?? "https://michael-obinali.netlify.app";

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
