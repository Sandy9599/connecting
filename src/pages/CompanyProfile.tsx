import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CompanyMonogram, SectorIcon } from "../components/CompanyCard";
import { CompanyFacts, SourceList } from "../components/CompanyFacts";
import { RouteMeta } from "../components/RouteMeta";
import { getCompany, relatedCompanies } from "../lib/companies";
import { routeMeta } from "../lib/seo";
import { NotFound } from "./NotFound";

export function CompanyProfile() {
  const { slug } = useParams();
  const company = getCompany(slug);
  if (!company) return <NotFound title="Company not found" />;

  const related = relatedCompanies(company);

  return (
    <article className="profile">
      <RouteMeta meta={routeMeta(`/companies/${company.slug}`)!} />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">
          <ArrowLeft size={15} aria-hidden="true" /> Companies
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{company.display_name}</span>
      </nav>

      <header className="profile-header">
        <CompanyMonogram name={company.display_name} />
        <div>
          <p className="sector-label">
            <SectorIcon sector={company.sector} />
            {company.sector}
          </p>
          <h1>{company.display_name}</h1>
          <p className="profile-meta">
            {company.city ? `${company.city}, ` : ""}Cyprus
            {company.founded_year ? ` · Founded ${company.founded_year}` : ""}
            {company.legal_name && company.legal_name !== company.display_name
              ? ` · Legal name: ${company.legal_name}`
              : ""}
          </p>
        </div>
      </header>

      <div className="profile-layout">
        <div className="profile-main">
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading">Overview</h2>
            <p>{company.description}</p>
          </section>

          <section aria-labelledby="products-heading">
            <h2 id="products-heading">Products and services</h2>
            <ul className="tag-list">
              {company.products_services.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="exhibitions-heading">
            <h2 id="exhibitions-heading">Exhibitions &amp; trade fairs</h2>
            {company.exhibitions.length === 0 ? (
              <p className="empty-state">
                No trade-fair participation information was located in the
                sources consulted.
              </p>
            ) : (
              <ul>
                {company.exhibitions.map((e) => (
                  <li key={e.name}>
                    {e.name}
                    {e.date ? ` — ${e.date}` : ""}
                    {e.location ? `, ${e.location}` : ""}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <SourceList sources={company.sources} lastChecked={company.last_checked_at} />
        </div>

        <CompanyFacts company={company} />
      </div>

      {related.length > 0 && (
        <section className="related" aria-labelledby="related-heading">
          <h2 id="related-heading">More in {company.sector}</h2>
          <p className="related-note">
            Other companies in the same sector. This does not imply a
            partnership.
          </p>
          <ul className="related-list">
            {related.map((r) => (
              <li key={r.id}>
                <Link to={`/companies/${r.slug}`}>
                  {r.display_name}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

    </article>
  );
}
