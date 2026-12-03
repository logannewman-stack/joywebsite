import Image from "next/image";

/** The P3 Growth System: the connected map of three components and three protected interests, then the ground-up view. */
export function P3System() {
  return (
    <section className="p3-section" id="p3">
      <div className="shell">
        <div className="section-head" data-reveal="">
          <div className="tag">The signature approach</div>
          <h2 className="section-title serif">The P3 Growth System</h2>
          <p className="p3-statement">
            P3 aligns <strong>profitability, performance, and protocols</strong> to protect the patient, the provider, and the practice.
          </p>
          <div className="protect-motto">Protect the patient. Protect the provider. Protect the practice.</div>
        </div>
        <div
          className="system-map"
          role="img"
          aria-label="The P3 Growth System connects Protocols, Performance, and Profitability to each of the three protected interests: Patient, Provider, and Practice"
        >
          <svg className="system-paths" viewBox="0 0 970 465" preserveAspectRatio="none" aria-hidden="true">
            <path className="gold" d="M165 95 Q485 20 805 95" />
            <path d="M165 95 Q485 216 485 232 M485 95 L485 232 M805 95 Q485 216 485 232" />
            <path d="M485 232 Q215 298 165 370 M485 232 Q485 290 485 370 M485 232 Q755 298 805 370" />
            <path d="M165 95 C300 245 335 300 805 370" />
            <path d="M805 95 C655 245 620 300 165 370" />
            <path className="gold" d="M165 370 Q485 434 805 370" />
            <path className="emerald" d="M165 95 L485 232 L805 370 M805 95 L485 232 L165 370 M485 95 L485 370" />
          </svg>
          <div className="pillar-grid">
            <div className="system-node">
              <b>PROTOCOLS</b>
              <span>Foundation and decision clarity</span>
            </div>
            <div className="system-node">
              <b>PERFORMANCE</b>
              <span>Clinical capability and execution</span>
            </div>
            <div className="system-node">
              <b>PROFITABILITY</b>
              <span>Integrated business performance</span>
            </div>
          </div>
          <div className="system-center">
            <Image src="/media/instrumental/p3-logo.png" alt="Original P3 logo" width={176} height={122} unoptimized />
          </div>
          <div className="outcome-grid">
            <div className="system-node outcome">
              <b>PATIENT</b>
              <span>Appropriate, consistent care</span>
            </div>
            <div className="system-node outcome">
              <b>PROVIDER</b>
              <span>Clarity, support, capability</span>
            </div>
            <div className="system-node outcome">
              <b>PRACTICE</b>
              <span>Reliable, sustainable operations</span>
            </div>
          </div>
        </div>
        <p className="system-caption">
          Every component is connected to every protected interest. No single interest should have to be sacrificed for another. The motion
          illustrates alignment, not a guaranteed outcome.
        </p>
        <div className="ground-up" data-reveal="">
          <div>
            <div className="tag">How the architecture works</div>
            <h3 className="section-title serif">{"Let's look at it from the ground up."}</h3>
            <p>
              Protocols establish the clinical and operational foundation. Performance develops the capability to put those standards to
              work. Profitability is the integrated engagement that connects both to business performance.
            </p>
            <p>
              <b>Foundation is not a mandatory starting purchase.</b> Some practices already have good standards and need hands-on training.
              Others need a redesign. We identify the gap before prescribing the work.
            </p>
          </div>
          <div className="levels">
            <div className="level">
              <strong>Profitability</strong>
              <span>Integrated strategy connecting clinical systems, capability, operations, and financial insight.</span>
            </div>
            <div className="level">
              <strong>Performance</strong>
              <span>Hands-on training and calibration that make sound standards practical at the chair.</span>
            </div>
            <div className="level">
              <strong>Protocols</strong>
              <span>Evidence-informed standards, decision pathways, documentation, and workflows that support care.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
