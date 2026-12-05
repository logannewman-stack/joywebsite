import Link from "next/link";
import { pages } from "@/content/site";

type Href = (typeof pages)[number]["href"];

/** Each page's own opening line (its H1, word for word), shown under its name when it is next. */
const openingLine: Record<Href, string> = {
  "/": "The work has always been bigger than the chair.",
  "/meet-dr-joy": "My career has never followed a single lane.",
  "/speaking": "Presentations grounded in clinical practice.",
  "/hands-on-education": "The difference is in the doing.",
  "/industry-collaborations": "Clinical strategy and education for dental manufacturers and technology companies.",
  "/insights": "Contributing to the conversation. Advancing the profession.",
};

/**
 * Proposal "continue" (src/content/proposals.ts): the close every page ends on, just before the
 * footer, leading to the next page. The order is the main navigation's (Home, then 01 Meet Dr. Joy
 * to 05 Insights, the numbers the pages carry in their own labels), and Insights leads back Home.
 * The whole block is one link. Hidden until the proposal is on (src/styles/proposals.css).
 */
export function ContinueTo({ from }: { from: Href }) {
  const i = pages.findIndex((page) => page.href === from);
  const next = pages[(i + 1) % pages.length];
  const n = pages.indexOf(next);
  return (
    <nav className="pz-next" aria-label="Next page">
      <div className="dj-wrap">
        <Link className="pz-next-link" href={next.href}>
          <span className="dj-label pz-next-label">{n === 0 ? "Back to the start" : `Next / 0${n}`}</span>
          <h2 className="pz-next-name">{next.label}</h2>
          <p className="pz-next-line">{openingLine[next.href]}</p>
          <span className="pz-next-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </nav>
  );
}
