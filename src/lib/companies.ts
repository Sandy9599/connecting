import companiesData from "../../data/companies.json";

export type Source = {
  url: string;
  publisher: string;
  accessed_at: string;
  supports: string[];
  licence_or_basis: string;
};

export type Exhibition = {
  name: string;
  date?: string;
  location?: string;
  event_url?: string;
  evidence_url?: string;
  evidence_date?: string;
};

export type Company = {
  id: string;
  slug: string;
  display_name: string;
  legal_name: string | null;
  registration_number: string | null;
  registration_status: string | null;
  sector: string;
  country: string;
  city: string | null;
  registered_address: string | null;
  headquarters_address: string | null;
  website: string | null;
  contact_url: string | null;
  public_email: string | null;
  public_phone: string | null;
  founded_year: number | null;
  short_description: string;
  description: string;
  products_services: string[];
  exhibitions: Exhibition[];
  sources: Source[];
  last_checked_at: string;
  publication_status: string;
};

/** Canonical dataset — the single source of truth. Never edited by UI code. */
export const companies = companiesData as Company[];

export function getCompany(slug: string | undefined): Company | undefined {
  if (!slug) return undefined;
  return companies.find((c) => c.slug === slug);
}

/** Companies in the same sector, excluding the company itself. */
export function relatedCompanies(company: Company): Company[] {
  return companies.filter((c) => c.id !== company.id && c.sector === company.sector);
}

/** Two-letter monogram from the display name (skips parenthetical suffixes). */
export function initials(name: string): string {
  return name
    .split(/[\s()]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export type SectorKey =
  | "banking"
  | "aviation"
  | "pharmaceuticals"
  | "energy"
  | "hospitality"
  | "technology"
  | "wholesale"
  | "materials"
  | "business";

/** Short sector key used to pick a Lucide icon. */
export function sectorKey(sector: string): SectorKey {
  const s = sector.toLowerCase();
  if (s.includes("bank") || s.includes("financial")) return "banking";
  if (s.includes("aviation") || s.includes("airline")) return "aviation";
  if (s.includes("pharma")) return "pharmaceuticals";
  if (s.includes("energy") || s.includes("petroleum")) return "energy";
  if (s.includes("hospital")) return "hospitality";
  if (s.includes("information technology")) return "technology";
  if (s.includes("wholesale")) return "wholesale";
  if (s.includes("cement") || s.includes("building materials")) return "materials";
  return "business";
}

export const LAST_CHECKED = "2026-11-29";
