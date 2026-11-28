import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-brand">Connecting.</p>
          <p>
            An independent prototype directory of ten featured companies in
            Cyprus. Not an official exhibition organiser or an affiliated
            directory.
          </p>
        </div>
        <nav aria-label="Footer">
          <Link to="/">Companies</Link>
          <Link to="/about">About</Link>
          <Link to="/about">Data sources</Link>
          <Link to="/about">Report a correction</Link>
        </nav>
      </div>
    </footer>
  );
}
