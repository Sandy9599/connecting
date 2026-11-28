# Connecting — Data Sources Register

**Checked:** 2026-11-29. **Dataset:** `../data/companies.json` (10 companies, alphabetical by display name).
**Method:** official company websites and publications first, cross-checked against a second authoritative source (regulator/market announcement, industry association, registry mirror, or Wikipedia CC BY-SA). Facts are summarised in original wording; no marketing text was copied. No company was contacted and nothing was purchased.

## Selection decisions

- **Hellenic Bank and Eurobank Cyprus are counted once, as Eurobank Limited.** The two banks merged on 1 September 2025 (all Eurobank Cyprus assets/liabilities transferred to Hellenic Bank, which was renamed Eurobank Limited); the Hellenic Bank brand was discontinued. Listing both would double-count one entity.
- **Photos Photiades Group was not selected** — the ten slots were filled by the other candidates, all verified live on 2026-11-29.
- **No exhibitions are listed for any company** (`exhibitions: []` throughout): no dated trade-fair participation evidence was located for these ten in the sources consulted, so none is claimed.
- **No officer names, personal emails or personal phones were collected.** Only generic published corporate emails/switchboard numbers are included, and only where an official source publishes them.

## Per-company sources

| Company | Source 1 | Source 2 | Source 3 |
|---|---|---|---|
| Bank of Cyprus | Bank of Cyprus privacy notice (official) — https://www.bankofcyprus.com/en-gb/contact_us/privacy-notice/ | Wikipedia — https://en.wikipedia.org/wiki/Bank_of_Cyprus | — |
| CPO Group | CPO Group, Who we are (official) — https://cpogroup.cy/who-we-are/ | companiesregistry.cy — https://companiesregistry.cy/company-details/c-a-papaellinas-group-ltd-684/ | — |
| Cyprus Airways | Cyprus Airways, Our Story (official) — https://www.cyprusairways.com/en/our-story | Cyprus Airways, Passenger Rights (official) — https://www.cyprusairways.com/en/passenger-rights | ERAA member listing — https://www.eraa.org/members/cyprus-airways/ |
| Eurobank Limited | Eurobank merger FAQ (official) — https://www.eurobank.com.cy/en-US/faq/integration/common-customers | Eurobank Important Notice (official) — https://www.eurobank.com.cy/en-us/news/important-notice | Athens Stock Exchange announcement — https://athens.euronext.com/en/node/960701 |
| Logicom Public Ltd | Logicom, Our Presence (official) — https://www.logicom.net/about-us/our-presence/ | Logicom CSR Report 2021 (official) — https://www.logicom.net/media/14029/csr-report-2021-finalv280222.pdf | — |
| Louis plc | Louis plc, Company Profile (official) — https://www.louisplc.com/en/company-profile/ | Louis plc, Activities (official) — https://www.louisplc.com/en/activities/ | FinancialReports.eu — https://financialreports.eu/companies/louis-plc/ |
| Medochemie Ltd | Medochemie, Contact Us (official) — https://www.medochemie.com/ContactUs.aspx | Wikipedia — https://en.wikipedia.org/wiki/Medochemie | — |
| Petrolina (Holdings) Public Limited | Petrolina privacy policy (official) — https://www.petrolina.com.cy/en/privacy-policy-mypetrolina | Petrolina terms of use (official) — https://www.petrolina.com.cy/en/terms-of-use-eng | Wikipedia — https://en.wikipedia.org/wiki/Petrolina_(company) |
| Remedica Ltd | Remedica privacy policy (official) — http://www.remedica.eu/privacy-policy/ | Remedica B2B Product List 2026 (official) — https://www.remedica.eu/wp-content/uploads/2026/06/B2B-PRODUCT-LIST-2026-A3-BRANDED-DIGITAL.pdf | Europages — https://www.europages.co.uk/REMEDICA-LTD/00000003997835-267529001.html |
| Vassiliko Cement Works Public Company Ltd | Vassiliko privacy policy (official) — https://www.vassiliko.com/en/the-company/policies/privacy-policy | International EPD System declaration — https://api.prod.environdec.com/api/v1/EPDLibrary/Files/EPDs/d30628f7-c925-4b0e-d122-08ddd8d1802b/Documents | — |

## Licence / reuse basis

- **Official company publications:** public factual information (names, addresses, registration numbers, published contacts); reproduced only as short original factual summaries. No text copied.
- **Wikipedia:** CC BY-SA, used only as a cross-check.
- **Athens Stock Exchange / ERAA / EPD System / FinancialReports.eu / Europages / companiesregistry.cy:** public listings and announcements; facts summarised, not reproduced.
- **Cyprus open-data registry (data.gov.cy, dataset 1026, CC BY 4.0) and the Registrar's free e-search** were identified as starting points in the brief; the registry mirror above supplied the one registry-status fact used (C.A. Papaellinas Group Ltd, Active, HE684). No bulk register download was made.

## Known gaps (fields left `null`)

- **Registration numbers** not verified from an official source: Louis plc, Cyprus Airways, Medochemie Ltd. **Registration status** verified only for C.A. Papaellinas Group Ltd (Active); the rest are operating companies verified live, but their registry status was not confirmed from the Registrar on this pass.
- **Founded year:** Eurobank Limited `null` — the merged entity dates from 1 Sep 2025; predecessor dates (Hellenic Bank 1976) are not the new entity's founding date. Petrolina `null` — sources conflict (1959 vs incorporation 30 Dec 1961); left unverified rather than guessed. Remedica `founded_year: 1960` is the group's origin; the present company was incorporated in 1980 — both dates are stated in its description.
- **Contact details:** generic email/phone included only where an official source publishes them; Bank of Cyprus, CPO Group and Louis plc have no public email/phone in the file (their official contact pages are linked via `website`/`contact_url` where verified).
- **Registered vs headquarters address:** distinguished where sources support it (notably CPO Group: registered office in Latsia vs head office on King Paul A' Street, Nicosia). Where only one address is published, the other field is `null`.
- **Cyprus Airways city** is recorded as Aradippou (its office town, Larnaca district), not Larnaca city; its hub is Larnaca International Airport.
