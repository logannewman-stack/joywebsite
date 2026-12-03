import Image from "next/image";

/** Performance: hands-on training, with three photographs from the operatory and workshops. */
export function Performance() {
  return (
    <section className="training" id="performance">
      <div className="shell training-grid">
        <div data-reveal="">
          <div className="tag">Performance / practical capability</div>
          <h2 className="section-title serif">
            {"Knowing the protocol isn't the same as"} <em>being able to execute it.</em>
          </h2>
          <p>
            We do not simply tell clinicians what to do. We show them how. Hands-on education translates clinical standards into practical
            judgment, instrumentation, confident communication, and dependable chairside execution. This is not about rushing appointments
            or asking clinicians to do more with less.
          </p>
          <p>
            Performance is available on its own. When combined with Protocols, it can help teams put a thoughtfully designed system into
            practice, with rollout support defined by the engagement.
          </p>
          <a className="plain-link engagement-inline" href="#offers" data-offer-jump="1">
            See Performance training options <span aria-hidden="true">→</span>
          </a>
          <nav className="explore-p3-links" aria-label="Other P3 engagement options">
            <span>EXPLORE ANOTHER ENGAGEMENT</span>
            <a href="#offers" data-offer-jump="0">
              Protocols <span aria-hidden="true">↗</span>
            </a>
            <a href="#offers" data-offer-jump="2">
              Profitability <span aria-hidden="true">↗</span>
            </a>
          </nav>
          <div className="training-points">
            <span>Hands-on instrumentation and clinical technique</span>
            <span>Clinical calibration and patient-centered decision making</span>
            <span>Workflow, documentation, and team communication</span>
          </div>
        </div>
        <div className="photo-grid v61-photo-grid" data-reveal="">
          <figure className="photo-frame photo-frame-1">
            <Image
              src="/media/instrumental/training-operatory-coaching.jpg"
              alt="Dr. Joy observing and coaching a clinician during a live operatory training demonstration"
              width={1536}
              height={2048}
              quality={90}
              sizes="(max-width: 580px) calc(100vw - 38px), (max-width: 850px) 52vw, 330px"
            />
            <figcaption>CLINICAL COACHING IN THE OPERATORY</figcaption>
          </figure>
          <figure className="photo-frame photo-frame-2">
            <Image
              src="/media/instrumental/training-individual-guidance.jpg"
              alt="Dr. Joy guiding a clinician through clinical learning materials during an in-person workshop"
              width={2048}
              height={1536}
              quality={90}
              sizes="(max-width: 580px) 60vw, (max-width: 850px) 47vw, 290px"
            />
            <figcaption>INDIVIDUAL GUIDANCE</figcaption>
          </figure>
          <figure className="photo-frame photo-frame-3">
            <Image
              src="/media/instrumental/training-hands-on-demonstration.jpg"
              alt="Dr. Joy demonstrating instruments and technique to a small group of clinicians"
              width={1536}
              height={2048}
              quality={90}
              sizes="(max-width: 580px) 50vw, (max-width: 850px) 47vw, 280px"
            />
            <figcaption>HANDS-ON DEMONSTRATION</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
