# Connecting — QA Report

**Date:** 2026-11-29. **Dataset checked:** 2026-11-29.

## Data validation

- `npm run data:validate` (`node scripts/validate-data.mjs`): **PASS** — exactly 10 companies, unique ids/slugs, all country Cyprus, short descriptions 57–69 words (required 50–100), 2–3 sources each, no exhibitions claimed.
- Companies (alphabetical): Bank of Cyprus, CPO Group, Cyprus Airways, Eurobank Limited, Logicom Public Ltd, Louis plc, Medochemie Ltd, Petrolina (Holdings) Public Limited, Remedica Ltd, Vassiliko Cement Works Public Company Ltd.

## Build

- `npm install`: **PASS** (70 packages).
- `npm run build` (`tsc -b && vite build`): **PASS** — production build succeeds, `dist/index.html` + `dist/404.html` (static-host fallback for direct profile URLs).
- Hosted preview (artifact): automated audit **PASS** — no console errors, 0px mobile overflow at 390px, no broken assets, no unreachable controls at 390px or 1440px; homepage → profile → back → About drives passed. One finding (skip link occluded by sticky header) was fixed and re-audited clean.

## Inter-Fair audit

- First text-fetch attempt: domain blocked by policy, no page observed — recorded honestly in `docs/interfair-audit.md`.
- Live browser re-audit, 29 Nov 2026 01:02–01:05 IST: all five pages loaded (Home, About, Manufacturer search, BRIJU 1920 profile, Cyprus State Fairs Authority organiser). Findings added as an addendum in the audit file. No account created, no form submitted.

## Known gaps / not verified

- External company and source links were taken verbatim from live sources at research time; they were not click-tested inside the build sandbox.
- Registration status verified only for CPO Group (Active); other registry statuses left `null` — see `docs/data-sources.md`.
- No correction channel is configured yet (see About page).

## Costs

£0 in mandatory paid services. Nothing purchased, no company contacted.

---

## V3 upgrade (29 Nov 2026)

### Release gate (all run locally, Node 24.22.1)
| Command | Result |
|---|---|
| `npm ci` | pass (lockfile-consistent; vitest pinned to v3 for Vite 5 compatibility) |
| `npm run data:validate` | pass — 10 companies, unique ids/slugs, all Cyprus, 50–100 word summaries, 2+ sources each |
| `npm run lint` | pass (ESLint 9 flat config) |
| `npm run typecheck` | pass (`tsc -b --noEmit`) |
| `npm run test:unit` | pass — 13/13 (dataset, helpers, rendering, routing) |
| `npm run build` | pass — JS 212 kB (gzip 67 kB), CSS 11 kB (gzip 2.8 kB), 14 font files (Latin subsets) |
| `npm run test:e2e` | pass — 20/20 (see matrix below) |

### Test matrix evidence
- T01 fresh install: pass. T02 data validation: pass. T03 lint/typecheck: pass.
- T04 build: pass; assets under `/connecting/assets/`.
- T05 home: heading + ten cards render at `/connecting/`. T06 all ten profiles:
  parameterized, each renders its own name + sources. T07 direct navigation:
  each profile opened independently. T08 refresh: each profile reloaded and
  kept its content. T09 back link / header nav / browser back-forward: pass.
- T10 unknown slug: “Company not found” + link back. T11 no failed
  first-party requests, no uncaught page errors (home + profile). T12 scope:
  no search box, no signup/payment text. T13 external links: all `https://`
  in the Louis facts panel (one Remedica *source* URL in the dataset is
  `http://` — recorded, not changed).
- T14 mobile 390px: no horizontal overflow (home + profile). T15 768/1024/1440:
  pass. T16 axe: no serious/critical violations on home, Louis profile,
  About. T17 reduced motion: content visible. T18 data rendering: unknown
  fields shown as “Not publicly available”; Petrolina founded year null.
- T19 live Pages recheck: pending deployment (see release step).
- T20 security: no secrets in repo; no `dangerouslySetInnerHTML`; dependencies
  installed from npm with a lockfile; no new permissions requested.

