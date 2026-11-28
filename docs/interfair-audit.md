# Inter-Fair Audit — Connecting prototype

**Audit date:** 2026-11-29
**Auditor:** Muse (subagent)
**Reference site:** https://inter-fair.com/ ("International Fairs Directory")
**Status: PARTIAL — direct page inspection was blocked. This audit records what could and could not be observed, and does not fabricate findings.**

## LIVE RE-AUDIT ADDENDUM — 2026-11-29, cloud browser, 01:02–01:05 IST

The text-fetch block above did **not** apply in a live browser: all five pages loaded normally, with no block, bot check or sign-in wall, and no account created and no form submitted. The findings below are first-hand observations from that session and supersede the "unverified" labels in sections 2–4 for the fields listed.

- **Home** (`/Home/`): search box with All Countries / All Trades dropdowns and a Search button; an "ALL CURRENT FAIRS" list (entries dated 29 Nov–3 Dec 2026, e.g. WOFEX MANILA, EXPOPAKISTAN); a company-logo carousel; site statistics; an About Us blurb. Footer names the operator as MULPOR Company S.R.L., Alajuela, Costa Rica.
- **About** (`/Home/About`): describes the site as an online Trade Fairs Directory for organisers, exhibitors and suppliers, and an online international community of professionals; mission and vision statements and an "Our Principles" list are shown.
- **Search results** (`/Search/Search?...Manufacturer...`): "Manufacturer" returned 1,883 results (1,829 exhibitors, 3 fairs, 51 organisers), 20 per page with pagination. Filters: Country, City, Keyword, Type, Order By. Each row shows logo, company name, city and country, and Detail / Contact links.
- **Company profile** (`/Announcement/Announcement?strPath=BRIJU1920`, "BRIJU 1920 Limited"): header with logo, photo gallery and "Get in contact" button; identity block with correspondence language (English), operation level (Regional, International, National), address (Kypranoros 13, EVI Building, 1061 Nicosia, Cyprus), website (briju.pl) and social icons. Four tabs: Company Profile, Business Description ("Gold jewellery production"), Exhibitions (one entry), Location (Google Maps pin). No company email or phone is displayed on the profile itself. Flow verified end to end: the "Get in contact" button opens an email form asking for the sender's company, address, telephone, email and message (viewed only, not submitted); the website link leads to the company's Polish jewellery webshop; the Exhibitions tab links to VICENZAORO JANUARY, 16–20 Jan 2026, Fiera di Vicenza, Italy, whose fair page loaded with its website, last-event figures and organiser (Italian Exhibition Group SpA).
- **Organiser** (`/Organizer/Organizer?intOrg_PK=1493`): Cyprus State Fairs Authority (marked "cessation of business"), Nicosia, with telephone, fax, email and website shown. Its Exhibitions section lists 7 fairs, all marked "is not staged anymore" (2011–2014, e.g. Cyprus International Fair, 12–20 May 2012).
- **Updating profiles:** no edit or claim control was found on the company profile itself. The visible routes are the menu's Register and Login links, and both appeared broken in this session: Register loads but shows only an "Index" heading with no form; Login returns an ASP.NET 404 page.
- **Other observations:** some headings and footer text render very pale / low-contrast on the organiser, fair-detail and Register pages; a small 16×16 image failed to decode on several pages.

Sections 2–4 below remain as originally written (brief-stated, unverified at the time of the first pass) for the audit trail; the live observations above are the verified record.

---

## 1. Pages visited, URLs, date, accessibility limitations

### Pages attempted (2026-11-29)

| # | Page | URL | Result |
|---|------|-----|--------|
| 1 | Home | https://inter-fair.com/Home/ | **NOT INSPECTED — fetch blocked** |
| 2 | About | https://www.inter-fair.com/Home/About | **NOT INSPECTED — fetch blocked** |
| 3 | Search results (keyword "Manufacturer") | https://inter-fair.com/Search/Search?intCase=1&intHeader=1&strKeyWords=+Manufacturer&x=0&y=0 | **NOT INSPECTED — fetch blocked** |
| 4 | Example company profile | https://inter-fair.com/Announcement/Announcement?strPath=BRIJU1920 | **NOT INSPECTED — fetch blocked** |
| 5 | Example organiser | https://inter-fair.com/Organizer/Organizer?intOrg_PK=1493 | **NOT INSPECTED — fetch blocked** |

