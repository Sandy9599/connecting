// Static pre-rendering (SSG): renders every route to a real HTML file so
// GitHub Pages returns a genuine HTTP 200 for each company profile, About
// and the homepage — no client-side render required to see the content.
// Runs after `vite build` as part of `npm run build`.
// Usage: node scripts/prerender.mjs
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const routes = [
  "/",
  "/about",
  ...JSON.parse(await readFile(path.join(root, "data", "companies.json"), "utf-8"))
    .map((c) => `/companies/${c.slug}`),
];
const notFoundRoute = "/no-such-company";

const vite = await createServer({ root, server: { middlewareMode: true }, appType: "custom" });
try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const template = await readFile(path.join(dist, "index.html"), "utf-8");

  const writeRoute = async (route, outFile) => {
    const { html, helmet } = render(`/connecting${route === "/" ? "/" : route}`);
    let page = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    page = page.replace(/<title>.*?<\/title>/, helmet);
    await mkdir(path.dirname(outFile), { recursive: true });
    await writeFile(outFile, page);
    console.log("prerendered", route, "->", path.relative(dist, outFile));
  };

  for (const route of routes) {
    const outFile =
      route === "/"
        ? path.join(dist, "index.html")
        : path.join(dist, route.slice(1), "index.html");
    await writeRoute(route, outFile);
  }
  await writeRoute(notFoundRoute, path.join(dist, "404.html"));
} finally {
  await vite.close();
}
