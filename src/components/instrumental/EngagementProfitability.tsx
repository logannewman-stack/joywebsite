import { booking } from "./content";

/** The Profitability engagement panel (a tab panel under How We Work), with its PDF brief. */
export function EngagementProfitability() {
  return (
    <div
      id="engagementDetail2"
      role="tabpanel"
      aria-labelledby="offerTab2"
      className="offer-expansion v6-expansion engagement-panel"
      tabIndex={0}
      hidden
    >
      <div className="engagement-head">
        <div className="engagement-head-main">
          <div className="tag">PROFITABILITY / INTEGRATED</div>
          <h3>Connect clinical performance to sustainable business value.</h3>
          <p>
            A longer-term strategic relationship combining Protocols and Performance with department-level operating and financial insight.
            We work with leadership on the relationship between clinical systems, execution, collections, and appropriately resourced
            expenses.
          </p>
        </div>
        <aside className="engagement-time">
          <span className="engagement-time-label">ENGAGEMENT AT A GLANCE</span>
          <strong>Typically 6–12 months · Strategic relationship</strong>
          <span>Each engagement is tailored to the needs of the practice. No required all-or-nothing purchase.</span>
        </aside>
      </div>
      <div className="engagement-details">
        <div className="engagement-left">
          <div className="engagement-minihead">WHEN THIS MAY BE THE RIGHT FIT</div>
          <p className="engagement-who">
            Practice owners, group leaders, and DSOs seeking ongoing strategic advisory rather than a one-time protocol project or training
            day.
          </p>
          <div className="engagement-minihead">POSSIBLE DELIVERABLES</div>
          <ul className="engagement-deliverables">
            <li>Strategic priorities and a scoped advisory roadmap</li>
            <li>Agreed clinical-system and training workstreams</li>
            <li>Leadership check-ins and agreed performance reviews</li>
          </ul>
        </div>
        <div className="engagement-right">
          <div className="engagement-minihead">WHAT WORKING TOGETHER CAN LOOK LIKE</div>
          <ol className="engagement-steps">
            <li>
              <span className="engagement-step-no">01</span>
              <div>
                <b>{"Assess & prioritize"}</b>
                <p>Review clinical systems, team capacity, department measures, and leadership priorities.</p>
              </div>
            </li>
            <li>
              <span className="engagement-step-no">02</span>
              <div>
                <b>{"Align & enable"}</b>
                <p>Advance scoped protocols, team development, and workflow improvements.</p>
              </div>
            </li>
            <li>
              <span className="engagement-step-no">03</span>
              <div>
                <b>{"Review & refine"}</b>
                <p>Discuss agreed measures, barriers, and opportunities with leadership over time.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
      <div className="engagement-scope">
        <b>A note on scope.</b> Specific phases, data access, measures, fees, and responsibilities are agreed in the contract. Departmental
        contribution is not practice adjusted EBITDA; earnings and valuation improvements are not guaranteed.
      </div>
      <div className="engagement-actions">
        <div className="engagement-actions-intro">
          <strong>Want a closer look?</strong>
          <span>Read the service brief or discuss the best place to begin.</span>
        </div>
        <div className="engagement-buttons">
          <a
            className="btn"
            href="/media/instrumental/instrumental-profitability-advisory-brief.pdf"
            download="Instrumental_Profitability_Advisory_Brief.pdf"
            id="downloadOffer2"
            aria-label="Download the Profitability engagement brief PDF"
          >
            Download Profitability Brief <span aria-hidden="true">↓</span>
          </a>
          <a
            className="btn secondary"
            href={booking}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Schedule a conversation about Profitability"
          >
            Discuss Profitability <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <nav className="engagement-compare" aria-label="Compare another P3 engagement">
        <span>ALSO EXPLORE</span>
        <a href="#offers" data-offer-jump="0">
          Protocols <span aria-hidden="true">→</span>
        </a>
        <a href="#offers" data-offer-jump="1">
          Performance <span aria-hidden="true">→</span>
        </a>
      </nav>
    </div>
  );
}
