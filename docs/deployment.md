# Connecting — Deployment

## Canonical deployment (the only active path)
- **Host:** GitHub Pages, project site `https://sandy9599.github.io/connecting/`
- **Source:** GitHub Actions (Settings → Pages → Source: GitHub Actions).
- **Workflow:** `.github/workflows/deploy.yml` — on push to `main` or manual
  dispatch; Node 20; `npm ci`; `npm run data:validate`; `tsc -b`;
  `vite build --base=/connecting/`; `cp dist/index.html dist/404.html`;
  `actions/configure-pages@v5`, `upload-pages-artifact@v3` (path `dist`),
  `deploy-pages@v4`. Permissions: `contents: read`, `pages: write`,
  `id-token: write`. Concurrency group `pages`, no cancel-in-progress.
- **Environment:** `github-pages`, deployment branches set to **No restriction**
  (main was initially blocked by environment protection rules; fixed 29 Nov
  2026 via Settings → Environments).
- **Base path:** fixed in `vite.config.ts` as `base: "/connecting/"`, so
  `npm run build` always produces the deployable artifact. The router uses
  `BrowserRouter basename={import.meta.env.BASE_URL}`.

## Routing strategy (chosen and proven)
BrowserRouter + basename + `dist/404.html` (a copy of `index.html`).
GitHub Pages serves `404.html` for unknown paths, so a direct deep link such
as `/connecting/companies/louis-plc` loads the app, which then renders the
right profile. This was verified live for a profile, and locally by the
Playwright regression suite against `scripts/serve-dist.mjs`, a static server
that mimics Pages (mounts `dist` at `/connecting/`, serves `404.html` on a
miss, no SPA fallback). Hash routing was considered and rejected: the current
approach already passes genuine production tests, and clean URLs are
preferable. Limitation: a deep link returns HTTP 404 status with the correct
content (Pages behaviour) — documented, not hidden.

## The `gh-pages` branch
Created 29 Nov 2026 as a fallback while the Actions path was being fixed. It
is **not** used for deployment and must stay inactive. Do not delete it
without the owner's approval (Playbook §8.2).

## Rollback
Revert the offending commit on `main` (or push a fix); the workflow redeploys
automatically. The previous successful run's artifact is visible under
Actions → Deploy to GitHub Pages.

## Workflow-file permissions
The Muse GitHub connector cannot create/modify `.github/workflows/` files
(403, known). The workflow already exists in the repo; if it ever needs
changing, use an explicitly authorized browser step with the owner, do not
work around the restriction with another account or interface.
