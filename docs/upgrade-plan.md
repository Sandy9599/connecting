# Connecting — Upgrade Plan (Playbook V3, 29 Nov 2026)

## Baseline (verified 29 Nov 2026, before redesign)
- Repo: `Sandy9599/connecting`, branch `main`, HEAD `214910d` ("Fix Pages routing…"). A `gh-pages` branch exists from an earlier fallback; it is **not** used for deployment and is left untouched (owner decision pending).
- Stack: React 18.3.1, React Router 6.28, TypeScript 5.6.3, Vite 5.4.11, Node 24.22.1 locally, Node 20 in CI. No UI framework, no tests, single-file `src/App.tsx` (~150 lines) + plain CSS.
- Data: `data/companies.json` — exactly 10 companies, unique ids/slugs, validate passes, build passes.
- Live: https://sandy9599.github.io/connecting/ — verified rendering 29 Nov (home lists 10, Louis plc profile + About render). Routing: BrowserRouter with `basename={import.meta.env.BASE_URL}` + `dist/404.html` copied from `index.html` (GitHub Pages serves 404.html for unknown paths, so deep links render). This passed genuine production tests, so per Playbook §8.1 the router is **kept**, not switched to hash routing; a regression test proves it against a static server that mimics Pages (serves 404.html on miss).

## Acceptance criteria
- Exactly 10 companies, same ids/slugs, same verified facts; `npm run data:validate` passes.
- Home, all 10 profiles (direct link + refresh), About, and an unknown slug all render correctly at the `/connecting/` base, locally (static server, no dev fallback) and live.
- Premium editorial design per §5: Manrope display + Inter body (Fontsource, self-hosted), ink/teal/canvas tokens, 3/2/1-col grid, profile 2/3 + 1/3 layout, Lucide icons only, no search/filters/payments/accounts.
- Release gate green: `npm ci`, `data:validate`, `lint`, `typecheck`, `test:unit`, `build`, `test:e2e` (incl. axe, mobile 360/390, tablet/desktop, reduced motion).
- Screenshots inspected visually (desktop + mobile home/profile/About) and iterated.
- Docs: design-system.md, deployment.md, qa-report.md, README, repo-root AGENTS.md. No new paid services, no secrets, no branch deletions, no force-push.

## Assumptions and risks
- GitHub push via the Muse connector uses the linked Sandy9599 account; workflow files cannot be pushed via that API (403, known) — the deploy workflow already exists in the repo, so no workflow-file change is needed. If one becomes needed, it goes via an authorized browser step, not a workaround.
- Playwright browser install may need system libraries; if unavailable, e2e runs in CI-equivalent local Chromium via `npx playwright install chromium --with-deps` fallback is documented, not faked.
- Fonts are self-hosted via Fontsource to avoid remote font dependency.

## Work order
1. Baseline + plan (this file) + reference audit of fr-registre-commercial.com.
2. Design system: tokens, typography, components (`src/components/`, `src/pages/`, `src/lib/`), keeping `data/companies.json` untouched.
3. Tests: Vitest unit (data + rendering), Playwright e2e against a Pages-mimicking static server, axe checks.
4. Release gate, screenshots, visual iteration, docs, AGENTS.md.
5. Push to main (connector), watch Pages workflow, verify live (all 10 profiles), report.
