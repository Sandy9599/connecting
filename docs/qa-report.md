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
