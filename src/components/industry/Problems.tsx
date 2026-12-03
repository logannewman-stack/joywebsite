export function Problems() {
  return (
    <section className="ic-problems" id="problems">
      <div className="dj-wrap">
        <span className="dj-label ic-eyebrow reveal">Before the deliverables</span>
        <div className="ic-problems-intro">
          <h2 className="reveal">The questions companies bring to the table.</h2>
          <p className="reveal delay1">
            The right work starts with the problem: a new product, a message that is not connecting, or a gap between what a company offers
            and what clinicians need.
          </p>
        </div>
        <div className="ic-question-grid">
          <article className="ic-question reveal">
            <span aria-hidden="true" className="v6-editorial-icon">
              <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35" viewBox="0 0 24 24">
                <rect height="7" rx="1" width="7" x="3" y="3" />
                <rect height="7" rx="1" width="7" x="14" y="14" />
                <path d="M10 6.5h5a3 3 0 0 1 3 3V14" />
                <path d="M15 11l3 3 3-3" />
              </svg>
            </span>
            <span>01 / DEVELOPMENT</span>
            <h3>Will this make sense in the operatory?</h3>
            <p>{"Translate the clinician's workflow into requirements before product features are finalized."}</p>
          </article>
          <article className="ic-question reveal delay1">
            <span aria-hidden="true" className="v6-editorial-icon">
              <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1" />
              </svg>
            </span>
            <span>02 / POSITIONING</span>
            <h3>Are we communicating the benefit that matters?</h3>
            <p>Identify what clinicians value, where the message misses, and how to distinguish the product.</p>
          </article>
          <article className="ic-question reveal delay2">
            <span aria-hidden="true" className="v6-editorial-icon">
              <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35" viewBox="0 0 24 24">
                <path d="M4 17l3.5-3.5M6.5 21l3.5-3.5" />
                <path d="M10 15c1-5 5.5-9.5 11-12-2.5 5.5-7 10-12 11l-3 3-1-5 5-3z" />
                <path d="M14 10h.01" />
                <path d="M3 20l-1 2" />
              </svg>
            </span>
            <span>03 / LAUNCH</span>
            <h3>How do we introduce this responsibly?</h3>
            <p>Connect the clinical rationale, education, and professional engagement behind a market introduction.</p>
          </article>
          <article className="ic-question reveal delay3">
            <span aria-hidden="true" className="v6-editorial-icon">
              <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35" viewBox="0 0 24 24">
                <path d="M3 12h4l3-6 4 12 3-6h4" />
              </svg>
            </span>
            <span>04 / ADOPTION</span>
            <h3>{"Why isn't the product being used?"}</h3>
            <p>Explore barriers in confidence, technique, workflow, and product understanding.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
