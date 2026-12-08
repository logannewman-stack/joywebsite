/**
 * "What changes after Dr. Joy speaks": four outcomes that drive the diagram
 * beside them (choose one, or scroll and the list follows), then Dr. Glenn Vo's
 * endorsement.
 */
export function Outcomes() {
  return (
    <section className="outcomes" id="outcomes">
      <div className="container">
        <div className="outcomes-header motion-reveal">
          <div>
            <div className="dj-label">The difference</div>
            <h2 className="section-title">What changes after Dr. Joy speaks.</h2>
          </div>
          <p>
            Attendees leave with practical ways to assess patient risk, explain findings clearly, and make more consistent care decisions
            as a team.
          </p>
        </div>
        <div className="impact-shell">
          <div className="outcome-grid">
            <article className="outcome active" data-impact="0">
              <span className="number">01 / EVIDENCE</span>
              <h3>
                <button aria-pressed="true" className="impact-select" type="button">
                  Evidence they can use <span aria-hidden="true">↗</span>
                </button>
              </h3>
              <p>Research connected to everyday assessment, patient risk, and treatment decisions.</p>
            </article>
            <article className="outcome" data-impact="1">
              <span className="number">02 / CONFIDENCE</span>
              <h3>
                <button aria-pressed="false" className="impact-select" type="button">
                  Clinical confidence <span aria-hidden="true">↗</span>
                </button>
              </h3>
              <p>A clearer understanding of what clinicians see, what it means, and what they recommend.</p>
            </article>
            <article className="outcome" data-impact="2">
              <span className="number">03 / COMMUNICATION</span>
              <h3>
                <button aria-pressed="false" className="impact-select" type="button">
                  A shared language <span aria-hidden="true">↗</span>
                </button>
              </h3>
              <p>Better ways to explain findings to patients and bring consistency to team conversations.</p>
            </article>
            <article className="outcome" data-impact="3">
              <span className="number">04 / BUSINESS</span>
              <h3>
                <button aria-pressed="false" className="impact-select" type="button">
                  Business literacy <span aria-hidden="true">↗</span>
                </button>
              </h3>
              <p>A stronger connection between consistent clinical care, measured performance, and practice value.</p>
            </article>
          </div>
          <div className="impact-visual">
            <div className="motion-kicker">BEYOND THE STAGE</div>
            <svg aria-hidden="true" viewBox="0 0 480 320">
              <path className="impact-path active" d="M240 160 C240 65 82 160 82 65" data-i="0" />
              <path className="impact-path" d="M240 160 C240 65 398 160 398 65" data-i="1" />
              <path className="impact-path" d="M240 160 C240 255 82 160 82 255" data-i="2" />
              <path className="impact-path" d="M240 160 C240 255 398 160 398 255" data-i="3" />
              <circle className="impact-orbit" cx="240" cy="160" r="70" />
              <circle className="impact-core" cx="240" cy="160" r="57" />
              <text className="impact-center" textAnchor="middle" x="240" y="154">
                CLINICAL
              </text>
              <text className="impact-center" textAnchor="middle" x="240" y="173">
                IMPACT
              </text>
              <g className="impact-node active" data-i="0" transform="translate(82,65)">
                <circle r="19" />
                <text textAnchor="middle" y="4">
                  01
                </text>
                <text className="node-label" textAnchor="middle" y="-32">
                  EVIDENCE
                </text>
              </g>
              <g className="impact-node" data-i="1" transform="translate(398,65)">
                <circle r="19" />
                <text textAnchor="middle" y="4">
                  02
                </text>
                <text className="node-label" textAnchor="middle" y="-32">
                  CONFIDENCE
                </text>
              </g>
              <g className="impact-node" data-i="2" transform="translate(82,255)">
                <circle r="19" />
                <text textAnchor="middle" y="4">
                  03
                </text>
                <text className="node-label" textAnchor="middle" y="36">
                  COMMUNICATION
                </text>
              </g>
              <g className="impact-node" data-i="3" transform="translate(398,255)">
                <circle r="19" />
                <text textAnchor="middle" y="4">
                  04
                </text>
                <text className="node-label" textAnchor="middle" y="36">
                  BUSINESS
                </text>
              </g>
            </svg>
            <div aria-live="polite" className="impact-caption">
              <span className="impact-count">01 / 04</span>
              <strong className="impact-title">Evidence they can use</strong>
            </div>
            <div className="motion-hint">Select an outcome to explore the connections.</div>
          </div>
        </div>
        <div aria-label="Speaker testimonial from Dr. Glenn Vo" className="glenn-endorsement motion-reveal" role="group">
          <div className="dj-label dj-label--plain glenn-endorsement-label">A WORD FROM A DENTAL INDUSTRY LEADER</div>
          <div className="glenn-endorsement-grid">
            <div aria-hidden="true" className="glenn-endorsement-mark">
              “
            </div>
            <div>
              <blockquote>
                She brings incredible energy, deep clinical knowledge, and a real understanding of the business of dentistry. More
                importantly, Joy knows how to take complex ideas and turn them into practical strategies that dental teams can actually use.
              </blockquote>
              <p>
                <strong>Dr. Glenn Vo, DDS</strong>
                <span>Founder, Nifty Thrifty Dentists</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
