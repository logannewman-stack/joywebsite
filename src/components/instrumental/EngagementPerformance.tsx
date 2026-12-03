import { booking } from "./content";

/** The Performance engagement panel (a tab panel under How We Work), with its PDF brief. */
export function EngagementPerformance() {
  return (
    <div
      id="engagementDetail1"
      role="tabpanel"
      aria-labelledby="offerTab1"
      className="offer-expansion v6-expansion engagement-panel"
      tabIndex={0}
      hidden
    >
      <div className="engagement-head">
        <div className="engagement-head-main">
          <div className="tag">PERFORMANCE / STANDALONE</div>
          <h3>Strengthen capability. Make execution real.</h3>
          <p>
            Focused, hands-on training that develops clinical judgment, instrumentation, calibration, communication, and practical workflow
            skills. Performance is available independently—even when the practice already has excellent standards.
          </p>
        </div>
        <aside className="engagement-time">
          <span className="engagement-time-label">ENGAGEMENT AT A GLANCE</span>
          <strong>Focused training · Customized format</strong>
          <span>Each engagement is tailored to the needs of the practice. No required all-or-nothing purchase.</span>
        </aside>
      </div>
      <div className="engagement-details">
        <div className="engagement-left">
          <div className="engagement-minihead">WHEN THIS MAY BE THE RIGHT FIT</div>
          <p className="engagement-who">
            Clinical teams that know the standards but need more consistent application, confidence, technique, or workflow execution.
          </p>
          <div className="engagement-minihead">POSSIBLE DELIVERABLES</div>
          <ul className="engagement-deliverables">
            <li>Customized clinical training experience</li>
            <li>Guided instruction and skills practice</li>
            <li>Agreed learning takeaways and next-step recommendations</li>
          </ul>
        </div>
        <div className="engagement-right">
          <div className="engagement-minihead">WHAT WORKING TOGETHER CAN LOOK LIKE</div>
          <ol className="engagement-steps">
            <li>
              <span className="engagement-step-no">01</span>
              <div>
                <b>Define</b>
                <p>Identify training goals, participants, and clinical priorities with practice leadership.</p>
              </div>
            </li>
            <li>
              <span className="engagement-step-no">02</span>
              <div>
                <b>Prepare</b>
                <p>Tailor demonstrations, guided practice, and learning materials to the team.</p>
              </div>
            </li>
            <li>
              <span className="engagement-step-no">03</span>
              <div>
                <b>Deliver</b>
                <p>Teach, demonstrate, and provide guided hands-on practice and feedback.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
      <div className="engagement-scope">
        <b>A note on scope.</b> Sessions, participants, travel, training materials, and any coaching or post-training follow-up are defined
        by scope. Performance does not require a preceding Protocols purchase.
      </div>
      <div className="engagement-actions">
        <div className="engagement-actions-intro">
          <strong>Want a closer look?</strong>
          <span>Read the service brief or discuss the best place to begin.</span>
        </div>
        <div className="engagement-buttons">
          <a
            className="btn"
            href="/media/instrumental/instrumental-performance-training-brief.pdf"
            download="Instrumental_Performance_Training_Brief.pdf"
            id="downloadOffer1"
            aria-label="Download the Performance engagement brief PDF"
          >
            Download Performance Brief <span aria-hidden="true">↓</span>
          </a>
          <a
            className="btn secondary"
            href={booking}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Schedule a conversation about Performance"
          >
            Discuss Performance <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <nav className="engagement-compare" aria-label="Compare another P3 engagement">
        <span>ALSO EXPLORE</span>
        <a href="#offers" data-offer-jump="0">
          Protocols <span aria-hidden="true">→</span>
        </a>
        <a href="#offers" data-offer-jump="2">
          Profitability <span aria-hidden="true">→</span>
        </a>
      </nav>
    </div>
  );
}
