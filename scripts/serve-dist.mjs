// Static server that mirrors GitHub Pages behaviour for the built site:
// dist is mounted at /connecting/; a path with no matching file is served
// with dist/404.html (status 404), exactly as Pages serves its 404 page.
// No SPA fallback that hides routing bugs. Usage: node scripts/serve-dist.mjs [port]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const port = Number(process.argv[2] ?? 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://127.0.0.1:${port}`);
  let pathname = decodeURIComponent(url.pathname);
  if (!pathname.startsWith("/connecting")) {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found — this server only serves /connecting/");
    return;
  }
  let rel = pathname.slice("/connecting".length) || "/";
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.join(dist, rel);
  if (file.startsWith(dist) && existsSync(file) && !file.endsWith("404.html")) {
    res.writeHead(200, { "content-type": MIME[path.extname(file)] ?? "application/octet-stream" });
    res.end(await readFile(file));
    return;
  }
  // Pages fallback: serve 404.html (which is a copy of index.html) for deep links.
  res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
  res.end(await readFile(path.join(dist, "404.html")));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Serving dist at http://127.0.0.1:${port}/connecting/`);
});
