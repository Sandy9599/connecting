import { defineConfig } from "@playwright/test";

/**
 * E2E runs against the production build served by a static server that
 * mimics GitHub Pages: mounted at /connecting/, unknown paths served with
 * dist/404.html (the Pages fallback). No vite dev/preview fallback.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  retries: 0,
  workers: 1,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:4173/connecting/",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    // Rebuild first so the artifact under test is always the current source.
    command: "npm run build && node scripts/serve-dist.mjs 4173",
    url: "http://127.0.0.1:4173/connecting/",
    reuseExistingServer: false,
    timeout: 20_000,
  },
});
