import { booking } from "./content";

/** The Protocols engagement panel (a tab panel under How We Work), with its PDF brief. */
export function EngagementProtocols() {
  return (
    <div
      id="engagementDetail0"
      role="tabpanel"
      aria-labelledby="offerTab0"
      className="offer-expansion v6-expansion engagement-panel"
      tabIndex={0}
    >
      <div className="engagement-head">
        <div className="engagement-head-main">
          <div className="tag">PROTOCOLS / STANDALONE</div>
          <h3>Create what is missing. Redesign what is not working.</h3>
          <p>
            We evaluate existing standards, identify clinical or operational gaps, and create or redesign evidence-informed pathways and
            workflows that teams can apply. This is a scoped advisory project—not a generic protocol binder.
          </p>
        </div>
        <aside className="engagement-time">
          <span className="engagement-time-label">ENGAGEMENT AT A GLANCE</span>
          <strong>Project-based · Scope-defined</strong>
          <span>Each engagement is tailored to the needs of the practice. No required all-or-nothing purchase.</span>
        </aside>
      </div>
      <div className="engagement-details">
        <div className="engagement-left">
          <div className="engagement-minihead">WHEN THIS MAY BE THE RIGHT FIT</div>
          <p className="engagement-who">
            Practices with missing, outdated, ineffective, or difficult-to-apply clinical standards. You may already have protocols and
            simply need them evaluated and redesigned.
          </p>
          <div className="engagement-minihead">POSSIBLE DELIVERABLES</div>
          <ul className="engagement-deliverables">
            <li>Clinical standards and decision pathways</li>
            <li>Workflow maps or quick-reference materials</li>
            <li>Documentation and coding-alignment recommendations</li>
          </ul>
        </div>
        <div className="engagement-right">
          <div className="engagement-minihead">WHAT WORKING TOGETHER CAN LOOK LIKE</div>
          <ol className="engagement-steps">
            <li>
              <span className="engagement-step-no">01</span>
              <div>
                <b>Review</b>
                <p>Assess current standards, decision rights, workflow friction, and documentation practices.</p>
              </div>
            </li>
            <li>
              <span className="engagement-step-no">02</span>
              <div>
                <b>Design</b>
                <p>Develop or refine evidence-informed clinical standards, pathways, and practical references.</p>
              </div>
            </li>
            <li>
              <span className="engagement-step-no">03</span>
              <div>
                <b>Confirm</b>
                <p>Review practice-specific decisions with clinical leadership and prepare agreed deliverables.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
      <div className="engagement-scope">
        <b>A note on scope.</b> Examples vary by agreement. Team training and implementation support are separate or expressly scoped.
        Dentists retain clinical diagnosis and treatment authorization; qualified billing and legal advisors retain their roles.
      </div>
      <div className="engagement-actions">
        <div className="engagement-actions-intro">
          <strong>Want a closer look?</strong>
          <span>Read the service brief or discuss the best place to begin.</span>
        </div>
        <div className="engagement-buttons">
          <a
            className="btn"
            href="/media/instrumental/instrumental-protocols-engagement-brief.pdf"
            download="Instrumental_Protocols_Engagement_Brief.pdf"
            id="downloadOffer0"
            aria-label="Download the Protocols engagement brief PDF"
          >
            Download Protocols Brief <span aria-hidden="true">↓</span>
          </a>
          <a
            className="btn secondary"
            href={booking}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Schedule a conversation about Protocols"
          >
            Discuss Protocols <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <nav className="engagement-compare" aria-label="Compare another P3 engagement">
        <span>ALSO EXPLORE</span>
        <a href="#offers" data-offer-jump="1">
          Performance <span aria-hidden="true">→</span>
        </a>
        <a href="#offers" data-offer-jump="2">
          Profitability <span aria-hidden="true">→</span>
        </a>
      </nav>
    </div>
  );
}
