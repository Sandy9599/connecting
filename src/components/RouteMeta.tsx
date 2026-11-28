import { Helmet } from "react-helmet-async";
import type { RouteMeta } from "../lib/seo";

/** Per-route SEO head tags (client) — the same meta is baked into the
 *  prerendered HTML by scripts/prerender.mjs for the server render. */
export function RouteMeta({ meta }: { meta: RouteMeta }) {
  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={meta.canonical} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.canonical} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <script type="application/ld+json">{JSON.stringify(meta.jsonLd)}</script>
    </Helmet>
  );
}
