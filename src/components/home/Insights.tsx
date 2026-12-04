import Link from "next/link";
import type { CSSProperties } from "react";

/**
 * "Ideas worth sharing": the invitation to Insights and three selected pieces.
 * The three pieces are titles, not links: the approved design gives them no
 * destination, and Insights lists them as forthcoming or not yet linked.
 */
export function Insights() {
  return (
    <section className="insights" id="insights">
      <div className="dj-wrap insights-grid">
        <div className="reveal">
          <span className="dj-label">FROM DR. JOY</span>
          <h2>Ideas worth sharing.</h2>
          <p>Selected writing on clinical decisions, professional education, and practice value.</p>
          <Link className="dj-link" href="/insights">
            EXPLORE ALL INSIGHTS <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="reveal" style={{ "--delay": "150ms" } as CSSProperties}>
          {/* Its own delay: the column's 150ms would otherwise be inherited. */}
          <div className="article reveal" style={{ "--delay": "0ms" } as CSSProperties}>
            <span>BOOK CHAPTER · 2026</span>
            <h3>Dental Exit Blueprint</h3>
          </div>
          <div className="article reveal" style={{ "--delay": "150ms" } as CSSProperties}>
            <span>CLINICAL EDUCATION</span>
            <h3>Why Hygienists Need Hands-On Training</h3>
          </div>
          <div className="article reveal" style={{ "--delay": "300ms" } as CSSProperties}>
            <span>RDH MAGAZINE</span>
            <h3>Perfectly Placed, Perfectly Sealed</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
