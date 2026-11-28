import { Link, Route, Routes, useParams } from "react-router-dom";
import companiesData from "../data/companies.json";

type Source = { url: string; publisher: string; accessed_at: string; supports: string[]; licence_or_basis: string };
type Exhibition = { name: string; date?: string; location?: string; event_url?: string; evidence_url?: string; evidence_date?: string };
type Company = {
  id: string; slug: string; display_name: string; legal_name: string | null;
  registration_number: string | null; registration_status: string | null;
  sector: string; country: string; city: string | null;
  registered_address: string | null; headquarters_address: string | null;
  website: string | null; contact_url: string | null;
  public_email: string | null; public_phone: string | null;
  founded_year: number | null; short_description: string; description: string;
  products_services: string[]; exhibitions: Exhibition[]; sources: Source[];
  last_checked_at: string; publication_status: string;
};

const companies = companiesData as Company[];

function initials(name: string) {
  return name.split(/[\s()]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

function Header() {
  return (
    <header className="site">
      <div className="wrap">
        <nav className="top" aria-label="Main">
          <Link className="wordmark" to="/">Connecting<span>.</span></Link>
          <Link className="navlink" to="/">Companies</Link>
          <Link className="navlink" to="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <Link to="/about">About</Link>
        <Link to="/about">Data sources</Link>
        <Link to="/about">Report a correction</Link>
        <p>Connecting is an independent prototype, not an official exhibition organiser or an affiliated directory.</p>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <h1>Discover Cyprus businesses</h1>
        <p>Explore a curated collection of established companies and their business activities.</p>
        <p><span className="count">{companies.length} featured companies in Cyprus</span></p>
      </section>
      <div className="grid">
        {companies.map((c) => (
          <article className="card" key={c.id}>
            <div className="initials" aria-hidden="true">{initials(c.display_name)}</div>
            <h2>{c.display_name}</h2>
            <div className="meta">{c.sector}{c.city ? ` · ${c.city}` : ""}</div>
            <p>{c.short_description}</p>
            <Link className="button" to={`/companies/${c.slug}`}>View company</Link>
          </article>
        ))}
      </div>
    </>
  );
}

function CompanyProfile() {
  const { slug } = useParams();
  const c = companies.find((x) => x.slug === slug);
  if (!c) return <div className="detail"><h1>Company not found</h1><p><Link to="/">Back to the company list</Link></p></div>;
  return (
    <article className="detail">
      <p><Link to="/">← Back to companies</Link></p>
      <h1>{c.display_name}</h1>
      <p>{c.description}</p>
      <h2>Details</h2>
      <table><tbody>
        <tr><th>Sector</th><td>{c.sector}</td></tr>
        <tr><th>City</th><td>{c.city ?? "Not publicly available"}</td></tr>
        <tr><th>Legal name</th><td>{c.legal_name ?? "Not publicly available"}</td></tr>
        <tr><th>Registration number</th><td>{c.registration_number ?? "Not publicly available"}</td></tr>
        <tr><th>Registration status</th><td>{c.registration_status ?? "Not publicly available"}</td></tr>
        <tr><th>Founded</th><td>{c.founded_year ?? "Not publicly available"}</td></tr>
        <tr><th>Headquarters</th><td>{c.headquarters_address ?? "Not publicly available"}</td></tr>
        <tr><th>Registered address</th><td>{c.registered_address ?? "Not publicly available"}</td></tr>
        <tr><th>Website</th><td>{c.website ? <a href={c.website} target="_blank" rel="noreferrer">{c.website}</a> : "Not publicly available"}</td></tr>
        <tr><th>Contact</th><td>{c.contact_url ? <a href={c.contact_url} target="_blank" rel="noreferrer">Official contact page</a> : c.website ? <a href={c.website} target="_blank" rel="noreferrer">Official website</a> : "Not publicly available"}</td></tr>
        <tr><th>Public email</th><td>{c.public_email ?? "Not publicly available"}</td></tr>
        <tr><th>Public phone</th><td>{c.public_phone ?? "Not publicly available"}</td></tr>
      </tbody></table>
      <h2>Products and services</h2>
      <ul>{c.products_services.map((p) => <li key={p}>{p}</li>)}</ul>
      <h2>Exhibitions &amp; trade fairs</h2>
      {c.exhibitions.length === 0
        ? <p>No trade-fair participation information was located in the sources consulted.</p>
        : <ul>{c.exhibitions.map((e) => <li key={e.name}>{e.name}</li>)}</ul>}
      <h2>Sources</h2>
      <ul className="sources">{c.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.publisher}</a> — checked {s.accessed_at}</li>)}</ul>
      <p className="sources">Last checked: {c.last_checked_at}. Summaries are original wording based on the sources above.</p>
      {c.headquarters_address && <p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.headquarters_address)}`} target="_blank" rel="noreferrer">View address on a map</a></p>}
    </article>
  );
}

function About() {
  return (
    <article className="detail">
      <h1>About Connecting</h1>
      <p>Connecting is an independent prototype directory of 10 featured companies in Cyprus, presented alphabetically — not a ranking. It is not an official exhibition organiser or an affiliated directory.</p>
      <h2>How the ten were selected</h2>
      <p>Established, currently operating companies with a substantive presence in Cyprus, across several industries. Hellenic Bank and Eurobank Cyprus are counted once, as Eurobank Limited, after their merger on 1 September 2025.</p>
      <h2>Where the information came from</h2>
      <p>Each company was checked on 29 November 2026 against its official website or publication and a second authoritative source (regulator or market announcement, industry association, registry mirror, or Wikipedia as a cross-check). Every company has 2–3 cited sources. Unknown fields are shown as “Not publicly available” — never invented.</p>
      <h2>How often it is checked</h2>
      <p>This prototype was checked on 29 November 2026. There is no scheduled re-check in this version; updates are manual, by editing <code>data/companies.json</code> and running <code>npm run data:validate</code>.</p>
      <h2>Report a correction</h2>
      <p>No correction channel is configured yet. Corrections are handled by the project owner.</p>
      <h2>Inter-Fair audit</h2>
      <p>The reference site Inter-Fair was first blocked to text-fetch tools, then verified live in a browser on 29 November 2026. See <code>docs/interfair-audit.md</code> in the repository for the full audit, including the live observations and the broken Register / Login links found there.</p>
    </article>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/companies/:slug" element={<CompanyProfile />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<div className="detail"><h1>Page not found</h1><p><Link to="/">Back to the company list</Link></p></div>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
