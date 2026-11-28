# Connecting — Data Collection

**Checked:** 2026-11-29. **Dataset:** `../data/companies.json` (10 companies).

## Method

1. Candidates were taken from the brief's starting list and verified live, one by one, against each company's official website / publication first, then a second authoritative source (regulator or market announcement, industry association, registry mirror, or Wikipedia CC BY-SA as a cross-check).
2. Each record was written in original wording (50–100 word summary), with unknown fields left `null` — never invented.
3. The dataset was validated with `node scripts/validate-data.mjs` (exactly 10 records, unique ids/slugs, all Cyprus, 2+ sources each, summaries in range). It passes.

## Selection decisions

- Hellenic Bank + Eurobank Cyprus counted once as Eurobank Limited (merged 1 Sep 2025, Hellenic brand discontinued).
- Photos Photiades Group not selected — the ten slots were filled by verified candidates.
- No exhibitions listed for any company — no dated evidence was located.

## Updating the data

To update a company, edit its record in `data/companies.json`, update its `sources` (URL, publisher, `accessed_at`, fields supported) and `last_checked_at`, then run `npm run data:validate`. Do not edit the rendered pages directly — list and profile views derive from this file. A manual research pass is the intended update method for ten companies; there is no scheduled job and no scraping.

## Known gaps

See `data-sources.md`: registration status verified only for CPO Group (Active); founded year null for Eurobank Limited (2025 merger) and Petrolina (conflicting 1959 vs 1961 sources); generic email/phone included only where an official source publishes them.
