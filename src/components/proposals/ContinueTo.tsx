import Link from "next/link";
import { pages } from "@/content/site";

type Href = (typeof pages)[number]["href"];

/**
 * Proposal "continue" (src/content/proposals.ts), as Dr. Joy's December 7 mockup sets it: a slim
 * row just above the footer, after the page's closing section, with the next page's name and an
 * arrow on the right. The order is the main navigation's (Home, Meet Dr. Joy, Speaking, Hands-On
 * Education, Industry Collaborations, Insights), and Insights leads back Home. Hidden until the
 * proposal is on (src/styles/proposals.css).
 */
export function ContinueTo({ from }: { from: Href }) {
  const i = pages.findIndex((page) => page.href === from);
  const next = pages[(i + 1) % pages.length];
  return (
    <nav className="pz-next" aria-label="Next page">
      <div className="dj-wrap">
        <Link className="pz-next-link" href={next.href}>
          {next.label}
          <span className="pz-next-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </nav>
  );
}
