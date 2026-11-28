import { RouteMeta } from "../components/RouteMeta";
import { routeMeta } from "../lib/seo";

export function About() {
  return (
    <article className="detail-page">
      <RouteMeta meta={routeMeta("/about")!} />
      <p className="eyebrow">About</p>
      <h1>About Connecting</h1>
      <p className="lede">
        Connecting is an independent prototype directory of 10 featured
        companies in Cyprus, presented alphabetically — not a ranking. It is
        not an official exhibition organiser or an affiliated directory.
      </p>

      <h2>How the ten were selected</h2>
      <p>
        Established, currently operating companies with a substantive presence
        in Cyprus, across several industries. Hellenic Bank and Eurobank Cyprus
        are counted once, as Eurobank Limited, after their merger on 1
        September 2025.
      </p>

      <h2>Where the information came from</h2>
      <p>
        Each company was checked on 29 November 2026 against its official
        website or publication and a second authoritative source (regulator or
        market announcement, industry association, registry mirror, or
        Wikipedia as a cross-check). Every company has 2–3 cited sources.
        Unknown fields are shown as “Not publicly available” — never invented.
      </p>

      <h2>How often it is checked</h2>
      <p>
        This prototype was checked on 29 November 2026. There is no scheduled
        re-check in this version; updates are manual, by editing{" "}
        <code>data/companies.json</code> and running{" "}
        <code>npm run data:validate</code>.
      </p>

      <h2>Report a correction</h2>
      <p>
        No correction channel is configured yet. Corrections are handled by
        the project owner.
      </p>

      <h2>Reference audits</h2>
      <p>
        Two public reference sites were audited for workflow inspiration only
        — neither is a data source, and nothing was copied from either. The
        Inter-Fair audit is in <code>docs/interfair-audit.md</code> (first
        blocked to text-fetch tools, then verified live in a browser on 29
        November 2026, including broken Register / Login links). The French
        commercial register audit is in{" "}
        <code>docs/commercial-register-audit.md</code>.
      </p>
    </article>
  );
}
