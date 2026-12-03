import Link from "next/link";
import { links } from "@/content/site";

/**
 * Explore My Work: four stages beside a diagram with one point of view at its
 * centre. Selecting a stage (or, on wide and tall screens, scrolling through
 * the pinned block) lights its path and shows its message (HomeBehaviour).
 *
 * The four messages are all in the markup, one visible at a time, so each can
 * link straight to its page. Consulting leaves for Instrumental.
 */
export function Work() {
  return (
    <section className="work" id="work">
      <div className="dj-wrap">
        <div className="work-top reveal">
          <div>
            <span className="dj-label">EXPLORE MY WORK</span>
            <h2>Explore My Work.</h2>
          </div>
          <p>Four connected ways to move dentistry forward, with one point of view at the center.</p>
        </div>
        <div className="work-story">
          <div className="work-sticky">
            <div className="work-stages">
              <div className="work-stage is-active" data-work-stage="0">
                <button aria-pressed="true" className="stage-select" type="button">
                  <span className="stage-index">01</span>
                  <span>
                    <small>{"Keynotes & CE"}</small>
                    <strong>Speaking</strong>
                  </span>
                </button>
                <Link aria-label="Explore speaking" className="stage-link" href="/speaking">
                  ↗
                </Link>
              </div>
              <div className="work-stage" data-work-stage="1">
                <button aria-pressed="false" className="stage-select" type="button">
                  <span className="stage-index">02</span>
                  <span>
                    <small>{"Courses & team training"}</small>
                    <strong>Hands-On Education</strong>
                  </span>
                </button>
                <Link aria-label="Explore hands-on education" className="stage-link" href="/hands-on-education">
                  ↗
                </Link>
              </div>
              <div className="work-stage" data-work-stage="2">
                <button aria-pressed="false" className="stage-select" type="button">
                  <span className="stage-index">03</span>
                  <span>
                    <small>{"Products & strategy"}</small>
                    <strong>Industry Collaborations</strong>
                  </span>
                </button>
                <Link aria-label="Explore industry collaborations" className="stage-link" href="/industry-collaborations">
                  ↗
                </Link>
              </div>
              <div className="work-stage" data-work-stage="3">
                <button aria-pressed="false" className="stage-select" type="button">
                  <span className="stage-index">04</span>
                  <span>
                    <small>{"Practices & DSOs"}</small>
                    <strong>Consulting</strong>
                  </span>
                </button>
                <a aria-label="Explore Instrumental" className="stage-link" href={links.instrumental}>
                  ↗
                </a>
              </div>
              <div className="work-note">
                SCROLL OR SELECT TO EXPLORE <span aria-hidden="true">↓</span>
              </div>
            </div>
            <div aria-label="Connected areas of work" className="work-visual" role="group">
              <div className="visual-top">
                <span>ONE PERSPECTIVE. FOUR PATHWAYS.</span>
                <span className="work-index">01 / 04</span>
              </div>
              <div aria-hidden="true" className="network">
                <svg aria-hidden="true" role="presentation" viewBox="0 0 600 250">
                  <g className="net-outline" fill="none" stroke="#dcc79d" strokeDasharray="1.8 7" strokeLinecap="round" strokeWidth="1.2">
                    <path d="M300 123 C210 123 215 42 76 42" />
                    <path d="M300 123 C210 123 215 208 76 208" />
                    <path d="M300 123 C390 123 385 42 524 42" />
                    <path d="M300 123 C390 123 385 208 524 208" />
                    <circle cx="300" cy="123" r="84" />
                  </g>
                  <g className="net-lines" fill="none" stroke="#b29b70" strokeLinecap="round" strokeWidth="2.2">
                    <path className="is-active" d="M300 123 C210 123 215 42 76 42" pathLength="1" />
                    <path d="M300 123 C210 123 215 208 76 208" pathLength="1" />
                    <path d="M300 123 C390 123 385 42 524 42" pathLength="1" />
                    <path d="M300 123 C390 123 385 208 524 208" pathLength="1" />
                  </g>
                  <circle className="net-center-ring" cx="300" cy="123" fill="#fff" r="66" stroke="#e7d8b4" strokeWidth="1.5" />
                  <image
                    height="112"
                    href="/media/home/dj-monogram-gold.png"
                    preserveAspectRatio="xMidYMid meet"
                    width="112"
                    x="244"
                    y="67"
                  />
                  <g className="net-nodes" dominantBaseline="central" fontSize="12" textAnchor="middle">
                    <g className="is-active" transform="translate(76 42)">
                      <circle r="19" />
                      <text>01</text>
                    </g>
                    <g transform="translate(76 208)">
                      <circle r="19" />
                      <text>02</text>
                    </g>
                    <g transform="translate(524 42)">
                      <circle r="19" />
                      <text>03</text>
                    </g>
                    <g transform="translate(524 208)">
                      <circle r="19" />
                      <text>04</text>
                    </g>
                  </g>
                </svg>
              </div>
              <div aria-live="polite" className="work-message">
                <div className="work-panel" data-work-panel="0">
                  <span className="work-active-label">SPEAKING</span>
                  <h3>Ideas that stay with your audience.</h3>
                  <Link href="/speaking">
                    Explore speaking <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className="work-panel" data-work-panel="1" hidden>
                  <span className="work-active-label">HANDS-ON EDUCATION</span>
                  <h3>Less watching. More doing.</h3>
                  <Link href="/hands-on-education">
                    Explore hands-on education <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className="work-panel" data-work-panel="2" hidden>
                  <span className="work-active-label">INDUSTRY COLLABORATIONS</span>
                  <h3>A great product is only the beginning.</h3>
                  <Link href="/industry-collaborations">
                    Explore industry collaborations <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className="work-panel" data-work-panel="3" hidden>
                  <span className="work-active-label">CONSULTING</span>
                  <h3>Stronger hygiene. Sustainable practice value.</h3>
                  <a href={links.instrumental}>
                    Explore Instrumental <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <div aria-hidden="true" className="work-progress">
                <i className="is-active" />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
