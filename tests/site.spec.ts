import { test, expect, type Page } from "@playwright/test";

const SECTIONS = ["about", "services", "work", "process", "faq", "contact"];

// Most tests exercise the site itself, so skip the terminal splash (it has its own tests below)
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { (window as any).__NO_SPLASH__ = true; });
});

async function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
}

test.describe("navigation", () => {
  test("desktop nav anchors scroll to their sections", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop nav only");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const id of SECTIONS) {
      await nav.getByRole("link", { name: new RegExp(`^${id}$`, "i") }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.1, timeout: 4000 });
    }
  });

  test("mobile menu opens, traps Escape, and closes on navigation", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu only");
    await page.goto("/");
    const btn = page.getByRole("button", { name: "Open menu" });
    await btn.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.locator("#menu-btn")).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();

    await page.locator("#menu-btn").click();
    await menu.getByRole("link", { name: /FAQ/ }).click();
    await expect(page.locator("#menu-btn")).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#faq")).toBeInViewport({ ratio: 0.1, timeout: 4000 });
  });
});

test("FAQ accordion toggles open and closed", async ({ page }) => {
  await page.goto("/#faq");
  const item = page.locator(".faq-item").first();
  const answer = item.locator(".faq-body p");
  await expect(item).not.toHaveAttribute("open", "");
  await item.locator("summary").click();
  await expect(item).toHaveAttribute("open", "");
  await expect(answer).toBeVisible();
  await page.waitForTimeout(700); // let the height animation finish
  await item.locator("summary").click();
  await expect(item).not.toHaveAttribute("open", "", { timeout: 2000 });

  // keyboard
  await item.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(item).toHaveAttribute("open", "");
});

test("contact form validates required fields and email", async ({ page }) => {
  await page.goto("/#contact");
  const form = page.locator("#contact-form");
  await form.getByRole("button", { name: "Send message" }).click();

  for (const id of ["cf-name", "cf-email", "cf-msg"]) {
    await expect(page.locator(`#${id}`)).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator(`#${id}-err`)).toBeVisible();
  }
  await expect(page.locator("#cf-name")).toBeFocused();

  await page.locator("#cf-name").fill("Ada Lovelace");
  await page.locator("#cf-email").fill("not-an-email");
  await page.locator("#cf-msg").fill("Hello, I'd like to talk about onboarding.");
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("#cf-email")).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#cf-name")).toHaveAttribute("aria-invalid", "false");

  await page.locator("#cf-email").fill("ada@example.com");
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("#cf-email-err")).toBeHidden();
  // With the placeholder endpoint the form refuses to POST and says so
  await expect(page.locator("#cf-status")).toContainText(/not configured|sent|wrong/i);
});

test("page loads and scrolls without console errors", async ({ page }) => {
  const errors = await collectErrors(page);
  await page.goto("/");
  await page.waitForTimeout(1500);
  for (let y = 0; y < 30; y++) {
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test("reduced motion shows all content statically", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/js-motion/);
  const hidden = await page.$$eval("[data-reveal]", (els) => els.filter((e) => getComputedStyle(e).opacity !== "1").length);
  expect(hidden).toBe(0);
  await ctx.close();
});

test("page has one h1, a skip link and alt text on images", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main");
  const missingAlt = await page.$$eval("img", (imgs) => imgs.filter((i) => !i.hasAttribute("alt")).length);
  expect(missingAlt).toBe(0);
});

test("robots.txt and sitemap are valid for search engines", async ({ request, baseURL }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("User-agent: *");
  const sitemapUrl = robots.match(/Sitemap: (\S+)/)![1];
  expect(sitemapUrl).toMatch(/\/sitemap-index\.xml$/);

  const index = await request.get("/sitemap-index.xml");
  expect(index.ok()).toBeTruthy();
  const urls = await (await request.get("/sitemap-0.xml")).text();
  expect(urls).toMatch(/<loc>https?:\/\/[^<]+\/<\/loc>/);
  expect(urls).toContain("<lastmod>");
  expect(urls).not.toContain("#"); // fragments must never be listed
});

test("meta description leads with the tagline", async ({ page }) => {
  await page.goto("/");
  const desc = await page.locator('meta[name="description"]').getAttribute("content");
  expect(desc).toMatch(/^I keep WordPress sites fast, secure and fixed/);
  expect(desc!.length).toBeLessThanOrEqual(160);
});

test("AI support tile switches between example conversations", async ({ page }) => {
  await page.goto("/#value");
  const tile = page.locator(".chat-tile");
  await tile.scrollIntoViewIfNeeded();
  const dots = tile.locator(".chat-dot");
  await expect(dots).toHaveCount(4);
  await dots.nth(2).click();
  await expect(tile.locator(".chat-topic")).toHaveText(/Case 3\/4 · Slow site/);
  await expect(dots.nth(2)).toHaveAttribute("aria-pressed", "true");
  // only the active conversation is exposed to assistive tech
  await expect(tile.locator('.chat-scene:not([aria-hidden="true"])')).toHaveCount(1);
});

test("testimonial deck switches between client stories", async ({ page }) => {
  await page.goto("/#testimonial");
  const dots = page.locator(".tk-dot");
  await expect(dots).toHaveCount(4);
  await dots.nth(1).scrollIntoViewIfNeeded();
  await dots.nth(1).click();
  await expect(page.locator(".tk-topic")).toHaveText(/Story 2\/4 · Contoso Digital/);
  await expect(dots.nth(1)).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('.ticket:not([aria-hidden="true"])')).toHaveCount(1);
  await expect(page.locator('.ticket:not([aria-hidden="true"])')).toContainText("Daniel Reyes");
});

test.describe("terminal splash", () => {
  test("shows on first visit, launches with Enter, then stays away for the session", async ({ browser }) => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    const errors = await collectErrors(page);
    await page.goto("/");
    const splash = page.getByRole("dialog", { name: /Welcome/ });
    await expect(splash).toBeVisible();
    await expect(page.locator("#splash-enter")).toBeFocused();
    await expect(page.locator("main")).toHaveJSProperty("inert", true);
    await expect(splash).toContainText("Press ENTER to launch the site", { timeout: 8000 });

    await page.keyboard.press("Enter");
    await expect(page.locator("#splash")).toHaveCount(0, { timeout: 5000 });
    await expect(page.locator("main")).toHaveJSProperty("inert", false);
    await expect(page.locator("#top h1")).toBeVisible();

    await page.reload();
    await expect(page.locator("#splash")).toBeHidden(); // same session: no splash
    expect(errors).toEqual([]);
    await ctx.close();
  });

  test("Esc skips, and clicking/tapping the Enter key works", async ({ browser }) => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto("/?splash");
    await page.keyboard.press("Escape");
    await expect(page.locator("#splash")).toHaveCount(0, { timeout: 3000 });

    await page.goto("/?splash");
    await page.locator("#splash-enter").click();
    await expect(page.locator("#splash")).toHaveCount(0, { timeout: 5000 });
    await ctx.close();
  });
});

test.describe("theme", () => {
  test("starts dark (even on a light system) and can be toggled + remembered", async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: "light" });
    const page = await ctx.newPage();
    await page.addInitScript(() => { (window as any).__NO_SPLASH__ = true; });
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "dark");

    const toggle = page.locator(".theme-toggle").first();
    await expect(toggle).toHaveAttribute("aria-label", "Switch to light mode");
    await toggle.click();
    await expect(html).toHaveAttribute("data-theme", "light");
    await expect(toggle).toHaveAttribute("aria-label", "Switch to dark mode");

    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "light"); // saved choice beats the dark default
    await ctx.close();
  });
});
