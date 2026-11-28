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
- No Lighthouse run was performed in this environment; performance claims
  are not made. Bundle: JS 212 kB / gzip 67 kB.
- External link *reachability* (whether each company site responds) was not
  re-checked in this run; only URL validity and company association were
  asserted. Last full source recheck remains 29 Nov 2026.
