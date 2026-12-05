import Link from "next/link";
import { Fragment } from "react";
import { articles } from "@/components/insights/content";

/** The order the names are set in: the profession's journals first, then the trade titles. */
const ORDER = ["RDH Magazine", "Dimensions of Dental Hygiene", "Journal of Dental Hygiene", "Inside Dental Hygiene", "Dental Economics", "Dentaltown"];

/** Only publications the Insights page lists an article in (the name before " · " in an article's meta line). */
const listed = new Set(articles.map((article) => article.meta.split(" · ")[0]));
const publications = ORDER.filter((name) => listed.has(name));

/**
 * Proposal "publications" (src/content/proposals.ts): one quiet line under Home's opening naming
 * the publications Dr. Joy has written for, set as type (no logos), leading to her published work
 * on Insights. Hidden until the proposal is on (src/styles/proposals.css).
 */
export function PublishedIn() {
  return (
    <div className="pz-pub">
      <div className="dj-wrap">
        <Link className="pz-pub-link" href="/insights#published">
          <span className="dj-label pz-pub-label">Published in</span>
          <span className="pz-pub-names">
            {publications.map((name, i) => (
              <Fragment key={name}>
                {i > 0 && " "}
                <span>
                  {i > 0 && <i aria-hidden="true" />}
                  {name}
                </span>
              </Fragment>
            ))}
          </span>
          <span className="pz-pub-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </div>
  );
}