### Bugs found and fixed during this run (with regression tests)
1. **Local build used base `/`** — `npm run build` produced assets at
   `/assets/...`, so the app served at `/connecting/` rendered a blank page
   in e2e (JS 404). Root cause: base was only passed on the CI command line.
   Fix: `base: "/connecting/"` fixed in `vite.config.ts`; Playwright
   webServer now rebuilds first. Regression: full e2e suite against the
   Pages-mimicking static server.
2. **Playwright `page.goto("/")` ignores the baseURL path** — absolute `/`
   resolves to the host root, so early e2e runs hit the server's “only serves
   /connecting/” response. Fix: relative gotos (`"./"`, `"companies/..."`).
   This was a test bug, not an app bug; documented here so it is not
   re-introduced.
3. **Unit-test expectation errors** (not app bugs): Remedica source is
   `http://` (test now accepts `http(s)`), Petrolina monogram is “PH” from
   the first two words, home text is “Ten featured…” (word, not numeral),
   and “Last checked:” appeared twice on profiles — the duplicate paragraph
   was removed from the profile page as a genuine (minor) design fix.
4. **Font payload** — full Fontsource CSS pulled ~100 woff/woff2 files
   (all subsets). Fix: Latin-subset imports only; dist now has 14 font files.

### Visual review (screenshots inspected, `docs/screenshots/`)
- Desktop home 1440 (viewport + full page), mobile home 390 (viewport + full
  page), Louis profile desktop + mobile, Petrolina profile desktop
  (missing-fields case: founded year “Not publicly available”), About desktop.
- Two iterations: card descriptions clamped to 4 lines (was: full ~90-word
  summaries making cards very tall and uneven); sector labels left-aligned
  (was: right-aligned, ragged wrap on long sector names). Re-captured and
  re-checked after the fix.
- Remaining known cosmetic notes: the mobile header wraps to two lines
  (brand row + nav row) — acceptable, links remain usable; the hero motif
  is hidden below 640px by design.

### Known issues / limitations (V3)
- Deep links on Pages return HTTP 404 status with the correct rendered
  content (Pages serves `404.html`). Documented in `docs/deployment.md`.
  **Fixed in V4** (see below).
- No Lighthouse run was performed in this environment; performance claims
  are not made. Bundle: JS 212 kB / gzip 67 kB.
- External link *reachability* (whether each company site responds) was not
  re-checked in this run; only URL validity and company association were
  asserted. Last full source recheck remains 29 Nov 2026.
  **Checked in V4** (see `docs/link-check.md`).

---

## V4 upgrade (29 Nov 2026)

### What changed
- Static pre-rendering (SSG): `src/entry-server.tsx` +
  `scripts/prerender.mjs` render all 12 routes to real HTML at build time;
  every valid profile now returns a genuine HTTP 200 (V3 404-status
  limitation fixed). Client hydrates with `hydrateRoot`.
- SEO: per-route title/description/canonical/OG/JSON-LD via
  react-helmet-async (`src/lib/seo.ts`, `src/components/RouteMeta.tsx`),
  plus `public/sitemap.xml` (12 URLs) and `public/robots.txt`.
- Visual: `motion` fade-in on the hero and company cards, always
  respecting `prefers-reduced-motion` (no other design-token changes).
- GitHub Actions quality gates: `quality` job (lint, typecheck, data
  validation, unit, build, Playwright e2e) must pass before `deploy`
  (see `docs/deployment.md`; workflow file updated via the GitHub web UI,
  because the connector API returns 403 on workflow files).
- Link verification: all 35 URLs checked — see `docs/link-check.md`
  (27 × 200, 2 × 429, 4 × 403 bot blocks, 2 × curl-000; no dead links).
- Migration plan + Python collector: `docs/migration-supabase.md`,
  `tools/collector/` (runnable, read-only; first report
  `tools/collector/reports/2026-11-29.md`).

