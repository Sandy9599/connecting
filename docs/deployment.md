# Connecting — Deployment

## Canonical deployment (the only active path)
- **Host:** GitHub Pages, project site `https://sandy9599.github.io/connecting/`
- **Source:** GitHub Actions (Settings → Pages → Source: GitHub Actions).
- **Workflow:** `.github/workflows/deploy.yml` — on push to `main` or manual
  dispatch; Node 20; two jobs. `quality` runs, in order: `npm ci`,
  `npm run data:validate`, `npm run lint`, `npm run typecheck`,
  `npm run test:unit`, `npm run build` (vite build + prerender),
  `npx playwright install --with-deps chromium`, `npm run test:e2e`, then
  `actions/upload-pages-artifact@v3` (path `dist`) — only if every gate
  passed. `deploy` (`needs: quality`) runs `actions/deploy-pages@v4`.
  Permissions: `contents: read`, `pages: write`, `id-token: write`.
  Concurrency group `pages`, no cancel-in-progress. A failing gate blocks
  the deploy; the run shows which step failed.
- **Environment:** `github-pages`, deployment branches set to **No restriction**
  (main was initially blocked by environment protection rules; fixed 29 Nov
  2026 via Settings → Environments).
- **Base path:** fixed in `vite.config.ts` as `base: "/connecting/"`, so
  `npm run build` always produces the deployable artifact. The router uses
  `BrowserRouter basename={import.meta.env.BASE_URL}`.

## Routing strategy (V4 — static pre-rendering / SSG)
`src/entry-server.tsx` + `scripts/prerender.mjs` render every route to a
real HTML file at build time: `dist/index.html`, `dist/about/index.html`,
`dist/companies/<slug>/index.html` (all ten), and `dist/404.html` (the
not-found page). GitHub Pages therefore serves each valid profile with a
genuine HTTP 200 and its full content in the HTML — no JavaScript needed
to see it. The client uses `hydrateRoot` (see `src/main.tsx`) and
BrowserRouter with `basename={import.meta.env.BASE_URL}` for navigation
after load. Unknown paths still serve `dist/404.html` with a 404 status.
Verified locally by the Playwright regression suite against
`scripts/serve-dist.mjs`, which maps extensionless deep links to their
`index.html` (directory check included) and serves `404.html` only on a
real miss — no SPA fallback. The V3 limitation (deep links returned 404
status with correct content) is fixed; the e2e suite asserts
`response.status() === 200` for all ten profiles. Hash routing was
considered and rejected: clean URLs are preferable and now fully served.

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
