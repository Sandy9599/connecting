import { ExternalLink, Globe, Mail, MapPin, Phone } from "lucide-react";
import type { Company, Source } from "../lib/companies";

const NOT_FOUND = "Not publicly available";

/** Semantic label/value panel for a company profile (aside). */
export function CompanyFacts({ company }: { company: Company }) {
  return (
    <aside className="facts-panel" aria-label="Company details">
      <h2>Company details</h2>
      <dl>
        <div>
          <dt>Sector</dt>
          <dd>{company.sector}</dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>{company.city ?? NOT_FOUND}</dd>
        </div>
        <div>
          <dt>Legal name</dt>
          <dd>{company.legal_name ?? NOT_FOUND}</dd>
        </div>
        <div>
          <dt>Registration number</dt>
          <dd>{company.registration_number ?? NOT_FOUND}</dd>
        </div>
        <div>
          <dt>Registry status</dt>
          <dd>{company.registration_status ?? NOT_FOUND}</dd>
        </div>
        <div>
          <dt>Founded</dt>
          <dd>{company.founded_year ?? NOT_FOUND}</dd>
        </div>
        <div>
          <dt>Headquarters</dt>
          <dd>{company.headquarters_address ?? NOT_FOUND}</dd>
        </div>
        <div>
          <dt>Registered address</dt>
          <dd>{company.registered_address ?? NOT_FOUND}</dd>
        </div>
      </dl>
      <h3>Official links</h3>
      <ul className="official-links">
        {company.website ? (
          <li>
            <Globe size={16} aria-hidden="true" />
            <a href={company.website} target="_blank" rel="noreferrer">
              Official website
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </li>
        ) : (
          <li>
            <Globe size={16} aria-hidden="true" /> Website: {NOT_FOUND}
          </li>
        )}
        {company.contact_url && (
          <li>
            <Mail size={16} aria-hidden="true" />
            <a href={company.contact_url} target="_blank" rel="noreferrer">
              Official contact page
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </li>
        )}
        {company.public_email && (
          <li>
            <Mail size={16} aria-hidden="true" />
            <a href={`mailto:${company.public_email}`}>{company.public_email}</a>
          </li>
        )}
        {company.public_phone && (
          <li>
            <Phone size={16} aria-hidden="true" />
            <a href={`tel:${company.public_phone.replace(/\s/g, "")}`}>
              {company.public_phone}
            </a>
          </li>
        )}
        {company.headquarters_address && (
          <li>
            <MapPin size={16} aria-hidden="true" />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.headquarters_address)}`}
              target="_blank"
              rel="noreferrer"
            >
              View address on a map
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </li>
        )}
      </ul>
      <p className="facts-note">
        Registry status is shown only where a source supports it. It is not an
        endorsement.
      </p>
    </aside>
  );
}

export function SourceList({ sources, lastChecked }: { sources: Source[]; lastChecked: string }) {
  return (
    <section aria-labelledby="sources-heading">
      <h2 id="sources-heading">Sources</h2>
      <ul className="sources">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.publisher}
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <span> — checked {s.accessed_at}</span>
            <span className="source-supports"> Supports: {s.supports.join(", ")}</span>
          </li>
        ))}
      </ul>
      <p className="sources-note">
        Last checked: {lastChecked}. Summaries are original wording based on
        the sources above.
      </p>
    </section>
  );
}
