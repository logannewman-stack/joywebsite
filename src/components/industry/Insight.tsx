import Image from "next/image";

/** The six connections drawn from the hub, in the graphic's 1000 x 362 frame. */
const ROUTES = [
  "M500 173.4 C444 108 322 29 166.7 29",
  "M500 173.4 L500 29",
  "M500 173.4 C556 108 678 29 833.3 29",
  "M500 173.4 C444 242 322 325 166.7 325",
  "M500 173.4 L500 325",
  "M500 173.4 C556 242 678 325 833.3 325",
];

/**
 * "Clinical insight. Strategic application.": the label, heading and paragraph as approved, and
 * Dr. Joy's graphic ("Clinical Insight Graphic", December 7). Clinical insight sits at the centre;
 * gold lines run from it to the six boxes, with small gold marks travelling along them. That motion
 * runs on its own, so it has a Pause animation control (IndustryBehaviour), and it stands still for
 * visitors who ask for reduced motion.
 */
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
        <figure
          className="ci-figure reveal"
          aria-label="Dr. Joy’s clinical insight connects directly to product strategy, commercialization, education, adoption in practice, feedback from practice, and the dental manufacturer or technology company."
        >
          <button className="ci-motion" type="button">
            Pause animation
          </button>
          <div className="ci-map">
            <svg className="ci-lines" viewBox="0 0 1000 362" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <g className="ci-base">
                {ROUTES.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <g className="ci-travel">
                {ROUTES.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
            </svg>
            <div className="ci-hub">
              <Image className="ci-hub-logo" src="/media/industry/dj-monogram.png" alt="Dr. Joy RDH monogram" width={280} height={300} />
              <span className="ci-hub-line" aria-hidden="true" />
              <strong className="ci-hub-insight">Clinical Insight</strong>
            </div>
            <div className="ci-node ci-strategy">Product Strategy</div>
            <div className="ci-node ci-commercialization">Commercialization</div>
            <div className="ci-node ci-education">Education</div>
            <div className="ci-node ci-adoption">Adoption in Practice</div>
            <div className="ci-node ci-feedback">Feedback from practice</div>
            <div className="ci-node ci-company">
              Dental manufacturer
              <br />
              or technology company
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
