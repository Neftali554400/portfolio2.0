// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// TODO: set this to your real domain — used for canonical URLs, Open Graph and the sitemap.
const SITE_URL = process.env.SITE_URL ?? "https://your-domain.com";

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