### Accessibility limitation (the central finding)

- A direct text fetch of `https://inter-fair.com/Home/` via the research tool returned: **"Domain inter-fair.com is blocked by policy"** (upstream fetch failure, no HTTP status returned). The same block applies to the whole domain, so none of the five target pages could be opened or read on 2026-11-29.
- Per the task instructions, the blocked fetch was **not** retried, not routed through another tool or endpoint, and no live-browser task was used. No account was created, no form submitted, nobody contacted.
- Consequence: **no page layout, field, label, navigation item, or piece of copy on inter-fair.com was directly observed in this audit.** Everything in sections 2–4 below is therefore either (a) drawn from the project brief's own starting observations, clearly labelled as such and **not independently verified**, or (b) drawn from independent third-party sources, cited as such. Nothing is presented as a first-hand observation of the live site.

### Third-party sources that could be read (2026-11-29)

1. **Guard (OffSeq) security report on inter-fair.com** — https://guard.report/report/inter-fair-com-phishing-risk-check — page crawled 2026-11-28 19:31 UTC; report published 2025-10-24. It describes the site as "The International Fairs Directory", "the largest international platform offering a global overview of the current scene of fairs and exhibitions", operated by **Mulpor Company S.R.L.**, headquartered in Costa Rica (address given as Calle 5 La Paz, Local No. 2, 20101 Alajuela, Costa Rica). Services listed: "Directory of international fairs, Exhibitor information, Business contact facilitation, Event listings". Technical stack observed by that scanner: jQuery, Bootstrap, Google Analytics, jQuery UI, Unite Gallery; hosted by HOSTINGER operations, UAB; multilingual interface; cookie-consent banner; privacy statement at `/Home/PrivacyStatement`. Security score 54/100 (medium risk) in the latest scan; note the scanner's own TLS check failed to retrieve a certificate on the latest run, so that score is partial and should not be quoted as a settled verdict.
2. **Exhibitor-directory warnings on official trade-fair sites** (analytica.de, electronica.de, lopec.com — all Messe München properties, retrieved via search 2026-11-29): each warns exhibitors about "unofficial exhibitor directories" and names the **"International Fairs Directory"** alongside "Expoguide" as prominent examples, stating their terms "may stipulate long-term obligations to pay several thousand euros, which are generally hidden in the small print". This is third-party characterisation, not a finding about any specific listing, and it is relevant context for Connecting's decision **not** to reproduce the reference site's billing/outreach practices.
3. Web searches for `inter-fair.com/Announcement`, `site:inter-fair.com`, and the BRIJU1920 / organiser 1493 identifiers returned **no indexed copy or snippet of the actual Inter-Fair pages** on 2026-11-29. The BRIJU identifier could not be confirmed as a Cyprus company from any source consulted; do not treat it as one.

### What this means for the audit

- Sections 2–6 below are written as **"brief-stated, unverified"** where they rely on the project brief, and **"inferred"** where they reason from the URL structure and third-party descriptions. They are a starting point for the build, not a verified record of the live site.
- **Recommended follow-up (for the parent agent / project owner):** re-run this audit from an environment where inter-fair.com is reachable (e.g. a live browser session), open each of the five URLs, and replace the "unverified" labels with dated first-hand observations before treating any field list as confirmed.

---

## 2. Observed user flow (brief-stated, NOT independently verified)

The project brief states the following flow, which this audit could **not** confirm first-hand because the pages were blocked:

> Homepage/listing results → company detail → company contact/official website → linked exhibition where available. The homepage links to current fairs and account-based information updates. A direct list-to-profile journey is sufficient for Connecting; do not reproduce the reference search box.

What can be said from the URL structure alone (structure, not content):

- `/Home/` — site root / landing page.
- `/Home/About` — an about page on the same controller, suggesting a conventional multi-page site with a shared header/navigation.
- `/Search/Search?intCase=1&intHeader=1&strKeyWords=+Manufacturer&x=0&y=0` — a keyword search endpoint. Query parameters imply a search form with a keyword field (`strKeyWords`), a case selector (`intCase`), a header/section selector (`intHeader`), and `x`/`y` coordinates consistent with an image-type submit button. **Inference only:** the site offers keyword search over company/exhibitor records.
- `/Announcement/Announcement?strPath=BRIJU1920` — a company profile page addressed by a short string key (`strPath=BRIJU1920`), i.e. a stable public slug/code per company record.
- `/Organizer/Organizer?intOrg_PK=1493` — an organiser profile addressed by a numeric primary key (`intOrg_PK=1493`).

