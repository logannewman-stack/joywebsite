import { notFound } from "next/navigation";

/**
 * Any address no page answers. The Dr. Joy RDH pages and Instrumental have
 * separate root layouts, so there is no top-level not-found; this sends every
 * unknown address to the branded 404 (not-found.tsx) inside the Dr. Joy RDH frame.
 */

// Navigations into it need not be instant.
export const instant = false;

// As for the Insights articles: an unknown address waits for its full render instead of receiving
// the shared shell first, so it answers 404 from the first request.
export const ensureStatic = "navigation";

/** Placeholder param: Cache Components needs one at build time; it renders the 404. */
export function generateStaticParams() {
  return [{ missing: ["__none__"] }];
}

export default function Missing() {
  notFound();
}
