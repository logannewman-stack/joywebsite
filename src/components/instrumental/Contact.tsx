import { booking } from "./content";

/** The closing call to action on black. */
export function Contact() {
  return (
    <section className="cta" id="ins-contact">
      <div className="shell">
        <div className="tag">The next conversation</div>
        <h2>What could your hygiene department become with the right alignment?</h2>
        <p>
          Whether the challenge is ineffective standards, inconsistent execution, or a department that produces but contributes less than
          expected, Instrumental can help identify a meaningful starting point without sacrificing patient care or provider capability.
        </p>
        <div className="hero-actions">
          <a className="btn" href={booking} target="_blank" rel="noopener noreferrer">
            Schedule a Strategy Call <span aria-hidden="true">↗</span>
          </a>
          <a className="btn secondary" href="#p3">
            Review the P3 Growth System
          </a>
        </div>
        <p className="fine">
          Protect the patient. Protect the provider. Protect the practice.
        </p>
      </div>
    </section>
  );
}
