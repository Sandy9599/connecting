# AGENTS.md — Connecting (permanent engineering & design standard)

Playbook V3 (29 Nov 2026). This file is the standing instruction for any
agent working in this repository. Follow it; do not improvise around it.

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
Tests: Vitest + React Testing Library (unit), Playwright + @axe-core/playwright
(e2e). ESLint + Prettier.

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
`npm run build` uses the fixed base `/connecting/` (see `vite.config.ts`).
E2E runs against the production build via `scripts/serve-dist.mjs`, a static
server that mimics GitHub Pages (mounts `dist` at `/connecting/`, serves
`404.html` on a miss). Never “verify” with `vite dev` or `vite preview` alone
— their fallback hides routing bugs. Screenshots:
`node scripts/capture-screenshots.mjs` → `docs/screenshots/`; inspect them
visually before release.

## Deployment (one active path)
GitHub Pages via Actions — see `docs/deployment.md`. Workflow:
`.github/workflows/deploy.yml` (push to `main` deploys). Environment
`github-pages` is set to No restriction. The `gh-pages` branch is an inactive
fallback — do not activate it and do not delete it without owner approval.
Workflow files cannot be pushed via the Muse GitHub connector API (403);
if one needs changing, use an explicitly authorized browser step.

## Routing (proven — do not switch for style)
BrowserRouter with `basename={import.meta.env.BASE_URL}` + `dist/404.html`
copied from `index.html`. Deep links return HTTP 404 status with the correct
content on Pages (documented limitation). The regression test is the
parameterized Playwright profile test (direct link + refresh for all ten).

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
