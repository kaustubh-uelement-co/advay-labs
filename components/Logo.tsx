import Link from "next/link";

/** Proposed logo, reversed for dark backgrounds. The gold gradient is defined in MetalGradients. */
export default function Logo() {
  return (
    <Link className="brand" href="/">
      <svg viewBox="4 4 152 152" aria-hidden="true" fill="none">
        <g stroke="#f3f3f4" strokeWidth="6">
          <circle cx="28" cy="28" r="18" />
          <circle cx="132" cy="28" r="18" />
          <circle cx="28" cy="132" r="18" />
          <path d="M46 28H114M28 46V114M132 46V109M46 132H109" />
        </g>
        <circle cx="132" cy="132" r="18.5" stroke="url(#metal-ring)" strokeWidth="9" />
      </svg>
      Advay Labs
    </Link>
  );
}
