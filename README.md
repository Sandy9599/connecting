# Connecting — Cyprus Business Directory Prototype

A small, functional directory of **10 featured companies in Cyprus**, built as a prototype. No search, no accounts, no paid services.

## Run it

```bash
npm install
npm run data:validate
npm run dev        # local preview (served at /connecting/)
npm run build      # production build (base /connecting/ — the deployable artifact)
npm run lint && npm run typecheck
npm run test:unit  # Vitest + React Testing Library
npm run test:e2e   # Playwright against the production build (see below)
```

Live site: https://sandy9599.github.io/connecting/ (GitHub Pages, deployed
by Actions from `main` — see `docs/deployment.md`). Deployment is gated:
lint, typecheck, data validation, unit tests, the production build and
Playwright e2e must all pass before the deploy job runs.

E2E tests rebuild and serve `dist` with `scripts/serve-dist.mjs`, a static
server that mimics GitHub Pages (mounts at `/connecting/`, serves
prerendered route files with 200, serves `404.html` on a miss). They do
**not** use `vite dev`/`preview`, whose fallback would hide routing bugs.

The build pre-renders every route to static HTML (`scripts/prerender.mjs`),
so each company profile returns a genuine HTTP 200 with its content in the
HTML, plus per-route SEO metadata, `sitemap.xml` and `robots.txt`.
Lighthouse reports live in `docs/lighthouse/`; the link check in
`docs/link-check.md`; the Supabase migration plan and the Python
data-collection engine in `docs/migration-supabase.md` and
`tools/collector/`.

The list and every company profile are driven by one canonical dataset: `data/companies.json`. Nothing is hardcoded in the pages.

Repository: https://github.com/Sandy9599/connecting (public; created 29 Nov 2026 under Sandy9599, at the owner's confirmation — the GitHub connection is SandeepProjects, the browser sign-in used was Sandy9599).

## Project structure

```text
connecting/
  README.md
  AGENTS.md            # Permanent engineering & design standard for this repo
  docs/
    upgrade-plan.md      # V3 plan, baseline, acceptance criteria
    design-system.md     # Tokens, typography, components, deliberate non-choices
    deployment.md        # Pages/Actions setup, routing strategy, rollback
    interfair-audit.md   # Inter-Fair audit — first text-fetch attempt was blocked, then all five pages were verified live in a browser on 2026-11-29; see the addendum in the file
    commercial-register-audit.md  # fr-registre-commercial.com reference audit
    data-sources.md      # Source register, selection decisions, known gaps
    data-collection.md   # How the data was collected and how to update it
    qa-report.md         # Test report (V3 + V4 release gates, Lighthouse)
    link-check.md        # External-link verification (29 Nov 2026)
    migration-supabase.md  # Supabase migration plan (plan only, not executed)
    lighthouse/          # Lighthouse JSON reports (desktop + mobile)
    screenshots/         # Mandatory visual-review screenshots
  tools/
    collector/           # Python data-collection engine (read-only checker)
  data/
    companies.json       # Canonical dataset — exactly 10 companies
  scripts/
    validate-data.mjs    # Schema/count/slug/source validation (npm run data:validate)
    serve-dist.mjs       # Pages-mimicking static server for e2e + screenshots
    capture-screenshots.mjs  # Visual-review screenshots
  src/
    lib/companies.ts     # Types, canonical data, helpers (getCompany, related, initials)
    components/          # BrandMark, SiteHeader/Footer, Hero, CompanyCard, CompanyFacts
    pages/               # Home, CompanyProfile, About, NotFound
  tests/
    unit/                # Vitest: dataset + rendering/routing
    e2e/                 # Playwright: all 10 profiles, direct links, refresh, axe, mobile
  package.json
```

## The 10 companies (alphabetical, checked 2026-11-29)

Bank of Cyprus · CPO Group · Cyprus Airways · Eurobank Limited · Logicom Public Ltd · Louis plc · Medochemie Ltd · Petrolina (Holdings) Public Limited · Remedica Ltd · Vassiliko Cement Works Public Company Ltd

Hellenic Bank and Eurobank Cyprus are counted once, as Eurobank Limited — they merged on 1 September 2025. No exhibitions are claimed for any company: no dated trade-fair participation evidence was located in the sources consulted.

## Design

Original premium B2B editorial style: ink `#10243B`, teal `#087F83`,
canvas `#F7F9FB`, muted slate `#526477`, warm accent `#B58B51` (decorative
only). Manrope display + Inter body, self-hosted via Fontsource (Latin
subsets). Original wordmark/node emblem, monograms and Lucide sector icons
only — no copied logos, branding, images or text from Inter-Fair. Full
design system: `docs/design-system.md`.

## Costs

£0 in mandatory paid services for the prototype. Research used free official sources only; nothing was purchased and no company was contacted.

## Correction channel

No correction channel is configured yet. Corrections are handled by the project owner; see `/about` in the app.
