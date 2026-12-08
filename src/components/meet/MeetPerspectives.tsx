/** The dots on the left, top to bottom in the list's order, and the one point the four lines meet at. */
const DOTS = [46, 109, 172, 235];
const MEET: [number, number] = [462, 140];
const LINES = DOTS.map((y) => `M60 ${y} C250 ${y} 300 ${MEET[1]} ${MEET[0]} ${MEET[1]}`);

/**
 * 02 / What connects the work: the four perspectives. The list on the left and
 * the four lines on the right are one control (Dr. Joy, December 6: four lines
 * meet at one point, the selected perspective's line dark, the others faint); MeetBehaviour plays the four in turn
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
              "Three decades in the operatory, more than a decade teaching, dental hygiene program leadership, and service on the Maryland State Board of Dental Examiners. I pursued my master's and doctorate to bring research into daily practice."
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
            {/* Four lines meet at one point: a dot on the left for each perspective, in the list's order. */}
            <svg aria-hidden="true" className="lines-art" viewBox="0 0 520 280">
              <g className="lines-base">
                {LINES.map((d) => (
                  <path d={d} key={d} />
                ))}
              </g>
              <g className="lines-flow">
                {LINES.map((d) => (
                  <path d={d} key={d} />
                ))}
              </g>
              <g className="lines-ink">
                {LINES.map((d, i) => (
                  <path className={i === 0 ? "active" : undefined} d={d} key={d} pathLength="1" />
                ))}
              </g>
              <g className="lines-dots">
                {DOTS.map((y, i) => (
                  <g key={y}>
                    <text x="40" y={y + 4} textAnchor="end">
                      {`0${i + 1}`}
                    </text>
                    <circle className={i === 0 ? "active" : undefined} cx="60" cy={y} r="6" />
                  </g>
                ))}
              </g>
              <circle className="lines-meet-ring" cx={MEET[0]} cy={MEET[1]} r="13" />
              <circle className="lines-meet" cx={MEET[0]} cy={MEET[1]} r="5" />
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
