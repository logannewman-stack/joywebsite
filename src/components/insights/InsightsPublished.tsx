import { articles, bookContributions } from "./content";

const two = (n: number) => String(n).padStart(2, "0");

/** Screen-reader context for a link's short label: what it opens, and that it opens in a new tab. */
function LinkContext({ title }: { title: string }) {
  return <span className="dj-visually-hidden">{`: ${title} (opens in a new tab)`}</span>;
}

/**
 * Published Work on true black: the selected articles and the four book
 * contributions. Both lists come from content.ts: an item with an `href` is a
 * link (the whole row or card answers a click).
 */
export function InsightsPublished() {
  return (
    <section className="is-section is-published" id="published">
      <div className="dj-wrap">
        {/* The introduction and the list share a row, so the pinned introduction stops before the book contributions. */}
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
            <h3 className="dj-label dj-label--on-dark is-works-label">Selected Articles</h3>
            <ul className="is-works" role="list">
              {articles.map((article, i) => (
                <li className={article.href ? "is-work is-work--linked" : "is-work"} key={article.title}>
                  <span className="is-work-number">{two(i + 1)}</span>
                  <div>
                    <div className="is-work-title">{article.title}</div>
                    <div className="is-work-meta">{article.meta}</div>
                  </div>
                  {article.href ? (
                    <a className="is-work-link is-work-go" href={article.href} rel="noopener noreferrer" target="_blank">
                      {article.linkLabel ?? "Read the article"}
                      <LinkContext title={article.title} /> <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="is-archive">A selection from my wider body of published work.</p>
          </div>
        </div>
        <div className="ins-book-feature reveal" id="book-contributions">
          <div className="ins-book-head">
            <div>
              <span className="dj-label dj-label--on-dark">BOOK CONTRIBUTIONS</span>
              <h3>Book contributions.</h3>
            </div>
            <p>Four contributions to clinical education, patient care, and the business of dentistry.</p>
          </div>
          <div className="ins-book-grid">
            {bookContributions.map((book, i) => (
              <article className={book.href ? "ins-book-card ins-book-card--linked" : "ins-book-card"} key={book.title}>
                <span aria-hidden="true" className="ins-book-icon">
                  {book.icon}
                </span>
                <span className="ins-book-no">{`${two(i + 1)} / BOOK CONTRIBUTION`}</span>
                <h4>{book.title}</h4>
                {book.by ? <p className="ins-book-by">{book.by}</p> : null}
                <p>{`${book.status} · ${book.contribution}`}</p>
                {book.href ? (
                  <a className="ins-book-status ins-book-go" href={book.href} rel="noopener noreferrer" target="_blank">
                    {book.linkLabel ?? "Book page"}
                    <LinkContext title={book.title} /> <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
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
