import React from "react";
import { renderToString } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

/**
 * Server entry used only by scripts/prerender.mjs. Renders one route to an
 * HTML string and returns the helmet head tags collected during the render.
 * `url` is the full path including the /connecting base.
 */
export function render(url: string): { html: string; helmet: string } {
  const helmetContext: Record<string, unknown> = {};
  const html = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url} basename="/connecting/">
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>,
  );
  const helmet = helmetContext.helmet as {
    title: { toString: () => string };
    meta: { toString: () => string };
    link: { toString: () => string };
    script: { toString: () => string };
  };
  return {
    html,
    helmet: [
      helmet.title.toString(),
      helmet.meta.toString(),
      helmet.link.toString(),
      helmet.script.toString(),
    ].join("\n"),
  };
}
