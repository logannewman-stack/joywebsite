/** Published Work on black: the filterable article list and the four book chapters. */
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
              <li className="is-work" data-type="article">
                <span className="is-work-number">01</span>
                <div>
                  <div className="is-work-title">Silver Diamine Fluoride for Prevention of Endodontic Treatment in Adults</div>
                  <div className="is-work-meta">Dentaltown · January 2026</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">02</span>
                <div>
                  <div className="is-work-title">Air Polishing and Piezo Technology</div>
                  <div className="is-work-meta" data-review-note>
                    RDH Magazine · November 2025 · Exact title to verify
                  </div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">03</span>
                <div>
                  <div className="is-work-title">Perfectly Placed, Perfectly Sealed</div>
                  <div className="is-work-meta">RDH Magazine · March 2025 · Featured article</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">04</span>
                <div>
                  <div className="is-work-title">Dentinal Hypersensitivity: Contemporary Solutions for an Age-Old Issue</div>
                  <div className="is-work-meta">Dental Economics · September 2024</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">05</span>
                <div>
                  <div className="is-work-title">Revolutionizing Dental Care</div>
                  <div className="is-work-meta">Dimensions of Dental Hygiene · April 2024</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">06</span>
                <div>
                  <div className="is-work-title">Elevating Patient Care While Delivering Customer Satisfaction</div>
                  <div className="is-work-meta">Inside Dental Hygiene · 2023</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">07</span>
                <div>
                  <div className="is-work-title">
                    Instruments for Success: Using Hand Scalers, Ultrasonics, Handpieces and Lasers in Concert
                  </div>
                  <div className="is-work-meta">Inside Dental Hygiene · 2023</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">08</span>
                <div>
                  <div className="is-work-title">Seeing It Up Close and Personal: Exploring Magnification in Dentistry</div>
                  <div className="is-work-meta">Inside Dental Hygiene · 2023</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">09</span>
                <div>
                  <div className="is-work-title">Painless Progress: Innovation in Injections</div>
                  <div className="is-work-meta">Inside Dental Hygiene Master Class · 2023</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">10</span>
                <div>
                  <div className="is-work-title">Principles and Practices: Navigating Local Anesthesia in Dentistry</div>
                  <div className="is-work-meta">Inside Dental Hygiene Master Class · 2023</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">11</span>
                <div>
                  <div className="is-work-title">Advancing Careers Through Hands-On Education</div>
                  <div className="is-work-meta">Inside Dental Hygiene · 2023</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
              <li className="is-work" data-type="article">
                <span className="is-work-number">12</span>
                <div>
                  <div className="is-work-title">Uniting through Diversity</div>
                  <div className="is-work-meta">Journal of Dental Hygiene · April 2021</div>
                </div>
                <span className="is-work-link is-soon" data-review-note>
                  Link not yet available
                </span>
              </li>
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
            <article className="ins-book-card">
              <span aria-hidden="true" className="ins-book-icon">
                ▤
              </span>
              <span className="ins-book-no">01 / BOOK CHAPTER</span>
              <h4>Dental Exit Blueprint</h4>
              <p data-review-note>2026 · Chapter on hygiene and practice value · Publication status to confirm</p>
              <span className="ins-book-status" data-review-note>PUBLICATION DETAILS TO CONFIRM</span>
            </article>
            <article className="ins-book-card">
              <span aria-hidden="true" className="ins-book-icon">
                ✧
              </span>
              <span className="ins-book-no">02 / BOOK CHAPTER</span>
              <h4>Raving Patients Supercharged</h4>
              <p data-review-note>2026 · “The Reputation Built in the Hygiene Chair” · Status to confirm</p>
              <span className="ins-book-status" data-review-note>PUBLICATION DETAILS TO CONFIRM</span>
            </article>
            <article className="ins-book-card">
              <span aria-hidden="true" className="ins-book-icon">
                ◈
              </span>
              <span className="ins-book-no">03 / BOOK CHAPTER</span>
              <h4>The Full Arch Edge</h4>
              <p data-review-note>2026 · “The Unprotected Asset” · Status to confirm</p>
              <span className="ins-book-status" data-review-note>PUBLICATION DETAILS TO CONFIRM</span>
            </article>
            <article className="ins-book-card">
              <span aria-hidden="true" className="ins-book-icon">
                ✦
              </span>
              <span className="ins-book-no">04 / BOOK CHAPTER</span>
              <h4>Infection Control in the Dental Office in the Era of COVID-19</h4>
              <p>Springer Nature · 2024 · Chapter three with D. Cartee</p>
              <span className="ins-book-status" data-review-note>PUBLICATION DETAILS TO CONFIRM</span>
            </article>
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
