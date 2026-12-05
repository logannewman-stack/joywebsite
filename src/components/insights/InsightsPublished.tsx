import { articles, bookChapters } from "./content";

const two = (n: number) => String(n).padStart(2, "0");

/** Screen-reader context for a link's short label: what it opens, and that it opens in a new tab. */
function LinkContext({ title }: { title: string }) {
  return <span className="dj-visually-hidden">{`: ${title} (opens in a new tab)`}</span>;
}

/**
 * Published Work on black: the filterable article list and the four book
 * chapters. Both lists come from content.ts: an item with an `href` becomes a
 * link (the whole row or card answers a click), one without keeps its note.
 */
export function InsightsPublished() {
  return (
    <section className="is-section is-published" id="published">
      <div className="dj-wrap">
        {/* The introduction and the list share a row, so the pinned introduction stops before the book chapters. */}
        <div className="is-published-layout">
          <div className="is-pub-head reveal">
            <span className="dj-label dj-label--on-dark">02 / Published work</span>
            <h2>Published Work.</h2>
            <p className="is-intro">
              Contributions to clinical literature, professional publications, and books exploring the science, practice, education, and
              business of dentistry.
            </p>
            <p className="is-small">Explore the collection by publication type.</p>
            <WorkMark />
          </div>
          <div className="is-pub-list reveal">
            <div aria-label="Filter published work" className="is-tabs" role="group">
              <button aria-pressed="true" className="is-filter" type="button" data-show="all">
                All
              </button>
              <button aria-pressed="false" className="is-filter" type="button" data-show="article">
                Articles
              </button>
              <button aria-pressed="false" className="is-filter" type="button" data-show="chapter">
                Book Chapters
              </button>
            </div>
            <ul className="is-works" role="list">
              {articles.map((article, i) => (
                <li className={article.href ? "is-work is-work--linked" : "is-work"} data-type="article" key={article.title}>
                  <span className="is-work-number">{two(i + 1)}</span>
                  <div>
                    <div className="is-work-title">{article.title}</div>
                    {article.metaNote && !article.href ? (
                      <div className="is-work-meta" data-review-note>
                        {`${article.meta} · ${article.metaNote}`}
                      </div>
                    ) : (
                      <div className="is-work-meta">{article.meta}</div>
                    )}
                  </div>
                  {article.href ? (
                    <a className="is-work-link is-work-go" href={article.href} rel="noopener noreferrer" target="_blank">
                      Read article
                      <LinkContext title={article.title} /> <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="is-work-link is-soon" data-review-note>
                      Link not yet available
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="is-archive">A selection from my wider body of published work.</p>
          </div>
        </div>
        <div className="ins-book-feature reveal" data-type="chapter" id="book-chapters">
          <div className="ins-book-head">
            <div>
              <span className="dj-label dj-label--on-dark">BOOK CONTRIBUTIONS</span>
              <h3>Book chapters.</h3>
            </div>
            <p>Four contributions to clinical education, patient care, and the business of dentistry.</p>
          </div>
          <div className="ins-book-grid">
            {bookChapters.map((chapter, i) => (
              <article className={chapter.href ? "ins-book-card ins-book-card--linked" : "ins-book-card"} key={chapter.title}>
                <span aria-hidden="true" className="ins-book-icon">
                  {chapter.icon}
                </span>
                <span className="ins-book-no">{`${two(i + 1)} / BOOK CHAPTER`}</span>
                <h4>{chapter.title}</h4>
                {chapter.detailNote && !chapter.href ? (
                  <p data-review-note>{`${chapter.detail} · ${chapter.detailNote}`}</p>
                ) : (
                  <p>{chapter.detail}</p>
                )}
                {chapter.href ? (
                  <a className="ins-book-status ins-book-go" href={chapter.href} rel="noopener noreferrer" target="_blank">
                    View chapter
                    <LinkContext title={chapter.title} /> <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="ins-book-status" data-review-note>
                    PUBLICATION DETAILS TO CONFIRM
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The large arrow under the section's introduction. The design sets it as a
 * 90px text glyph; drawn here so it looks the same on every device.
 */
function WorkMark() {
  return (
    <svg aria-hidden="true" className="ins-work-mark" viewBox="0 0 48 48" fill="none" focusable="false">
      <path d="M2 46 46 2M7 2h39v39" stroke="currentColor" strokeWidth="2.6" />
    </svg>
  );
}
