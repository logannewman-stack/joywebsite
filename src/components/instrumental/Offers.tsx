import { EngagementPerformance } from "./EngagementPerformance";
import { EngagementProfitability } from "./EngagementProfitability";
import { EngagementProtocols } from "./EngagementProtocols";

/** How We Work: three engagements as tabs, each with its scope, steps and downloadable brief. */
export function Offers() {
  return (
    <section className="offers" id="offers" aria-labelledby="offersHeading">
      <div className="shell">
        <div className="offers-intro">
          <div data-reveal="">
            <div className="tag">How We Work / engagement options</div>
            <h2 className="section-title serif" id="offersHeading">
              Three ways to work with Instrumental. <em>One connected system.</em>
            </h2>
          </div>
          <p>Choose a service to see what working together could look like, what may be delivered, and download a brief you can share.</p>
        </div>
        <div className="offer-cards" role="tablist" aria-label="P3 engagements">
          <button
            type="button"
            role="tab"
            id="offerTab0"
            aria-selected="true"
            aria-controls="engagementDetail0"
            tabIndex={0}
            className="offer-card"
            data-offer="0"
          >
            <span className="offer-no">01 / CLINICAL SYSTEMS</span>
            <h3>Protocols</h3>
            <p>Create, review, or redesign clinical standards and operating workflows that can guide consistent care.</p>
            <span className="arrow" aria-hidden="true">
              View engagement →
            </span>
          </button>
          <button
            type="button"
            role="tab"
            id="offerTab1"
            aria-selected="false"
            aria-controls="engagementDetail1"
            tabIndex={-1}
            className="offer-card"
            data-offer="1"
          >
            <span className="offer-no">02 / CLINICAL CAPABILITY</span>
            <h3>Performance</h3>
            <p>Focused hands-on training and calibration, available as a standalone engagement.</p>
            <span className="arrow" aria-hidden="true">
              View engagement →
            </span>
          </button>
          <button
            type="button"
            role="tab"
            id="offerTab2"
            aria-selected="false"
            aria-controls="engagementDetail2"
            tabIndex={-1}
            className="offer-card"
            data-offer="2"
          >
            <span className="offer-no">03 / INTEGRATED ADVISORY</span>
            <h3>Profitability</h3>
            <p>Strategic consulting connecting Protocols and Performance to operational and financial performance.</p>
            <span className="arrow" aria-hidden="true">
              View engagement →
            </span>
          </button>
        </div>
        <EngagementProtocols />
        <EngagementPerformance />
        <EngagementProfitability />
        <div className="engagement-continuity">
          <span>WHEREVER YOU START</span>
          <p>
            The three offers support the same principle: <b>protect the patient, the provider, and the practice.</b> The right first
            engagement depends on what your department already has.
          </p>
        </div>
      </div>
    </section>
  );
}
