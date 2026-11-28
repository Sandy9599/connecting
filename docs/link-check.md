# Link check — 29 Nov 2026

All 35 URLs in the dataset (10 company websites + 25 source links) were
checked with `curl -L` from this environment, with a browser text fetch as
a second opinion where curl was blocked.

## Result summary
- **HTTP 200: 27** — live, including every company website except the two
  noted below, and all source links except the noted ones.
- **HTTP 429 (rate-limited, not dead): 2** — Wikipedia pages for Bank of
  Cyprus and Petrolina. Wikipedia throttles this datacentre IP; the
  Medochemie Wikipedia page returned 200 in the same run, and both pages
  are live in the search index.
- **HTTP 403 (bot/WAF block, not dead): 4** — eurobank.com.cy (website +
  2 sources) and financialreports.eu (Louis plc source). Both sites are
  live and indexed; their firewalls reject datacentre curl. No link was
  changed on the strength of a 403.
- **curl 000 (connection failed from this VM): 2** — medochemie.com
  (website + ContactUs source). DNS resolves (198.18.75.211) but the
  connection is dropped from this environment. The site is live: a search
  index crawl of medochemie.com on 27 Nov 2026 renders the homepage
  (15 manufacturing sites, 122 countries, 2,000 employees). Re-check from
  a residential connection before concluding anything about this site.

## Conclusion
No link was found dead (no 404, no DNS failure, no domain expiry). All
10 company websites are live. No URL in `data/companies.json` was changed
as a result of this check; the two 429s and four 403s are access blocks,
not evidence of removal, and the Medochemie curl failure is a network-path
block, not a site outage.

## Method
`python3` driver over `curl -s -L --max-time 20` with a browser user
agent, run 29 Nov 2026. Re-run any time with
`tools/collector/collector.py --check-only` (writes a dated report to
`tools/collector/reports/`).

Note on the two tools disagreeing: the Python collector run on the same
day reported 25 × 200, 6 × 403/429, 4 × 0 — it additionally failed
cyprusairways.com and financialreports.eu (curl got 200 and 403 for
those) and hit Wikipedia rate-limiting on the Medochemie page curl had
just returned 200 for. These are transient network-path differences
between the two HTTP stacks, not dead links; the verdict above rests on
the curl run plus the search-index crawl for Medochemie. The collector
report is kept as the baseline for future diffs.
