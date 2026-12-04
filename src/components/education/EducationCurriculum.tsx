import type { CSSProperties } from "react";

/**
 * The whole operatory: nine curriculum topics. Choosing one (click, or hover with a mouse)
 * shows its description in the panel below the grid.
 */
export function EducationCurriculum() {
  return (
    <section className="whole-room" id="what-we-explore">
      <div className="dj-wrap">
        <div className="sectiontop">
          <span className="dj-label">Beyond a single clinical skill</span>
          <span className="num">03 / THE WHOLE OPERATORY</span>
        </div>
        <div className="whole-header">
          <h2 className="reveal">Everything a hygienist does deserves attention.</h2>
          <p className="reveal">
            The curriculum is tailored to the audience and setting. Topics rotate as evidence, equipment, and clinical needs change.
          </p>
        </div>
        <div aria-label="Interactive clinical curriculum" className="p14-spot p14-right p14-clinical">
          <div className="p14-side">
            <div className="v20-curriculum">
              <div className="v20-instruction">
                Explore the curriculum <span aria-hidden="true">↓</span>
              </div>
              <div className="v20-topic-grid" role="group" aria-label="Explore nine curriculum topics">
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="true"
                  aria-controls="v20-detail"
                  data-number="01"
                  style={{ "--i": "0" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 20 15 9m-2 2 4-6 4-2-2 4-5 5M3 21l3-3" />
                    <path d="m7 17 2 2" />
                  </svg>
                  <span className="v20-topic-name">Hand instrumentation</span>
                  <span className="v20-topic-desc">Technique, adaptation, ergonomics, and confidence in the fundamentals.</span>
                </button>
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="false"
                  aria-controls="v20-detail"
                  data-number="02"
                  style={{ "--i": "1" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m13 2-8 12h6l-1 8 9-12h-6z" />
                  </svg>
                  <span className="v20-topic-name">Powered instrumentation</span>
                  <span className="v20-topic-desc">Ultrasonics, technology selection, and clinical application.</span>
                </button>
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="false"
                  aria-controls="v20-detail"
                  data-number="03"
                  style={{ "--i": "2" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7a3 3 0 1 1-3 3" />
                  </svg>
                  <span className="v20-topic-name">Air polishing</span>
                  <span className="v20-topic-desc">Powder selection, technique, and indications for biofilm management.</span>
                </button>
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="false"
                  aria-controls="v20-detail"
                  data-number="04"
                  style={{ "--i": "3" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="5" y="5" width="14" height="14" rx="2" />
                    <path d="M2 8V2h6m8 0h6v6m0 8v6h-6m-8 0H2v-6M9 9l6 6m0-6-6 6" />
                  </svg>
                  <span className="v20-topic-name">{"Radiography & imaging"}</span>
                  <span className="v20-topic-desc">Clinical technique, quality, and intraoral technology.</span>
                </button>
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="false"
                  aria-controls="v20-detail"
                  data-number="05"
                  style={{ "--i": "4" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5" />
                  </svg>
                  <span className="v20-topic-name">Dental materials</span>
                  <span className="v20-topic-desc">Sealant placement, preventive materials, and working with products hands-on.</span>
                </button>
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="false"
                  aria-controls="v20-detail"
                  data-number="06"
                  style={{ "--i": "5" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                    <path d="m8 12 3 3 5-6" />
                  </svg>
                  <span className="v20-topic-name">{"Sensitivity & prevention"}</span>
                  <span className="v20-topic-desc">Understanding which preventive solutions fit which patient.</span>
                </button>
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="false"
                  aria-controls="v20-detail"
                  data-number="07"
                  style={{ "--i": "6" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2v7m0 6v7M2 12h7m6 0h7M5 5l4 4m6 6 4 4m0-14-4 4m-6 6-4 4" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                  <span className="v20-topic-name">{"Lasers & new technology"}</span>
                  <span className="v20-topic-desc">Exploration, safe use, and translating innovation into practice.</span>
                </button>
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="false"
                  aria-controls="v20-detail"
                  data-number="08"
                  style={{ "--i": "7" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                    <path d="M12 8v8m-4-4h8" />
                  </svg>
                  <span className="v20-topic-name">Infection control</span>
                  <span className="v20-topic-desc">Applying standards to the realities of chairside workflows.</span>
                </button>
                <button
                  className="v20-topic"
                  type="button"
                  aria-pressed="false"
                  aria-controls="v20-detail"
                  data-number="09"
                  style={{ "--i": "8" } as CSSProperties}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 3v18h18M7 16l4-5 4 2 6-7m-5 0h5v5" />
                  </svg>
                  <span className="v20-topic-name">The business of hygiene</span>
                  <span className="v20-topic-desc">Clinical decisions, documentation, professional contribution, and practice value.</span>
                </button>
              </div>
              <div className="v20-detail" id="v20-detail" aria-live="polite">
                <span className="v20-detail-kicker">01 / EXPLORE THE CURRICULUM</span>
                <h3>Hand instrumentation</h3>
                <p>Technique, adaptation, ergonomics, and confidence in the fundamentals.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
