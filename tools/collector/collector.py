#!/usr/bin/env python3
"""Connecting — automated data-collection engine (read-only by default).

Checks every company website and source URL in data/companies.json:
status code, final URL after redirects, page title and a content hash.
Compares with tools/collector/last-run.json and writes a dated report to
tools/collector/reports/.

Usage:
    python3 tools/collector/collector.py --check-only   # default, safe
    python3 tools/collector/collector.py --propose      # also writes proposals.json
                                                        # (observed changes only;
                                                        # a human applies them)

It NEVER writes to data/companies.json. Nothing is auto-applied.
Requires: requests, beautifulsoup4 (see requirements.txt).
"""
import argparse
import hashlib
import json
import sys
from datetime import date
from pathlib import Path

import requests
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "data" / "companies.json"
STATE = Path(__file__).parent / "last-run.json"
REPORTS = Path(__file__).parent / "reports"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
    )
}


def check(url: str) -> dict:
    try:
        r = requests.get(url, headers=HEADERS, timeout=20, allow_redirects=True)
        soup = BeautifulSoup(r.text, "html.parser")
        title = (soup.title.string or "").strip() if soup.title else ""
        return {
            "status": r.status_code,
            "final_url": r.url,
            "title": title[:200],
            "sha256": hashlib.sha256(r.content).hexdigest()[:16],
        }
    except requests.RequestException as exc:
        return {"status": 0, "final_url": url, "title": "", "sha256": "", "error": str(exc)}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check-only", action="store_true", default=True)
    ap.add_argument("--propose", action="store_true")
    args = ap.parse_args()

    companies = json.loads(DATA.read_text())
    previous = json.loads(STATE.read_text()) if STATE.exists() else {}
    results: dict[str, dict] = {}
    changes: list[dict] = []

    for company in companies:
        targets = [("website", company.get("website"))] + [
            (f"source:{s.get('publisher', 'source')}", s["url"])
            for s in company.get("sources", [])
        ]
        for kind, url in targets:
            if not url:
                continue
            key = f"{company['slug']}|{kind}|{url}"
            result = check(url)
            results[key] = result
            prev = previous.get(key, {})
            if prev and (
                prev.get("status") != result["status"]
                or prev.get("final_url") != result["final_url"]
                or prev.get("sha256") != result["sha256"]
            ):
                changes.append({"key": key, "was": prev, "now": result})

    today = date.today().isoformat()
    REPORTS.mkdir(exist_ok=True)
    ok = sum(1 for r in results.values() if r["status"] == 200)
    blocked = sum(1 for r in results.values() if r["status"] in (403, 429))
    failed = sum(1 for r in results.values() if r["status"] not in (200, 403, 429))
    lines = [
        f"# Link check — {today}",
        "",
        f"Checked {len(results)} URLs: {ok} × 200, {blocked} × 403/429 (bot block, not dead), "
        f"{failed} × failed/other.",
        "",
        "## Changes since last run",
        "",
    ]
    if changes:
        for c in changes:
            lines.append(f"- `{c['key']}`: {c['was'].get('status')} → {c['now'].get('status')}")
    else:
        lines.append("No status, redirect or content-hash changes since the last run.")
    lines += ["", "## Full results", ""]
    for key, r in sorted(results.items()):
        lines.append(f"- {r['status']} {r['final_url']} — {key.split('|')[0]}")
    (REPORTS / f"{today}.md").write_text("\n".join(lines) + "\n")

    if args.propose:
        (Path(__file__).parent / "proposals.json").write_text(
            json.dumps({"date": today, "changes": changes}, indent=2)
        )

    STATE.write_text(json.dumps(results, indent=2))
    print(f"{len(results)} URLs checked: {ok} OK, {blocked} blocked, {failed} failed; "
          f"{len(changes)} changes. Report: tools/collector/reports/{today}.md")
    return 0


if __name__ == "__main__":
    sys.exit(main())
