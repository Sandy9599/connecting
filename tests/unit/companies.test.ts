import { describe, expect, it } from "vitest";
import {
  companies,
  getCompany,
  initials,
  relatedCompanies,
  sectorKey,
} from "../../src/lib/companies";

describe("canonical dataset", () => {
  it("has exactly ten published Cyprus companies", () => {
    expect(companies).toHaveLength(10);
    expect(companies.every((c) => c.country === "Cyprus")).toBe(true);
    expect(companies.every((c) => c.publication_status === "published")).toBe(true);
  });

  it("has unique ids and slugs", () => {
    expect(new Set(companies.map((c) => c.id)).size).toBe(10);
    expect(new Set(companies.map((c) => c.slug)).size).toBe(10);
  });

  it("has 50–100 word summaries and 2+ sources per company", () => {
    for (const c of companies) {
      const words = c.short_description.trim().split(/\s+/).length;
      expect(words, c.slug).toBeGreaterThanOrEqual(50);
      expect(words, c.slug).toBeLessThanOrEqual(100);
      expect(c.sources.length, c.slug).toBeGreaterThanOrEqual(2);
      for (const s of c.sources) {
        expect(s.url).toMatch(/^https?:\/\//); // one Remedica source is http-only
        expect(s.publisher).toBeTruthy();
        expect(s.accessed_at).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it("never invents a value: unknown fields are null, not placeholders", () => {
    for (const c of companies) {
      expect(c.display_name).not.toMatch(/example|placeholder|lorem/i);
      expect(c.short_description).not.toMatch(/lorem/i);
    }
    // At least one known gap is honestly null (Petrolina founded year).
    const petrolina = getCompany("petrolina");
    expect(petrolina?.founded_year).toBeNull();
  });
});

describe("data helpers", () => {
  it("getCompany finds by slug and returns undefined for unknown slugs", () => {
    expect(getCompany("louis-plc")?.display_name).toBe("Louis plc");
    expect(getCompany("does-not-exist")).toBeUndefined();
    expect(getCompany(undefined)).toBeUndefined();
  });

  it("relatedCompanies returns same-sector companies only", () => {
    const louis = getCompany("louis-plc")!;
    expect(relatedCompanies(louis)).toHaveLength(0); // only hospitality company
    const bank = getCompany("bank-of-cyprus")!;
    expect(relatedCompanies(bank).map((c) => c.slug)).toEqual(["eurobank-limited"]);
  });

  it("initials derives a two-letter monogram", () => {
    expect(initials("Bank of Cyprus")).toBe("BO");
    expect(initials("Petrolina (Holdings) Public Limited")).toBe("PH");
  });

  it("sectorKey maps sectors to icon keys", () => {
    expect(sectorKey("Banking and financial services")).toBe("banking");
    expect(sectorKey("Pharmaceuticals")).toBe("pharmaceuticals");
    expect(sectorKey("Something entirely new")).toBe("business");
  });
});