**For Connecting, the flow to reproduce is the brief's stated one:** browse a list → open a company profile → follow the official website/contact link → follow a linked exhibition where one is evidenced. No search box is required or allowed in this prototype version.

---

## 3. Company profile fields, grouping, navigation, related records (brief-stated, NOT independently verified)

The brief's starting observations state that the example company profile displays:

- company name
- correspondence language
- operating scope
- address
- website
- profile description
- products / activity
- a related exhibition
- a map

**None of these fields was directly observed in this audit** — they are recorded here as the brief's claims, to be confirmed by a live re-check. No field labels, ordering, grouping, or exact wording from the live page is reproduced here, and no Inter-Fair text, branding, or imagery has been copied.

Reasonable structural inferences (labelled as inferences, from the URLs and the third-party descriptions):

- **Record types appear to be at least three:** fairs/exhibitions (the directory's core), companies/exhibitors ("Announcements"), and organisers (`intOrg_PK`). A company profile plausibly links to one or more exhibitions and to its organiser — i.e. company ↔ exhibition and exhibition ↔ organiser relationships.
- **Navigation** plausibly includes: home, fair listings (current/upcoming), search, about, and account/login/registration areas. The Guard report confirms a privacy-statement page at `/Home/PrivacyStatement`, which implies a footer with legal links.
- **Related records** on a company profile plausibly include the exhibition(s) the company is listed under and the organiser of those exhibitions. This is consistent with the brief's note of "a related exhibition" on the profile.
- **No evidence was found** in this audit about pagination, filters, sorting, favourites, or enquiry/messaging features on the public pages, and none is claimed.

---

## 4. What users can apparently do to update profiles — public evidence vs. assumption

### Public evidence (from sources actually read)

- The Guard report describes the business model as a directory "likely monetized through registrations and advertising" and notes a multilingual interface and social-media presence. That is a third-party analyst's inference, not a confirmed feature list.
- The brief states the homepage "links to current fairs and account-based information updates". This audit could not verify the existence, wording, or location of any login/registration/update link.
- The official fair-site warnings (analytica/electronica/LOPEC) indicate that the "International Fairs Directory" solicits exhibitors for directory entries with payment terms. This suggests listings are commercially solicited, but it says nothing verifiable about a self-service update mechanism.

### What is NOT known (do not assume)

- Whether companies can create an account, log in, and edit their own listing.
- Whether updates go through a web form, email, or manual operator entry.
- Whether listings are created by the directory operator, by exhibitors, or by organisers.
- Any backend workflow, automation, approval process, pricing, or contract terms. **No claim about private automation is made in this audit.**

### Working position for Connecting

- Connecting will **not** reproduce any account, login, registration, or paid-listing mechanism.
- Connecting will **not** offer a public self-service profile editor in the prototype. Corrections will be handled by the project owner (see section 5), with a clearly stated correction channel on the About page, and no fabricated contact details.

---

## 5. What Connecting will reproduce, simplify, or exclude

### Reproduce functionally (original design, independently researched data)

- A browsable list of companies with a company count derived from the data.
- A dedicated profile page per company (`/companies/:slug`) showing: name, sector, Cyprus city where known, factual summary, detail table (address, website, contact where publicly published), products/services, sources with last-checked dates.
- Outbound links to each company's official website / contact page.
- An "Exhibitions & trade fairs" section **only** where dated evidence supports it; otherwise an explicit statement that no participation information was located in the sources consulted.
- An About / data-transparency page explaining selection, sources, checking cadence, and that Connecting is an independent prototype, not an official exhibition organiser or affiliated directory.
- A correction route: a real configured project-owner contact if available, otherwise an explicit statement that a correction channel is not yet configured (no invented contact details).

### Simplify

- **Scope:** exactly 10 curated, established Cyprus companies, alphabetical order, presented as "10 featured companies in Cyprus" (not a ranking).
- **No search:** the reference search box is deliberately excluded, per the brief.
- **No accounts, membership, or payments:** no login, registration, paid listings, or enquiry forms.
- **No map API:** an external map link for a verified public business address only, where useful.
- **Data:** a single validated local JSON file (`data/companies.json`) as the canonical dataset; no live feed from Inter-Fair (the reference is not an authorised data feed).
- **Exhibitions:** shown only when directly supported by dated evidence; most profiles are expected to carry no exhibition entry.

### Exclude

- Inter-Fair branding, text, images, code, logos, and visual identity (original navy/teal editorial design instead).
- Any copying of Inter-Fair listing content; all Connecting summaries are original wording based on independently verified facts.
- Search, filters, sorting, pagination, favourites, messaging, and unsolicited outreach.
- Any paid service, paid listing, or billing/outreach practice resembling the reference site's reported model.
- Personal data: no officer names, private emails, or personal phone numbers; only public corporate contact details actually published by the company, or a link to its official contact page.

---

## 6. Data model inferred from public pages — INFERENCE ONLY

> **This is an inferred model for Connecting's own prototype dataset. It is NOT the actual Inter-Fair schema, which is private and was not observed. Field names below are Connecting's own, informed by the brief's field list and by the data contract in the project brief (section 7).**

### Entities (inferred)

| Entity | Description | Key |
|---|---|---|
| Company | A business listed in the directory | `id` (stable unique), `slug` |
| Exhibition | A trade fair / exhibition a company is linked to, only when evidenced | `id`, linked from Company via an `exhibitions[]` array |
| Organiser | The organiser of an exhibition (reference site has organiser pages; Connecting records organiser name/URL only inside an exhibition entry where evidenced) | name / URL, embedded in the exhibition entry |
| Source | A cited source supporting one or more fields of a company record | `url`, `publisher`, `accessed_at`, `supports[]`, `licence_or_basis` |

### Company record (Connecting's canonical shape)

- Identity: `id`, `slug`, `display_name`, `legal_name` (null if unverified), `registration_number` (null if unverified), `registration_status` (null if unverified)
- Classification: `sector`, `country` ("Cyprus"), `city` (null if unknown)
- Location: `registered_address`, `headquarters_address` (kept distinct; null if unknown)
- Contact (public only): `website`, `contact_url`, `public_email`, `public_phone` (all null unless actually published by the company)
- Substance: `founded_year` (null if unverified), `short_description` (original 50–100 word factual summary), `description` (original factual overview), `products_services[]`
- Exhibitions: `exhibitions[]` — each with name, date/edition, location, event URL, evidence URL, evidence date; empty array when no reliable record exists
- Provenance: `sources[]` (URL, publisher, accessed date, fields supported, licence/reuse basis), `last_checked_at`, `publication_status` ("published")

### Relationships (inferred)

- Company → Exhibition: many-to-many in the reference domain (a company may appear at several fairs; a fair has many exhibitors). In Connecting's prototype this is stored as a per-company `exhibitions[]` list; no separate exhibition pages are built in this version.
- Exhibition → Organiser: many-to-one in the reference domain; in Connecting, organiser identity is recorded as a field of the exhibition entry where evidenced.
- Company → Source: one-to-many; every factual field should be traceable to at least one cited source, with at least two evidence URLs per company aimed for.

### What is deliberately NOT modelled

- User accounts, logins, roles, or permissions (no accounts in the prototype).
- Payments, subscriptions, listing tiers, or billing.
- Search indexes, filters, or analytics.
- Private/internal fields (operator notes, solicitation status, contract data) — none of these were observed and none are modelled.

---

## 7. Limitations and next steps

1. **This audit is incomplete by necessity:** the reference domain was blocked to the research tools on 2026-11-29, so no Inter-Fair page was directly inspected. All field and flow statements above that rest on the brief are labelled unverified.
2. **Do not treat this file as proof that the reference pages contain the listed fields.** Before any design decision depends on a specific Inter-Fair field or behaviour, re-audit the five URLs from a live browser and update this file with dated first-hand observations.
3. **Third-party reputation context** (Guard report; Messe München exhibitor warnings naming the "International Fairs Directory") supports the brief's instruction not to reproduce the reference site's billing/outreach practices. That context is cited, not adopted as fact about any individual listing.
4. No Inter-Fair branding, text, images, or code were copied in this audit or will be copied in the build.
5. The build may proceed on the brief's stated flow and on independently researched company data; the audit gap affects only claims about the reference site, not the Connecting dataset, which must be verified against its own sources (official company sites, Cyprus registry / open data, annual reports).
