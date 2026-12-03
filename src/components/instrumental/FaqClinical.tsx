/** FAQ group 2 of 3: protocols, people and clinical integrity (6). */
export function FaqClinical() {
  return (
    <div className="faq-topic" id="faq-clinical">
      <div className="faq-topic-header">
        <span className="faq-topic-label">{"Protocols, people & clinical integrity"}</span>
        <span className="faq-topic-count">06 questions</span>
      </div>
      <div className="faq-questions">
        <details>
          <summary>We already paid for a consultant and staff training. Why is hygiene still struggling?</summary>
          <p>
            There may be a gap between knowing what to do and consistently doing it. Written standards can be outdated, difficult to use, or
            disconnected from workflows. Training can fade without reinforcement. Costs can outpace collections even when production rises.
            We start by examining the specific disconnect rather than assuming your team needs another speech, another binder, or another
            program.
          </p>
        </details>
        <details>
          <summary>We already have protocols. Would you make us start over?</summary>
          <p>
            Not necessarily. Instrumental can evaluate what exists, identify ineffective or outdated standards, and redesign only what needs
            attention. The work can connect current evidence, dentist-authorized clinical decisions, documentation, appropriate procedure
            reporting, and practical workflows. Creating a new set of standards is one option, not the default.
          </p>
        </details>
        <details>
          <summary>Our hygienists are experienced. Do they still need Performance training?</summary>
          <p>
            Experience is valuable, and additional training is not always the answer. Performance may be appropriate when assessment
            identifies a specific skill, clinical calibration, communication, or execution gap. If the primary issue is an unclear workflow
            or conflicting standard, that should be addressed rather than treating every challenge as a training problem.
          </p>
        </details>
        <details>
          <summary>Is this another program to increase periodontal codes or average visit value?</summary>
          <p>
            No. Clinical recommendations must be supported by the examination, diagnosis, risk assessment, and individualized care plan. Our
            emphasis is appropriate identification of patient needs, defensible documentation, consistent care pathways, and accurate
            representation of services actually performed, not pressure to generate procedures.
          </p>
        </details>
        <details>
          <summary>Will Instrumental replace our dentist, billing department, or compliance advisors?</summary>
          <p>
            No. The treating dentist retains diagnosis and treatment authorization. Coding and documentation alignment can be discussed as
            part of the clinical-operational work, but coding decisions, payer requirements, legal compliance, and financial advice require
            the appropriate qualified professionals. Responsibilities are defined for each engagement.
          </p>
        </details>
        <details>
          <summary>How does P3 protect the patient, provider, and practice at the same time?</summary>
          <p>
            {
              "Protocols support clinically consistent decisions. Performance supports the provider's skills, resources, and ability to execute. Profitability connects clinical and operational priorities to sustainable business performance. Every component should support all three interests: appropriate patient care, realistic and well-resourced provider expectations, and a financially healthy practice. None should be sacrificed to achieve another."
            }
          </p>
        </details>
      </div>
    </div>
  );
}
