// Connecting — validate data/companies.json
// Usage: node scripts/validate-data.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const data = JSON.parse(readFileSync(path.join(root, "data", "companies.json"), "utf8"));
const errors = [];
const fail = (m) => errors.push(m);

if (!Array.isArray(data)) fail("dataset is not an array");
if (data.length !== 10) fail(`expected exactly 10 companies, got ${data.length}`);

const ids = new Set(), slugs = new Set(), legal = new Set();
const required = ["id","slug","display_name","sector","country","short_description","description","products_services","exhibitions","sources","last_checked_at","publication_status"];
for (const c of data) {
  for (const f of required) if (!(f in c)) fail(`${c.id ?? "?"}: missing ${f}`);
  if (ids.has(c.id)) fail(`duplicate id ${c.id}`); ids.add(c.id);
  if (slugs.has(c.slug)) fail(`duplicate slug ${c.slug}`); slugs.add(c.slug);
  if (c.legal_name) { if (legal.has(c.legal_name)) fail(`duplicate legal identity ${c.legal_name}`); legal.add(c.legal_name); }
  if (c.country !== "Cyprus") fail(`${c.id}: country must be Cyprus, got ${c.country}`);
  const wc = (c.short_description || "").trim().split(/\s+/).length;
  if (wc < 50 || wc > 100) fail(`${c.id}: short_description ${wc} words (must be 50-100)`);
  if (!Array.isArray(c.sources) || c.sources.length < 2) fail(`${c.id}: needs at least 2 sources, got ${c.sources?.length ?? 0}`);
  for (const s of c.sources || []) {
    if (!/^https?:\/\//.test(s.url || "")) fail(`${c.id}: bad source URL ${s.url}`);
    if (!s.publisher || !s.accessed_at) fail(`${c.id}: source missing publisher/accessed_at`);
  }
  if (c.publication_status !== "published") fail(`${c.id}: publication_status must be published`);
  if (!Array.isArray(c.exhibitions)) fail(`${c.id}: exhibitions must be an array`);
}
if (errors.length) { console.error("VALIDATION FAILED"); for (const e of errors) console.error(" - " + e); process.exit(1); }
console.log(`OK: ${data.length} companies, unique ids/slugs, all Cyprus, 50-100 word summaries, 2+ sources each.`);
