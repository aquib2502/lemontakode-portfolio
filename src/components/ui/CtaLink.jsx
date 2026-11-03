"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";

const ArrowIcon = () => (
  <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Link styled as a button. Tracks the click as a CTA event (aggregate only). */
export default function CtaLink({ href, children, variant = "primary", arrow = true, location = "page", className = "", ...rest }) {
  const variantClass = variant === "ghost" ? "btn-ghost" : variant === "light" ? "btn-light" : variant === "yellow" ? "btn-yellow" : "";
  return (
    <Link
      href={href}
      className={`btn ${variantClass} ${className}`}
      onClick={() => track("cta_click", { label: String(children), href, location })}
      {...rest}
    >
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  );
}

export { ArrowIcon };
