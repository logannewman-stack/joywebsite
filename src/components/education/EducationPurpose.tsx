import type { CSSProperties } from "react";

/**
 * Why P3 exists: the gap, the vision and the room, joined by a path that draws itself,
 * then Dr. Joy's own line on marble. The chapters sit in the centred container; the dotted
 * path runs on past them to both edges of the screen.
 */
export function EducationPurpose() {
  return (
    <section className="purpose p6" id="why">
      <div className="dj-wrap">
        <div className="sectiontop reveal">
          <span className="dj-label">The reason behind P3</span>
          <span className="num">02 / WHY IT EXISTS</span>
        </div>
        <h2 className="p6-head reveal">
          I wanted to create the <span className="muted">{"space I couldn't find."}</span>
        </h2>
      </div>
      <div className="v19-journey" aria-label="The three parts of the P3 story">
        <div className="dj-wrap">
          <div className="v19-track">
            <svg className="v19-path" viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true">
              {/* The gold line eases in and out at its ends, where the dotted path carries on outward. */}
              <defs>
                <linearGradient id="v19-gold" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopOpacity="0" />
                  <stop offset="0.07" />
                  <stop offset="0.93" />
                  <stop offset="1" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="v19-trail" d="M0 45 H200 C370 45 420 95 600 95 S830 45 1000 45 H1200" />
              <path className="v19-trace" pathLength="1" d="M0 45 H200 C370 45 420 95 600 95 S830 45 1000 45 H1200" />
            </svg>
            <div className="v19-chapters">
              <article className="v19-chapter" style={{ "--i": "0" } as CSSProperties}>
                <div className="v19-node">
                  <span className="v19-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 15V5h10M4 5l6 6m4 7h6V8M20 8l-6 6" />
                      <path d="M7 20h4m-7-3v3h3" />
                    </svg>
                  </span>
                </div>
                <div className="v19-story">
                  <span className="v19-index">01</span>
                  <h3>The Gap</h3>
                  <p>
                    In 2022, hands-on continuing education for dental hygienists was limited. Most opportunities focused on hand
                    instrumentation alone. Our work in the operatory extends far beyond that.
                  </p>
                </div>
              </article>
              <article className="v19-chapter" style={{ "--i": "1" } as CSSProperties}>
                <div className="v19-node">
                  <span className="v19-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 12s3.5-6.5 9-6.5 9 6.5 9 6.5-3.5 6.5-9 6.5S3 12 3 12Z" />
                      <circle cx="12" cy="12" r="2.8" />
                      <path d="M12 1.5v2M12 20.5v2" />
                    </svg>
                  </span>
                </div>
                <div className="v19-story">
                  <span className="v19-index">02</span>
                  <h3>The Vision</h3>
                  <p>
                    I envisioned one place to explore the full range of clinical care: from instrumentation and radiography to lasers, air
                    polishing, dental materials, sealants, sensitivity management, infection control, and emerging technology.
                  </p>
                </div>
              </article>
              <article className="v19-chapter" style={{ "--i": "2" } as CSSProperties}>
                <div className="v19-node">
                  <span className="v19-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 4h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 4v-4H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
                      <path d="M6 8h6M6 11h4m13-2v8a2 2 0 0 1-2 2h-2v3l-4-3h-3" />
                    </svg>
                  </span>
                </div>
                <div className="v19-story">
                  <span className="v19-index">03</span>
                  <h3>The Room</h3>
                  <p>
                    A place to ask questions without judgment. To practice before making decisions. To try products when appropriate. To
                    understand the business of dental hygiene and the value of the care we provide.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
      <div className="v19-quote-area">
        <div className="dj-wrap">
          <blockquote className="v19-personal reveal">
            <span className="v19-mark" aria-hidden="true">
              “
            </span>
            <span className="v19-qtext">I wanted hygienists to know they are just as important as any other healthcare professional.</span>
            <cite>Dr. Joy · The purpose behind P3</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
