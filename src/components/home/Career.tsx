import type { CSSProperties } from "react";

/**
 * The career in four chapters. As the section scrolls through the window the
 * line fills and the chapters light up one after another (HomeBehaviour).
 */
export function Career() {
  return (
    <section aria-label="Career in four chapters" className="career">
      <div className="dj-wrap career-inner">
        <div className="career-kicker reveal">
          <span className="dj-label">THE EXPERIENCE BEHIND THE WORK</span>
        </div>
        <ol className="career-track">
          <li className="reveal is-current">
            <span className="chapter">01 / THE BEGINNING</span>
            <strong>Front office</strong>
            <p>My first view of dentistry, at age 16.</p>
          </li>
          <li className="reveal" style={{ "--delay": "150ms" } as CSSProperties}>
            <span className="chapter">02 / THE OPERATORY</span>
            <strong>Clinical practice</strong>
            <p>Licensed in 1997, with more than two decades chairside.</p>
          </li>
          <li className="reveal" style={{ "--delay": "300ms" } as CSSProperties}>
            <span className="chapter">03 / THE CLASSROOM</span>
            <strong>{"Education & leadership"}</strong>
            <p>Teaching, program leadership, and state board service.</p>
          </li>
          <li className="reveal" style={{ "--delay": "450ms" } as CSSProperties}>
            <span className="chapter">04 / THE NEXT CHAPTER</span>
            <strong>{"Strategy & collaboration"}</strong>
            <p>Connecting clinical care, industry, and practice systems.</p>
          </li>
        </ol>
        <div aria-hidden="true" className="career-scroll">
          <div className="career-scroll-line">
            <i />
          </div>
          <span className="career-scroll-label">01 / 04</span>
        </div>
      </div>
    </section>
  );
}
