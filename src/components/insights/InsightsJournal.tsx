/** "From Dr. Joy" on marble: the three forthcoming posts. */
export function InsightsJournal() {
  return (
    <section className="is-section is-journal" id="journal">
      <div className="dj-wrap">
        <div className="is-head-row reveal">
          <div>
            <span className="dj-label">01 / From Dr. Joy</span>
            <h2>From Dr. Joy</h2>
          </div>
          <p>
            My perspectives on clinical practice, education, and the evolving landscape of dental hygiene. A space to examine the evidence,
            challenge conventional thinking, and continue conversations that matter to our profession.
          </p>
        </div>
        <div className="ins-editorial-bar reveal">
          <span className="dj-label dj-label--plain ins-editorial-mark">A NOTE FROM THE OPERATORY AND BEYOND</span>
          <p>Clinical questions. Professional perspectives. Practical conversations worth continuing.</p>
        </div>
        <div className="is-post-grid">
          <article className="is-post reveal">
            <span aria-hidden="true" className="ins-post-symbol">✦</span>
            <div className="post-meta">
              <span>Clinical care</span>
              <span>01</span>
            </div>
            <h3>Peri-Implant Mishaps: Where Treatment Starts</h3>
            <p>What two guidelines agree on, and where air polishing fits.</p>
            <div className="post-bottom">FORTHCOMING</div>
          </article>
          <article className="is-post reveal">
            <span aria-hidden="true" className="ins-post-symbol">↗</span>
            <div className="post-meta">
              <span>Education</span>
              <span>02</span>
            </div>
            <h3>Why Hygienists Need Hands-On Training</h3>
            <p>What the research says about learning a clinical skill.</p>
            <div className="post-bottom">FORTHCOMING</div>
          </article>
          <article className="is-post reveal">
            <span aria-hidden="true" className="ins-post-symbol">◎</span>
            <div className="post-meta">
              <span>The profession</span>
              <span>03</span>
            </div>
            <h3>The State of Dental Hygiene: Who Will Be Allowed to Scale</h3>
            <p>Dental assistant scaling laws, the accreditation proposal, and what hygienists can do now.</p>
            <div className="post-bottom">FORTHCOMING</div>
          </article>
        </div>
        <div className="ins-journal-end">
          {/* Hidden in the approved design (its stylesheet sets display: none); kept, hidden, for the client's decision. */}
          <p className="is-draft-note" data-review-note hidden>The first three posts are in development. Full articles will appear here when published.</p>
          <a className="dj-link" href="#published">
            EXPLORE PUBLISHED WORK <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
