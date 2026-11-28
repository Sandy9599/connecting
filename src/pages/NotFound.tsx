import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { RouteMeta } from "../components/RouteMeta";
import { notFoundMeta } from "../lib/seo";

export function NotFound({ title = "Page not found" }: { title?: string }) {
  return (
    <div className="detail-page not-found">
      <RouteMeta meta={notFoundMeta()} />
      <h1>{title}</h1>
      <p>
        This page does not exist, or the company you are looking for is not in
        the directory.
      </p>
      <p>
        <Link className="button" to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Back to the company list
        </Link>
      </p>
    </div>
  );
}
