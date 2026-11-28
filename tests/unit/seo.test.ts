import { describe, expect, it } from "vitest";
import { canonical, notFoundMeta, routeMeta } from "../../src/lib/seo";
import { companies } from "../../src/lib/companies";

describe("route metadata", () => {
  it("home has title, description, canonical and ItemList JSON-LD", () => {
    const meta = routeMeta("/")!;
    expect(meta.title).toContain("Connecting");
    expect(meta.canonical).toBe("https://sandy9599.github.io/connecting/");
    expect((meta.jsonLd as { "@type": string })["@type"]).toBe("ItemList");
    const items = (meta.jsonLd as { itemListElement: { url: string }[] }).itemListElement;
    expect(items).toHaveLength(10);
  });

  it("every company has unique title, canonical and Organization JSON-LD", () => {
    for (const c of companies) {
      const meta = routeMeta(`/companies/${c.slug}`)!;
      expect(meta.title).toContain(c.display_name);
      expect(meta.canonical).toBe(canonical(`/companies/${c.slug}`));
      expect((meta.jsonLd as { "@type": string })["@type"]).toBe("Organization");
      expect(meta.description).toBe(c.short_description);
    }
  });

  it("unknown slugs and the not-found page return the not-found meta", () => {
    expect(routeMeta("/companies/no-such-company")).toBeNull();
    expect(routeMeta("/random")).toBeNull();
    expect(notFoundMeta().title).toContain("Page not found");
  });
});
