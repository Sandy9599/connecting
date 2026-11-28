import { NavLink } from "react-router-dom";
import { BrandMark } from "./BrandMark";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <BrandMark />
        <nav aria-label="Main">
          <NavLink className="navlink" to="/" end>
            Companies
          </NavLink>
          <NavLink className="navlink" to="/about">
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
