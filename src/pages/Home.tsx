import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { Hero } from "../components/Hero";
import { CompanyCard } from "../components/CompanyCard";
import { RouteMeta } from "../components/RouteMeta";
import { companies } from "../lib/companies";
import { routeMeta } from "../lib/seo";

export function Home() {
  return (
    <>
      <RouteMeta meta={routeMeta("/")!} />
      <Hero />
      <section id="companies" className="directory" aria-labelledby="companies-heading">
        <div className="section-heading">
          <p className="eyebrow">The directory</p>
          <h2 id="companies-heading">Ten featured companies in Cyprus</h2>
          <p>
            Established companies across banking, aviation, hospitality,
            pharmaceuticals, energy and more — listed alphabetically, not
            ranked.
          </p>
        </div>
        <div className="grid">
          {companies.map((c) => (
            <CompanyCard key={c.id} company={c} />
          ))}
        </div>
      </section>
      <section className="transparency" aria-labelledby="transparency-heading">
        <BookOpen size={22} aria-hidden="true" />
        <div>
          <h2 id="transparency-heading">How this information is researched</h2>
          <p>
            Every company was checked against its official website or
            publication and a second authoritative source. Unknown fields are
            shown as “Not publicly available” — never invented. Connecting is
            an independent directory, not an official exhibition organiser.
          </p>
          <Link className="text-link" to="/about">
            Read more about our sources <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
