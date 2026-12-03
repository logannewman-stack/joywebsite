/**
 * 04 / The foundation behind the work: three categories of credentials behind
 * one set of tabs. MeetBehaviour switches the panels (arrow keys, Home and End
 * move between tabs). Without scripts all three panels are shown one after
 * another.
 */
export function MeetEducation() {
  return (
    <section className="section portfolio" id="education">
      <div className="dj-wrap">
        <div className="folio-intro">
          <div>
            <span className="dj-label">04 / The foundation behind the work</span>
            <h2>Education, leadership, and service.</h2>
          </div>
          <p>Study. Practice. Lead. Give back. Explore the experiences that shaped my work.</p>
        </div>
        <div className="ep-portfolio">
          <div className="ep-tabs" role="tablist" aria-label="Professional portfolio">
            <button type="button" className="ep-tab" id="ep-tab-0" role="tab" aria-selected="true" aria-controls="ep-panel-0" tabIndex={0}>
              <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="m2 9 10-5 10 5-10 5z" />
                <path d="M6 11v5c3 3 9 3 12 0v-5M22 9v7" />
              </svg>
              <span>Education</span>
            </button>
            <button
              type="button"
              className="ep-tab"
              id="ep-tab-1"
              role="tab"
              aria-selected="false"
              aria-controls="ep-panel-1"
              tabIndex={-1}
            >
              <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="9" cy="8" r="3" />
                <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" />
              </svg>
              <span>{"Leadership & service"}</span>
            </button>
            <button
              type="button"
              className="ep-tab"
              id="ep-tab-2"
              role="tab"
              aria-selected="false"
              aria-controls="ep-panel-2"
              tabIndex={-1}
            >
              <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2zM12 6v15" />
              </svg>
              <span>{"Advisory & academic roles"}</span>
            </button>
          </div>
          <div className="ep-content">
            <div className="ep-panel is-current" id="ep-panel-0" role="tabpanel" aria-labelledby="ep-tab-0" tabIndex={0}>
              <div className="ep-cards">
                <div className="ep-card">
                  <strong>Doctor of Health Science (DHSc)</strong>
                  <p>Nova Southeastern University</p>
                </div>
                <div className="ep-card">
                  <strong>Master of Health Science (MHSc), Forensic Investigative Science</strong>
                  <p>Nova Southeastern University</p>
                </div>
                <div className="ep-card">
                  <strong>Bachelor of Science in Dental Hygiene</strong>
                  <p>University of Maryland School of Dentistry</p>
                </div>
                <div className="ep-card">
                  <strong>Certificate in Dental Hygiene</strong>
                  <p>Howard University</p>
                </div>
              </div>
            </div>
            <div className="ep-panel" id="ep-panel-1" role="tabpanel" aria-labelledby="ep-tab-1" tabIndex={0}>
              <div className="ep-cards">
                <div className="ep-card">
                  <strong>Maryland State Board of Dental Examiners</strong>
                  <p>Former member</p>
                </div>
                <div className="ep-card">
                  <strong>ADEX</strong>
                  <p>Consultant examiner</p>
                </div>
                <div className="ep-card">
                  <strong>Maryland Dental Action Coalition</strong>
                  <p>Treasurer, Executive Board</p>
                </div>
                <div className="ep-card">
                  <strong>Mid Atlantic P.A.N.D.A. Coalition</strong>
                  <p>Vice President, Executive Board</p>
                </div>
              </div>
            </div>
            <div className="ep-panel" id="ep-panel-2" role="tabpanel" aria-labelledby="ep-tab-2" tabIndex={0}>
              <div className="ep-cards">
                <div className="ep-card">
                  <strong>RDH Magazine</strong>
                  <p>Advisory board member</p>
                </div>
                <div className="ep-card">
                  <strong>Inside Dental Hygiene</strong>
                  <p>Advisory board member</p>
                </div>
                <div className="ep-card">
                  <strong>GUM RDH Advisory Board</strong>
                  <p>Advisory board member</p>
                </div>
                <div className="ep-card">
                  <strong>Fortis College</strong>
                  <p>Former Program Chair, Dental Hygiene</p>
                </div>
                <div className="ep-card">
                  <strong>American Denturist School</strong>
                  <p>Former faculty</p>
                </div>
              </div>
            </div>
          </div>
          <p className="ep-hint">Select a category to explore.</p>
        </div>
      </div>
    </section>
  );
}
