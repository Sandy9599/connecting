# AGENTS.md — Connecting (permanent engineering & design standard)

Playbook V3 (29 Nov 2026), upgraded to V4 the same day. This file is the
standing instruction for any agent working in this repository. Follow it;
do not improvise around it.

## Scope (never expand without owner approval)
- Exactly 10 distinct, real Cyprus companies, alphabetical, curated — not a
  ranking. Canonical data: `data/companies.json` (single source of truth).
- Pages: home (`/`), company profiles (`/companies/:slug`), About (`/about`),
  useful NotFound. No search, filters, sorting, pagination, accounts,
  payments, fake enquiries, or backend services. No paid services.
- Never invent contacts, dates, revenue, or exhibitions. Unknown fields stay
  `null` / “Not publicly available”. Keep stable ids/slugs so links keep working.
- Do not contact companies, do not scrape the reference sites, do not copy
  Inter-Fair or fr-registre-commercial.com text, trademarks, or design.

## Stack (do not change major versions casually)
React 18 + TypeScript + Vite 5 + React Router 6. Plain CSS design system
(tokens in `src/index.css` — no Tailwind). Lucide React icons only.
Fonts: Fontsource Manrope + Inter, **Latin subsets only**.
SEO: react-helmet-async (per-route title/description/canonical/OG/JSON-LD,
client + prerender). Motion: `motion` (framer-motion successor) for subtle
fade only, always respecting `prefers-reduced-motion`.
Tests: Vitest + React Testing Library (unit), Playwright + @axe-core/playwright
(e2e), Lighthouse 12 (see `docs/lighthouse/`). ESLint + Prettier.
Data tooling: Python collector in `tools/collector/` (read-only checker;
never writes to `data/companies.json`).

## Commands (release gate — all must pass)
```bash
npm ci
npm run data:validate
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
```
`npm run build` uses the fixed base `/connecting/` (see `vite.config.ts`)
and runs `scripts/prerender.mjs` after `vite build` (see Routing).
E2E runs against the production build via `scripts/serve-dist.mjs`, a static
server that mimics GitHub Pages (mounts `dist` at `/connecting/`, serves
prerendered route files with 200, serves `404.html` with 404 on a miss).
Never “verify” with `vite dev` or `vite preview` alone — their fallback
hides routing bugs. Screenshots:
`node scripts/capture-screenshots.mjs` → `docs/screenshots/`; inspect them
visually before release. Lighthouse: run against the local `serve-dist`
server (see `docs/qa-report.md`); desktop preset and default mobile
emulation both; report real scores, never claim a score you did not run.

## Deployment (one active path)
GitHub Pages via Actions — see `docs/deployment.md`. Workflow:
`.github/workflows/deploy.yml`. Two jobs: `quality` (lint, typecheck,
data validation, unit tests, production build, Playwright e2e) must pass
before `deploy` runs; `deploy` only uploads the built `dist/`. A push to
`main` deploys. Environment `github-pages` is set to No restriction. The
`gh-pages` branch is an inactive fallback — do not activate it and do not
delete it without owner approval. Workflow files cannot be pushed via the
Muse GitHub connector API (403); if one needs changing, use an explicitly
authorized browser step.

## Routing + prerendering (SSG — V4)
BrowserRouter with `basename={import.meta.env.BASE_URL}` on the client;
`src/entry-server.tsx` + `scripts/prerender.mjs` render every route to a
real HTML file at build time (`dist/index.html`, `dist/about/index.html`,
`dist/companies/<slug>/index.html`, `dist/404.html`). Every valid profile
returns a genuine HTTP 200 on Pages. The V3 limitation (deep links served
`404.html` with a 404 status) is fixed and must not regress: the
parameterized Playwright profile test asserts `response.status() === 200`
for all ten, and a dedicated test asserts the company name is present in
the raw served HTML (not only after JS runs). `main.tsx` uses
`hydrateRoot` (not `createRoot`) so the prerendered HTML is hydrated.
`serve-dist.mjs` maps extensionless deep links to their `index.html`
(directory check included) — do not reintroduce an SPA fallback.

## SEO (V4)
Per-route metadata lives in `src/lib/seo.ts` (`routeMeta` / `notFoundMeta`)
and is rendered by `src/components/RouteMeta.tsx` (react-helmet-async):
title, description, canonical, Open Graph, Twitter card, JSON-LD
(`ItemList` on home, `Organization` on profiles). `public/sitemap.xml`
lists all 12 URLs; `public/robots.txt` points at it. When a route is
added, add its meta, its sitemap entry, and its e2e assertion.

## Data rules
- Edit only `data/companies.json`, then run `npm run data:validate`.
- Every company: 2–3 sources with URL, publisher, accessed date, and the
  fields each source supports. One source may be `http://` (Remedica privacy
  policy is http-only) — do not “fix” a source URL by guessing https.
- Petrolina founded year is honestly `null` (1959 vs 1961 conflict).

## Design rules
See `docs/design-system.md`. Tokens: ink `#10243B`, accent `#087F83`,
canvas `#F7F9FB`, surface `#FFFFFF`, muted `#526477`, border `#DDE5EA`,
warm `#B58B51` (decorative only). No gradient hero headings, no pill-storm,
no fake metrics, no stock photos, no company logos. Keep copy factual and
concise. Respect `prefers-reduced-motion`.

## Git safety
Never force-push, never delete branches, never switch visibility, never
commit secrets. Work on `main` only when the owner authorised a direct push
(this project does); otherwise use a branch. Verify the diff before pushing.
