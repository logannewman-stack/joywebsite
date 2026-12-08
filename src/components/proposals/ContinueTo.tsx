import Link from "next/link";
import { links, pages } from "@/content/site";

type Href = (typeof pages)[number]["href"];

/**
 * Proposal "continue" (src/content/proposals.ts), as Dr. Joy's December 7 mockup sets it, worded as
 * her December 6 lists ask: a slim row just above the footer, after the page's closing section, a
 * thin line across, then "Next: <page>" with an arrow on the right. The order is the main
 * navigation's (Home, Meet Dr. Joy, Speaking, Hands-On Education, Industry Collaborations,
 * Insights), and Insights leads on to Instrumental (`links.instrumental`). The arrow is diagonal:
 * it leads to another page (Dr. Joy's arrow rule). Hidden until the proposal is on
 * (src/styles/proposals.css).
 */
export function ContinueTo({ from }: { from: Href }) {
  const i = pages.findIndex((page) => page.href === from);
  const next = i < pages.length - 1 ? pages[i + 1] : { label: "Instrumental", href: links.instrumental };
  return (
    <nav className="pz-next" aria-label="Next page">
      <div className="dj-wrap">
        <Link className="pz-next-link" href={next.href}>
          <span className="pz-next-kicker">Next:</span> <span className="pz-next-name">{next.label}</span>
          <span className="pz-next-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </nav>
  );
}
