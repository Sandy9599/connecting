# Connecting — Cyprus Business Directory Prototype

A small, functional directory of **10 featured companies in Cyprus**, built as a prototype. No search, no accounts, no paid services.

## Run it

```bash
npm install
npm run data:validate
npm run dev        # local preview
npm run build      # production build
```

The list and every company profile are driven by one canonical dataset: `data/companies.json`. Nothing is hardcoded in the pages.

Repository: https://github.com/Sandy9599/connecting (public; created 29 Nov 2026 under Sandy9599, at the owner's confirmation — the GitHub connection is SandeepProjects, the browser sign-in used was Sandy9599).

## Project structure

```text
connecting/
  README.md
  docs/
    interfair-audit.md   # Inter-Fair audit — first text-fetch attempt was blocked, then all five pages were verified live in a browser on 2026-11-29; see the addendum in the file
    data-sources.md      # Source register, selection decisions, known gaps
    data-collection.md   # How the data was collected and how to update it
    qa-report.md         # Test report
  data/
    companies.json       # Canonical dataset — exactly 10 companies
  scripts/
    validate-data.mjs    # Schema/count/slug/source validation (npm run data:validate)
  src/                   # React + TypeScript + Vite app (homepage, /companies/:slug, /about)
  package.json
```

## The 10 companies (alphabetical, checked 2026-11-29)

Bank of Cyprus · CPO Group · Cyprus Airways · Eurobank Limited · Logicom Public Ltd · Louis plc · Medochemie Ltd · Petrolina (Holdings) Public Limited · Remedica Ltd · Vassiliko Cement Works Public Company Ltd

Hellenic Bank and Eurobank Cyprus are counted once, as Eurobank Limited — they merged on 1 September 2025. No exhibitions are claimed for any company: no dated trade-fair participation evidence was located in the sources consulted.

## Design

Original premium B2B editorial style: deep navy `#14283F`, teal `#087F83`, off-white `#F7F9FB`, muted slate `#526477`. Original initials/industry icons only — no copied logos, branding, images or text from Inter-Fair.

## Costs

£0 in mandatory paid services for the prototype. Research used free official sources only; nothing was purchased and no company was contacted.

## Correction channel

No correction channel is configured yet. Corrections are handled by the project owner; see `/about` in the app.
