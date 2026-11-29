import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Building2, MapPin, ShieldCheck } from "lucide-react";
import { companies, LAST_CHECKED } from "../lib/companies";

/** Editorial hero: dark ink panel, local network motif, truthful facts strip. */
export function Hero() {
  const reduceMotion = useReducedMotion();
  // Transform-only entrance motion: animating opacity would drop text
  // contrast below 4.5:1 mid-fade (axe caught this in CI, T16).
  const fade = reduceMotion ? {} : { initial: { y: 10 }, animate: { y: 0 }, transition: { duration: 0.45 } };
  return (
    <motion.section className="hero" aria-labelledby="hero-heading" {...fade}>
      <svg className="hero-motif" viewBox="0 0 600 220" aria-hidden="true" focusable="false">
        <g fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.2">
          <path d="M40 170 L160 90 L300 140 L430 60 L560 120" />
          <path d="M160 90 L300 40 L430 60" />
          <path d="M300 140 L360 200 L560 120" />
        </g>
        <g fill="#087F83">
          <circle cx="40" cy="170" r="5" />
          <circle cx="160" cy="90" r="5" />
          <circle cx="300" cy="140" r="5" />
          <circle cx="430" cy="60" r="5" />
          <circle cx="560" cy="120" r="5" />
        </g>
        <circle cx="300" cy="40" r="4" fill="#B58B51" />
        <circle cx="360" cy="200" r="4" fill="#B58B51" />
      </svg>
      <div className="hero-copy">
        <p className="eyebrow">A curated Cyprus business directory</p>
        <h1 id="hero-heading">Discover business in Cyprus.</h1>
        <p className="hero-lede">
          Explore ten established companies, their industries and the
          information that connects them to the wider business world.
        </p>
        <a className="button button-hero" href="#companies">
          Explore companies <ArrowDown size={17} aria-hidden="true" />
        </a>
      </div>
      <dl className="facts-strip">
        <div>
          <dt>
            <Building2 size={16} aria-hidden="true" /> Featured companies
          </dt>
          <dd>{companies.length} — curated, not ranked</dd>
        </div>
        <div>
          <dt>
            <MapPin size={16} aria-hidden="true" /> Location
          </dt>
          <dd>Cyprus</dd>
        </div>
        <div>
          <dt>
            <ShieldCheck size={16} aria-hidden="true" /> Information
          </dt>
          <dd>Source-backed · checked {LAST_CHECKED}</dd>
        </div>
      </dl>
    </motion.section>
  );
}
