import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BedDouble,
  Building2,
  Cpu,
  Factory,
  Fuel,
  Landmark,
  Package,
  Pill,
  Plane,
} from "lucide-react";
import { initials, sectorKey, type Company } from "../lib/companies";

const SECTOR_ICONS = {
  banking: Landmark,
  aviation: Plane,
  pharmaceuticals: Pill,
  energy: Fuel,
  hospitality: BedDouble,
  technology: Cpu,
  wholesale: Package,
  materials: Factory,
  business: Building2,
} as const;

export function SectorIcon({ sector }: { sector: string }) {
  const Icon = SECTOR_ICONS[sectorKey(sector)] ?? Building2;
  return <Icon size={18} aria-hidden="true" />;
}

export function CompanyMonogram({ name }: { name: string }) {
  return (
    <span className="monogram" aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function CompanyCard({ company }: { company: Company }) {
  const reduceMotion = useReducedMotion();
  // Transform-only: see Hero — opacity animation drops link contrast
  // mid-fade below 4.5:1 (axe T16 failure in CI).
  const fade = reduceMotion
    ? {}
    : { initial: { y: 8 }, animate: { y: 0 }, transition: { duration: 0.35 } };
  return (
    <motion.article className="card" {...fade}>
      <div className="card-top">
        <CompanyMonogram name={company.display_name} />
        <span className="sector-label">
          <SectorIcon sector={company.sector} />
          {company.sector}
        </span>
      </div>
      <h3>{company.display_name}</h3>
      <p className="card-city">{company.city ? `${company.city}, Cyprus` : "Cyprus"}</p>
      <p className="card-desc">{company.short_description}</p>
      <Link
        className="card-link"
        to={`/companies/${company.slug}`}
        aria-label={`View profile of ${company.display_name}`}
      >
        View profile <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </motion.article>
  );
}
