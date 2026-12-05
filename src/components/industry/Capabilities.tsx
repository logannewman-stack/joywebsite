import Link from "next/link";
import { LineArt } from "./LineArt";

/**
 * "Five ways I support innovation": the stepper (five nodes that jump to their rows, through
 * next/link like every in-page link here) and the five capability rows. A pathway runs down the
 * rows' left edge from one row's dot to the next, and fills as the visitor reads down
 * (IndustryBehaviour; the line itself is drawn in CSS).
 */
export function Capabilities() {
  return (
    <section className="ic-capabilities" id="capabilities">
      <div className="dj-wrap">
        <span className="dj-label ic-eyebrow reveal">01 / What I do</span>
        <div className="ic-cap-heading">
          <h2 className="reveal">
            Five ways I
            <br />
            support innovation.
          </h2>
          <p className="reveal delay1">
            From the earliest product decisions to education and market introduction, clinical insight helps companies make more informed
            choices.
          </p>
        </div>
        <div aria-label="Five connected areas of clinical strategy expertise" className="ic-story reveal">
          <div className="ic-story-top">
            <span className="ic-story-kicker">THE CONNECTED PERSPECTIVE</span>
            <p>Different entry points. One clinical perspective.</p>
          </div>
          <div aria-label="Explore the five areas of expertise" className="ic-story-nodes" role="navigation">
            <span aria-hidden="true" className="ic-story-rail">
              <span className="ic-story-rail-fill" />
            </span>
            <Link className="ic-story-node is-active" href="#expertise-1">
              <span aria-hidden="true" className="ic-story-dot" />
              <span className="ic-story-num">01</span>
              <LineArt name="develop" />
              <strong>Develop</strong>
              <small>Clinical requirements</small>
            </Link>
            <Link className="ic-story-node" href="#expertise-2">
              <span aria-hidden="true" className="ic-story-dot" />
              <span className="ic-story-num">02</span>
              <LineArt name="position" />
              <strong>Position</strong>
              <small>Market relevance</small>
            </Link>
            <Link className="ic-story-node" href="#expertise-3">
              <span aria-hidden="true" className="ic-story-dot" />
              <span className="ic-story-num">03</span>
              <LineArt name="introduce" />
              <strong>Introduce</strong>
              <small>Launch support</small>
            </Link>
            <Link className="ic-story-node" href="#expertise-4">
              <span aria-hidden="true" className="ic-story-dot" />
              <span className="ic-story-num">04</span>
              <LineArt name="educate" />
              <strong>Educate</strong>
              <small>Clinical protocols</small>
            </Link>
            <Link className="ic-story-node" href="#expertise-5">
              <span aria-hidden="true" className="ic-story-dot" />
              <span className="ic-story-num">05</span>
              <LineArt name="engage" />
              <strong>Engage</strong>
              <small>Professional networks</small>
            </Link>
          </div>
          <div className="ic-story-bottom">
            <span aria-live="polite" className="ic-story-status">
              01 / 05 <b>Clinical Product Development</b>
            </span>
            <span className="ic-story-hint">
              Select a capability or scroll to explore <span aria-hidden="true">↓</span>
            </span>
          </div>
        </div>
        <div className="ic-services">
          <div className="ic-service reveal" id="expertise-1">
            <span aria-hidden="true" className="ic-path-dot" />
            <div className="ic-index">
              01 / 05
              <LineArt name="develop" />
            </div>
            <h3>{"Clinical Product Development & Innovation Advisory"}</h3>
            <div>
              <div className="service-body">
                <span className="service-label">THE WORK</span>
                <p>
                  I help product teams assess how proposed features and workflows fit everyday dental hygiene practice, identify gaps in
                  clinical assumptions, and clarify requirements before decisions are finalized.
                </p>
              </div>
              <div className="service-detail">
                <span className="service-label">POSSIBLE DELIVERABLES</span>
                <p>
                  Clinical requirements review; periodontal and hygiene workflow mapping; prototype feedback; prioritized recommendations
                  for product teams.
                </p>
              </div>
              <div className="service-outcome">
                <span className="service-label">THE VALUE</span>
                <p>A prioritized set of clinical requirements and workflow considerations the product team can act on.</p>
              </div>
            </div>
          </div>
          <div className="ic-service reveal" id="expertise-2">
            <span aria-hidden="true" className="ic-path-dot" />
            <div className="ic-index">
              02 / 05
              <LineArt name="position" />
            </div>
            <h3>{"Product Positioning & Market Strategy"}</h3>
            <div>
              <div className="service-body">
                <span className="service-label">THE WORK</span>
                <p>
                  I evaluate the clinical problem a product solves, the benefits clinicians notice, competitive alternatives, and adoption
                  barriers. Then I help refine the message without sacrificing clinical accuracy.
                </p>
              </div>
              <div className="service-detail">
                <span className="service-label">POSSIBLE DELIVERABLES</span>
                <p>
                  Clinician pain-point analysis; competitive landscape review; product differentiation; positioning and messaging
                  recommendations.
                </p>
              </div>
              <div className="service-outcome">
                <span className="service-label">THE VALUE</span>
                <p>Clearer product messaging aligned with the benefits and concerns clinicians consider.</p>
              </div>
            </div>
          </div>
          <div className="ic-service reveal" id="expertise-3">
            <span aria-hidden="true" className="ic-path-dot" />
            <div className="ic-index">
              03 / 05
              <LineArt name="introduce" />
            </div>
            <h3>{"Product Commercialization & Launch Support"}</h3>
            <div>
              <div className="service-body">
                <span className="service-label">THE WORK</span>
                <p>
                  I help align clinical education, marketing, events, and sales for product introduction, including adapting existing
                  offerings to U.S. professional expectations when appropriate.
                </p>
              </div>
              <div className="service-detail">
                <span className="service-label">POSSIBLE DELIVERABLES</span>
                <p>
                  Clinical launch recommendations; U.S. education and workflow adaptation; booth and event activation planning; sales and
                  educator readiness.
                </p>
              </div>
              <div className="service-outcome">
                <span className="service-label">THE VALUE</span>
                <p>A clinical launch plan with clearer education priorities and professional engagement activities.</p>
              </div>
            </div>
          </div>
          <div className="ic-service reveal" id="expertise-4">
            <span aria-hidden="true" className="ic-path-dot" />
            <div className="ic-index">
              04 / 05
              <LineArt name="educate" />
            </div>
            <h3>{"Clinical Education & Protocol Development"}</h3>
            <div>
              <div className="service-body">
                <span className="service-label">THE WORK</span>
                <p>
                  I translate clinical evidence and product information into education and practical protocols that help clinicians
                  understand when, why, and how to use an innovation appropriately.
                </p>
              </div>
              <div className="service-detail">
                <span className="service-label">POSSIBLE DELIVERABLES</span>
                <p>CE curriculum; hands-on training; webinars; product application guidance; clinical protocols; trainer education.</p>
              </div>
              <div className="service-outcome">
                <span className="service-label">THE VALUE</span>
                <p>Training and clinical resources that connect product knowledge with appropriate patient care.</p>
              </div>
            </div>
          </div>
          <div className="ic-service reveal" id="expertise-5">
            <span aria-hidden="true" className="ic-path-dot" />
            <div className="ic-index">
              05 / 05
              <LineArt name="engage" />
            </div>
            <h3>{"KOL Development & Professional Engagement"}</h3>
            <div>
              <div className="service-body">
                <span className="service-label">THE WORK</span>
                <p>
                  I serve as a clinical KOL and educator and help companies define, prepare, and support effective advocate programs.
                  Professional engagement should create relevant conversation and communicate clinical information responsibly.
                </p>
              </div>
              <div className="service-detail">
                <span className="service-label">POSSIBLE DELIVERABLES</span>
                <p>
                  Direct KOL engagements; KOL role definition and recruitment support; educator onboarding and training; conference
                  collaboration; professional engagement initiatives.
                </p>
              </div>
              <div className="service-outcome">
                <span className="service-label">THE VALUE</span>
                <p>
                  Credible professional engagement and clearer clinical messages, with defined roles and appropriate education for
                  advocates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
