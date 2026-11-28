import { Link } from "react-router-dom";

/** Original connecting-node emblem: three nodes joined by lines, drawn locally. */
export function BrandEmblem({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="#087F83" strokeWidth="1.6">
        <line x1="11" y1="11" x2="29" y2="15" />
        <line x1="11" y1="11" x2="17" y2="30" />
        <line x1="29" y1="15" x2="17" y2="30" />
      </g>
      <circle cx="11" cy="11" r="5" fill="#10243B" />
      <circle cx="29" cy="15" r="5" fill="#087F83" />
      <circle cx="17" cy="30" r="5" fill="#B58B51" />
    </svg>
  );
}

export function BrandMark() {
  return (
    <Link className="wordmark" to="/" aria-label="Connecting — home">
      <BrandEmblem />
      <span className="wordmark-text">
        Connecting<span className="wordmark-dot">.</span>
      </span>
    </Link>
  );
}
