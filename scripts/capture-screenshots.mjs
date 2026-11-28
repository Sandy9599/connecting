// Capture the mandatory visual-review screenshots against the production
// build served by scripts/serve-dist.mjs (Pages-mimicking static server).
// Usage: npm run build && node scripts/capture-screenshots.mjs
import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "docs", "screenshots");
mkdirSync(outDir, { recursive: true });

const server = spawn("node", ["scripts/serve-dist.mjs", "4173"], { cwd: root });
await new Promise((r) => setTimeout(r, 1500));

const browser = await chromium.launch();
try {
  const shots = [
    { name: "home-desktop-1440", url: "/connecting/", width: 1440, height: 900, full: true },
    { name: "home-desktop-1440-viewport", url: "/connecting/", width: 1440, height: 900, full: false },
    { name: "home-mobile-390", url: "/connecting/", width: 390, height: 844, full: true },
    { name: "home-mobile-390-viewport", url: "/connecting/", width: 390, height: 844, full: false },
    { name: "profile-louis-desktop-1440", url: "/connecting/companies/louis-plc", width: 1440, height: 900, full: true },
    { name: "profile-louis-mobile-390", url: "/connecting/companies/louis-plc", width: 390, height: 844, full: true },
    { name: "profile-petrolina-desktop-1440", url: "/connecting/companies/petrolina", width: 1440, height: 900, full: true },
    { name: "about-desktop-1440", url: "/connecting/about", width: 1440, height: 900, full: true },
  ];
  for (const s of shots) {
    const page = await browser.newPage({ viewport: { width: s.width, height: s.height } });
    await page.goto(`http://127.0.0.1:4173${s.url}`, { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(outDir, `${s.name}.png`), fullPage: s.full });
    console.log("saved", s.name);
    await page.close();
  }
} finally {
  await browser.close();
  server.kill();
}