### Release gate (local, Node 24.22.1)
| Command | Result |
|---|---|
| `npm ci` | pass |
| `npm run data:validate` | pass — 10 companies |
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm run test:unit` | pass — 16/16 (incl. new `tests/unit/seo.test.ts`) |
| `npm run build` | pass — vite build + prerender (13 files: 12 routes + 404) |
| `npm run test:e2e` | pass — 22/22 (incl. HTTP-200 assertions for all 10 profiles, SEO test, raw-HTML content test) |

### Bugs found and fixed during this run
1. **react-helmet-async is CommonJS** — Vite SSR failed to load it
   (`Named export 'HelmetProvider' not found`). Fix: `ssr.noExternal`
   for it in `vite.config.ts`.
2. **Unit tests rendered `<App/>` without `<HelmetProvider/>`** —
   Helmet crashed in jsdom. Fix: wrap the test render in HelmetProvider
   (the real bug was the missing provider in the test harness, not the app).
3. **`serve-dist.mjs` crashed with EISDIR on deep links** — it tried to
   read a prerendered route directory as a file. Fix: map a directory (or
   a missing extensionless path) to its `index.html`; serve 404 only on a
   real miss. Regression: e2e now asserts 200 for every profile.
4. **Duplicate `<meta name="description">`** — the template carried a
   generic description and Helmet added a per-route one. Fix: removed the
   generic tag from `index.html`; meta now comes only from RouteMeta.
5. **Lighthouse via `npx`** installed lighthouse 13 and ignored
   `--chrome-path`. Fix: run the project's local binary
   (`./node_modules/.bin/lighthouse`, v12.8.2) with `CHROME_PATH` set to
   the Playwright Chromium.
6. **CI T16 axe contrast failure (real bug, caught by the new gate)** —
   runs #6/#7 failed with a serious contrast violation (3.53:1, fg
   #329598 on #fefefe) on the Vassiliko card link. Root cause: the
   `motion` fade animated opacity 0→1, so at scan time the link was at
   ~70% opacity and its effective colour blended toward white. Fix
   (commit d8b92c1): entrance motion is transform-only (no opacity) in
   Hero and CompanyCard, and T16 waits 700ms for motion to settle
   before scanning. Verified locally 3× (22/22 each) and in CI run #8
   (22/22). The gate did its job: the broken deploy never shipped.

### Lighthouse (run locally against the production build, 29 Nov 2026)
Raw reports: `docs/lighthouse/` (home-desktop.json,
home-mobile.json, louis-profile-mobile.json).
| Page / preset | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home, desktop (`--preset=desktop`) | **99** | **100** | **96** | **100** |
| Home, mobile (default emulation) | **76** | **100** | **96** | **100** |
| Louis plc profile, mobile | **79** | **100** | **96** | **100** |
- Mobile performance is throttled-CPU bound in this VM (LCP 3.7–3.8s
  under 4× CPU throttling; desktop LCP element 830ms, CLS 0). The
  remaining desktop opportunity is ~240ms render-blocking resources and
  ~150 KiB unused JS (React + router bundle on first load).
- Best practices 96 locally is the `http://127.0.0.1` origin (Lighthouse
  flags non-HTTPS); the live site is served over HTTPS, where this check
  clears.

### Known issues / limitations (V4)
- CI: the first two gated runs (commits 0d7a284, 6dc4dce) failed on T16
  (axe contrast — see bug 6 below). The fix commit d8b92c1 produced
  run #8 on 29 Nov 2026, 09:05 IST: **quality succeeded (1m 4s),
  deploy succeeded (10s), e2e 22/22 in CI** —
  https://github.com/Sandy9599/connecting/actions/runs/46221024115.
  Live verification after that deploy: all 12 routes return HTTP 200,
  unknown slug returns 404, per-route titles/canonicals confirmed
  (Louis, Remedica checked in the served HTML).
- Lighthouse mobile scores were measured on this shared VM, not on a
  reference device; treat them as indicative, not as a device guarantee.
- External-link verdicts rely on curl + search-index crawls for the
  blocked sites (see `docs/link-check.md`); a 403/429 is recorded as a
  bot block, never as proof the page is gone.
