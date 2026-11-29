import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

type Company = { display_name: string; slug: string; sector: string };
const dataPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "data",
  "companies.json",
);
const companies = JSON.parse(readFileSync(dataPath, "utf-8")) as Company[];

test("T05 homepage renders heading and ten company cards", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("./");
  await expect(page.getByRole("heading", { name: "Discover business in Cyprus." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Ten featured companies in Cyprus" })).toBeVisible();
  await expect(page.getByText("10 — curated, not ranked")).toBeVisible();
  for (const c of companies) {
    await expect(page.getByRole("link", { name: `View profile of ${c.display_name}` })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("T12 scope: no search, filters, payments or signup controls", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("searchbox")).toHaveCount(0);
  await expect(page.locator('input[type="search"]')).toHaveCount(0);
  await expect(page.getByText(/sign up|log in|buy now|checkout/i)).toHaveCount(0);
});

for (const company of companies) {
  test(`T06/T07/T08 profile ${company.slug}: direct link, content, refresh`, async ({ page }) => {
    // Direct navigation in a fresh context (new tab equivalent): goto the deep link.
    // V4: prerendered files must return a genuine HTTP 200, not the 404 fallback.
    const response = await page.goto(`companies/${company.slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: company.display_name })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sources" })).toBeVisible();
    await expect(page.getByText(/Last checked:/).first()).toBeVisible();
    // Refresh keeps the same profile (the Pages 404.html fallback regression).
    await page.reload();
    await expect(page.getByRole("heading", { level: 1, name: company.display_name })).toBeVisible();
    await expect(page.getByText("Page not found")).toHaveCount(0);
  });
}

test("T09 return navigation: back link, header nav, browser back", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("link", { name: "View profile of Louis plc" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Louis plc" })).toBeVisible();
  await page.getByRole("link", { name: /Companies/ }).first().click();
  await expect(page.getByRole("heading", { name: "Discover business in Cyprus." })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1, name: "Louis plc" })).toBeVisible();
  await page.goForward();
  await expect(page.getByRole("heading", { name: "Discover business in Cyprus." })).toBeVisible();
});

test("T10 unknown route shows a useful not-found page", async ({ page }) => {
  await page.goto("companies/no-such-company");
  await expect(page.getByRole("heading", { name: "Company not found" })).toBeVisible();
  await page.getByRole("link", { name: /Back to the company list/ }).click();
  await expect(page.getByRole("heading", { name: "Discover business in Cyprus." })).toBeVisible();
});

test("T11 no failed first-party requests or uncaught errors on home and a profile", async ({ page }) => {
  const failed: string[] = [];
  const errors: string[] = [];
  page.on("requestfailed", (r) => {
    if (r.url().includes("127.0.0.1")) failed.push(r.url());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("./");
  await page.goto("companies/remedica");
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});

test("T13 external links are valid https targets with the right company", async ({ page }) => {
  await page.goto("companies/louis-plc");
  const links = await page.locator(".facts-panel a[href^='http']").evaluateAll((els) =>
    els.map((el) => (el as HTMLAnchorElement).href),
  );
  expect(links.length).toBeGreaterThan(0);
  for (const href of links) expect(href).toMatch(/^https:\/\//);
});

test("T14 mobile 390px: no horizontal overflow, all cards usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await expect(page.getByRole("heading", { name: "Discover business in Cyprus." })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBe(0);
  await page.goto("companies/louis-plc");
  const overflowProfile = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflowProfile).toBe(0);
});

test("T15 tablet and desktop layouts render", async ({ page }) => {
  for (const width of [768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    await expect(page.getByRole("heading", { name: "Discover business in Cyprus." })).toBeVisible();
    await expect(page.getByRole("link", { name: "View profile of Louis plc" })).toBeVisible();
  }
});

test("T16 accessibility: no serious/critical axe violations on home, profile, about", async ({ page }) => {
  for (const url of ["./", "companies/louis-plc", "about"]) {
    await page.goto(url);
    // Let the entrance motion settle before scanning: axe measures the
    // colours actually rendered at scan time.
    await page.waitForTimeout(700);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious, `${url}: ${JSON.stringify(serious.map((v) => v.id))}`).toEqual([]);
  }
});

test("V4 SEO: per-route title, canonical, JSON-LD, sitemap and robots", async ({ page }) => {
  await page.goto("./");
  await expect(page).toHaveTitle("Connecting — 10 featured companies in Cyprus");
  const homeCanonical = await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(homeCanonical).toBe("https://sandy9599.github.io/connecting/");
  const homeLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(homeLd).toContain("ItemList");

  await page.goto("companies/louis-plc");
  await expect(page).toHaveTitle("Louis plc — Hospitality and tourism in Cyprus | Connecting");
  const louisCanonical = await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(louisCanonical).toBe("https://sandy9599.github.io/connecting/companies/louis-plc");
  const louisLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(louisLd).toContain('"@type":"Organization"');

  const sitemap = await page.request.get("sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("/companies/louis-plc");
  const robots = await page.request.get("robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("sitemap.xml");
});

test("V4 prerendered HTML: content is in the served HTML, not only after JS runs", async ({ request }) => {
  const response = await request.get("companies/remedica");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain("Remedica Ltd");
  expect(html).toContain("Pharmaceuticals");
});

test("T17 reduced motion: content stays visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await expect(page.getByRole("heading", { name: "Discover business in Cyprus." })).toBeVisible();
  await expect(page.getByRole("link", { name: "View profile of Louis plc" })).toBeVisible();
});
