import { LineArt } from "./LineArt";

export function Insight() {
  return (
    <section className="v10-insight" id="clinical-to-market">
      <div className="dj-wrap">
        <div className="v10-insight-head">
          <div>
            <span className="dj-label ic-eyebrow reveal">Where clinical expertise meets industry</span>
            <h2 className="reveal">
              Clinical insight.
              <br />
              <span>Strategic application.</span>
            </h2>
          </div>
          <p className="reveal delay1">
            The clinical perspective connects what companies build, how they introduce it, and how professionals use it in practice.
          </p>
        </div>
        <div
          aria-label="Clinical insight connects to product strategy, commercialization, education, and adoption in practice"
          className="v10-diagram reveal"
          role="group"
        >
          <div className="v10-source">
            <span className="v10-diagram-kicker">THE FOUNDATION</span>
            <LineArt name="develop" />
            <h3>Clinical insight</h3>
            <p>{"Evidence, workflow, and the clinician's perspective."}</p>
          </div>
          {/* The connector: one line from the source to a junction, then a branch to each path. */}
          <div aria-hidden="true" className="v10-connector">
            <span className="v10-wire v10-trunk" />
            <span className="v10-wire v10-spine v10-spine--up" />
            <span className="v10-wire v10-spine v10-spine--down" />
            <span className="v10-wire v10-branch" />
            <span className="v10-wire v10-branch" />
            <span className="v10-wire v10-branch" />
            <span className="v10-wire v10-branch" />
            <span className="v10-junction" />
          </div>
          <div className="v10-paths">
            <div className="v10-path">
              <span className="v10-path-num">01</span>
              <LineArt name="position" />
              <div>
                <h3>Product strategy</h3>
                <p>Clinical relevance and market positioning</p>
              </div>
            </div>
            <div className="v10-path">
              <span className="v10-path-num">02</span>
              <LineArt name="introduce" />
              <div>
                <h3>Commercialization</h3>
                <p>Launch planning and professional engagement</p>
              </div>
            </div>
            <div className="v10-path">
              <span className="v10-path-num">03</span>
              <LineArt name="educate" />
              <div>
                <h3>Education</h3>
                <p>Clinical protocols and provider confidence</p>
              </div>
            </div>
            <div className="v10-path">
              <span className="v10-path-num">04</span>
              <LineArt name="engage" />
              <div>
                <h3>Adoption in practice</h3>
                <p>Workflow fit and feedback from the field</p>
              </div>
            </div>
          </div>
          <div className="v10-feedback">
            <span aria-hidden="true" className="v10-feedback-mark">
              ↺
            </span>
            <p>Feedback from practice informs the next decision.</p>
            <span>CONTINUOUS CLINICAL PERSPECTIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
