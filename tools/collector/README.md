# Data-collection engine (Python)

Automated, read-only checker for the Connecting dataset. See
`docs/migration-supabase.md` for the full Supabase migration plan this
engine is designed to feed.

## Run
```bash
pip install -r tools/collector/requirements.txt
python3 tools/collector/collector.py --check-only
```
- Checks every website + source URL in `data/companies.json` (status,
  final URL, title, content hash).
- Compares with `last-run.json` and writes a dated report to
  `tools/collector/reports/`.
- `--propose` additionally writes `proposals.json` with observed changes.

## Safety
- Never writes to `data/companies.json`. A human reviews every proposal.
- 403/429 responses are reported as bot blocks, not dead links — the
  sites are live; their firewalls reject datacentre requests.
