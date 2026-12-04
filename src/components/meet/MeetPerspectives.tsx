/**
 * 02 / What connects the work: the four perspectives. The list on the left and
 * the ring on the right are one control; MeetBehaviour plays the four in turn
 * the first time the diagram comes into view and whenever "Replay" is pressed.
 * Without scripts the first perspective shows in the panel and the other three
 * are written out underneath.
 */
export function MeetPerspectives() {
  return (
    <section className="section connect" id="perspectives">
      <div className="dj-wrap">
        <div className="section-lead">
          <div>
            <span className="dj-label">02 / What connects the work</span>
            <h2>
              Four perspectives.
              <br />
              One career.
            </h2>
          </div>
          <p>
            Each role gave me another perspective on the profession. Together, they shape how I approach education, clinical care, and the
            business of dentistry.
          </p>
        </div>
        <div className="career-note">
          <strong>Licensed in 1997.</strong>
          <p>
            {
              "More than two decades in the operatory, more than a decade teaching, dental hygiene program leadership, and service on the Maryland State Board of Dental Examiners. I pursued my master's and doctorate to bring research into daily practice."
            }
          </p>
        </div>
        <div className="perspective-grid" id="pers-grid">
          <div aria-label="Explore the four perspectives" className="pers-list" role="group">
            <button aria-pressed="true" className="pers-btn" data-i="0" type="button">
              <span>01</span>
              <strong>Clinical Care</strong>
              <span aria-hidden="true" className="arrow">
                ↗
              </span>
            </button>
            <button aria-pressed="false" className="pers-btn" data-i="1" type="button">
              <span>02</span>
              <strong>Education</strong>
              <span aria-hidden="true" className="arrow">
                ↗
              </span>
            </button>
            <button aria-pressed="false" className="pers-btn" data-i="2" type="button">
              <span>03</span>
              <strong>Practice Operations</strong>
              <span aria-hidden="true" className="arrow">
                ↗
              </span>
            </button>
            <button aria-pressed="false" className="pers-btn" data-i="3" type="button">
              <span>04</span>
              <strong>Industry</strong>
              <span aria-hidden="true" className="arrow">
                ↗
              </span>
            </button>
          </div>
          <div className="pers-visual">
            <div className="visual-top">
              <span>One connected perspective</span>
              <span id="pers-index">01 / 04</span>
            </div>
            <svg aria-hidden="true" className="orbit-art" viewBox="0 0 520 280">
              <defs>
                <radialGradient id="orbit-glow">
                  <stop offset="0%" stopColor="#d9d9d9" />
                  <stop offset="100%" stopColor="#fff" />
                </radialGradient>
              </defs>
              <g className="orbit-ring">
                <path className="active" d="M260 44 A96 96 0 0 0 164 140" pathLength="1" />
                <path d="M260 44 A96 96 0 0 1 356 140" pathLength="1" />
                <path d="M356 140 A96 96 0 0 1 260 236" pathLength="1" />
                <path d="M260 236 A96 96 0 0 1 164 140" pathLength="1" />
              </g>
              <g className="orbit-node">
                <circle className="active" cx="192.1" cy="72.1" r="42" />
                <text x="192.1" y="68" textAnchor="middle">
                  <tspan x="192.1">Clinical</tspan>
                  <tspan x="192.1" dy="15">
                    Care
                  </tspan>
                </text>
              </g>
              <g className="orbit-node">
                <circle cx="327.9" cy="72.1" r="42" />
                <text x="327.9" y="76" textAnchor="middle">
                  Education
                </text>
              </g>
              <g className="orbit-node">
                <circle cx="327.9" cy="207.9" r="42" />
                <text x="327.9" y="204" textAnchor="middle">
                  <tspan x="327.9">Practice</tspan>
                  <tspan x="327.9" dy="15">
                    Operations
                  </tspan>
                </text>
              </g>
              <g className="orbit-node">
                <circle cx="192.1" cy="207.9" r="42" />
                <text x="192.1" y="212" textAnchor="middle">
                  Industry
                </text>
              </g>
              <circle className="orbit-center" cx="260" cy="140" r="51" />
              <image href="/media/meet/dr-joy-rdh-logo.png" x="218" y="118" width="84" height="44" preserveAspectRatio="xMidYMid meet" />
            </svg>
            <div aria-live="polite" className="pers-detail">
              <h3 id="pers-title">Clinical Care</h3>
              <p id="pers-copy">Understanding the decisions made chairside and what patients need from the care we provide.</p>
            </div>
            <div className="pers-actions">
              {/* Shown only while the four perspectives are playing on their own. */}
              <button className="small-link" hidden id="pause-path" type="button">
                Ⅱ Pause
              </button>
              <button className="small-link" id="replay-path" type="button">
                ↻ Replay the four perspectives
              </button>
            </div>
          </div>
        </div>
        <noscript>
          <p className="pers-noscript">
            Education: Helping professionals build their skills and carry evidence into everyday practice. Practice Operations: Seeing how
            clinical standards, team development, and the business of dentistry intersect. Industry: Connecting new products and clinical
            education to what actually happens in patient care.
          </p>
        </noscript>
        <p className="study-quote">
          <span className="quote-words">
            In lecture halls, I studied. <span>In the operatory, I tested and refined.</span>
          </span>
        </p>
      </div>
    </section>
  );
}
