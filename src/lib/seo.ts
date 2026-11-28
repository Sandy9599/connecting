import { companies, getCompany, type Company } from "./companies";

export const SITE_URL = "https://sandy9599.github.io";
export const SITE_BASE = "/connecting";
export const SITE_NAME = "Connecting";
export const SITE_DESCRIPTION =
  "Explore ten established companies in Cyprus, their industries and the information that connects them to the wider business world.";

export type RouteMeta = {
  title: string;
  description: string;
  canonical: string;
  jsonLd: Record<string, unknown>;
};

export function canonical(path: string): string {
  return `${SITE_URL}${SITE_BASE}${path}`;
}

function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Connecting — 10 featured companies in Cyprus",
    description: SITE_DESCRIPTION,
    itemListElement: companies.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: canonical(`/companies/${c.slug}`),
      name: c.display_name,
    })),
  };
}

function companyJsonLd(c: Company) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: c.display_name,
    ...(c.legal_name ? { legalName: c.legal_name } : {}),
    description: c.short_description,
    url: c.website ?? canonical(`/companies/${c.slug}`),
    address: {
      "@type": "PostalAddress",
      addressLocality: c.city ?? undefined,
      addressCountry: "CY",
    },
    ...(c.founded_year ? { foundingDate: String(c.founded_year) } : {}),
  };
}

/** Metadata for a path (without the /connecting base). Returns null for unknown routes. */
export function routeMeta(path: string): RouteMeta | null {
  if (path === "/") {
    return {
      title: "Connecting — 10 featured companies in Cyprus",
      description: SITE_DESCRIPTION,
      canonical: canonical("/"),
      jsonLd: homeJsonLd(),
    };
  }
  if (path === "/about") {
    return {
      title: "About Connecting — Cyprus business directory",
      description:
        "How Connecting researches its ten featured Cyprus companies, where the information comes from, and how corrections are handled.",
      canonical: canonical("/about"),
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "About Connecting",
        url: canonical("/about"),
      },
    };
  }
  const match = path.match(/^\/companies\/([\w-]+)$/);
  if (match) {
    const company = getCompany(match[1]);
    if (!company) return null;
    return {
      title: `${company.display_name} — ${company.sector} in Cyprus | Connecting`,
      description: company.short_description,
      canonical: canonical(`/companies/${company.slug}`),
      jsonLd: companyJsonLd(company),
    };
  }
  return null;
}

export function notFoundMeta(): RouteMeta {
  return {
    title: "Page not found | Connecting",
    description: "This page does not exist in the Connecting directory of Cyprus companies.",
    canonical: canonical("/"),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Page not found",
      url: canonical("/"),
    },
  };
}
