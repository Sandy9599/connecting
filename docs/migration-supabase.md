# Migration plan — static JSON → Supabase PostgreSQL

**Status: plan only. No migration has been executed, no Supabase project
exists, no data has moved, and no paid service is involved.** The site
keeps reading `data/companies.json` until the owner approves this plan and
each step below.

## Why (and why not yet)
- JSON is the right store for 10 curated companies: it is versioned,
  reviewable in a diff, and the validator enforces the schema.
- PostgreSQL becomes worth it only if the directory grows (more companies,
  editorial workflow, correction submissions, audit history). Until then
  this plan is a design, not a commitment.

## Target schema (Supabase Postgres, `public` schema)
```sql
create table companies (
  id            text primary key,              -- stable, e.g. 'louis-plc'
  slug          text unique not null,
  display_name  text not null,
  legal_name    text,
  sector        text not null,
  city          text,
  country       text not null default 'Cyprus',
  founded_year  integer,                       -- null = unknown (Petrolina)
  registration_number text,
  registration_status text,
  website       text,
  short_description text not null,             -- 50–100 words, enforced by check
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint short_description_words check (
    array_length(regexp_split_to_array(trim(short_description), '\s+'), 1) between 50 and 100)
);
create table company_sources (
  id           bigint generated always as identity primary key,
  company_id   text not null references companies(id) on delete cascade,
  url          text not null,
  publisher    text not null,
  accessed     date not null,
  supports     text[] not null default '{}',   -- fields this source supports
  unique (company_id, url)
);
create table company_exhibitions (
  id           bigint generated always as identity primary key,
  company_id   text not null references companies(id) on delete cascade,
  name         text not null,
  year         integer,
  url          text
);
create table company_products (
  company_id   text not null references companies(id) on delete cascade,
  product      text not null,
  primary key (company_id, product)
);
create table data_changes (           -- audit log, append-only
  id           bigint generated always as identity primary key,
  company_id   text,
  changed_by   text not null,
  change       jsonb not null,         -- {field, old, new}
  changed_at   timestamptz not null default now()
);
```

## Row Level Security (RLS)
- `companies`, `company_sources`, `company_exhibitions`,
  `company_products`: `select` allowed for `anon` (public read, matches
  today's public site); `insert/update/delete` only for `authenticated`
  role in an `editors` group.
- `data_changes`: `insert` for editors; `select` for editors only.
- The public site never uses the service key in the browser. The build
  reads via the anon key at build time (prerender) — exactly like today's
  JSON read — so no runtime database dependency is added to the page.

## Migration steps (in order, each reversible)
1. **Create the Supabase project** (free tier) and apply the schema above
   as a migration file (`supabase/migrations/0001_init.sql`).
2. **Seed from JSON**: `tools/collector/seed_supabase.py` (to be written
   at migration time) reads `data/companies.json` and upserts rows;
   verify with `select count(*) from companies` = 10 and a full diff
   against the JSON (same script reports mismatches).
3. **Dual-read shadow phase**: the prerender script reads Supabase and
   compares the rendered dataset with `data/companies.json`; deploy only
   when the diff is empty for 7 days.
4. **Cutover**: prerender reads Supabase; JSON stays in the repo as the
   frozen fallback and the seed source. Keep `npm run data:validate`
   working by exporting Supabase → JSON in CI and validating the export.
5. **Rollback**: point the prerender back at `data/companies.json` — one
   config line; the site never depends on the database at runtime.

## Automated data-collection engine (Python)
`tools/collector/` (in this repo, runnable now, read-only against the
live site data):
- `collector.py --check-only` — re-checks every website + source URL
  (status, final URL, title, content hash), compares with
  `last-run.json`, writes a dated report to `tools/collector/reports/`.
  It never writes to `data/companies.json`.
- `collector.py --propose` — additionally writes a `proposals.json`
  (new/changed facts it observed, with the source snippet). A human
  reviews and applies each proposal; nothing is auto-applied.
- Future (post-migration): the collector writes proposals to a
  `proposals` table and an editor approves them in the Supabase
  dashboard; approved proposals land in `companies` and append a row to
  `data_changes`.
- Scheduling: GitHub Actions, weekly, `on: schedule` (cron), with the
  report committed as a file — no secrets needed for `--check-only`.

## Cost
Supabase free tier covers this dataset (10 rows, trivial traffic). No paid
plan is approved or needed. If usage ever approached free-tier limits, the
owner decides before any upgrade.
