import { booking } from "./content";

/** FAQ group 3 of 3: working with Instrumental (6). */
export function FaqEngagement() {
  return (
    <div className="faq-topic" id="faq-engagement">
      <div className="faq-topic-header">
        <span className="faq-topic-label">Working with Instrumental</span>
        <span className="faq-topic-count">06 questions</span>
      </div>
      <div className="faq-questions">
        <details>
          <summary>How do we know whether Protocols, Performance, or Profitability fits our needs?</summary>
          <p>
            Start with the challenge you are trying to solve. Protocols addresses the clinical and operational standards. Performance
            addresses targeted team capability and training. Profitability is the integrated strategic engagement. You can purchase
            Protocols or Performance on their own; there is no required first purchase.{" "}
            <a href="#offers" className="faq-inline-link">
              Compare the engagement options
            </a>
            .
          </p>
        </details>
        <details>
          <summary>What does a six- to twelve-month Profitability engagement look like?</summary>
          <p>
            Profitability typically involves an agreed sequence of assessment, strategic priorities, clinical systems work, scoped team
            development, and operating-performance review. The pace, participants, measures, deliverables, and responsibilities are tailored
            to the practice or organization and documented in the proposal. A longer engagement does not guarantee a particular financial
            result.{" "}
            <a href="#offers" className="faq-inline-link">
              Explore Profitability and its downloadable brief
            </a>
            .
          </p>
        </details>
        <details>
          <summary>Will you help us implement the changes, or just give us a report?</summary>
          <p>
            That depends on the engagement. Instrumental can help define practical workflows, train teams where contracted, and support
            follow-through as part of an agreed scope. Standalone Protocols work does not automatically include team training or ongoing
            implementation. Before work begins, we clarify what Instrumental will deliver and what leadership and the team will own.
          </p>
        </details>
        <details>
          <summary>Can you work with a multi-location group or DSO?</summary>
          <p>
            Yes. The advisory approach can address shared clinical standards, documentation expectations, team capability, leadership
            alignment, and performance visibility across locations. Standards still need to respect dentist judgment, local practice
            conditions, and applicable laws and supervision requirements; consistency should not mean ignoring clinical differences.
          </p>
        </details>
        <details>
          <summary>How do you assess a department before recommending a plan?</summary>
          <p>
            We determine what information is needed for the agreed scope, which may include existing standards, clinical and operational
            workflows, relevant staffing or scheduling information, collections, and expense categories. Any formal evaluation, software
            use, interviews, reports, access permissions, and data protections would be defined before the assessment begins. An
            introductory call is not a full audit.
          </p>
        </details>
        <details>
          <summary>What happens during the first call, and how is pricing determined?</summary>
          <p>
            The first conversation is to understand your goals, pain points, existing investments, practice structure, and whether
            Instrumental is a fit. If there is a potential engagement, the next step is a defined scope with deliverables, responsibilities,
            timing, and a fee proposal. Fees are not determined by a generic website calculator.{" "}
            <a href={booking} target="_blank" rel="noopener noreferrer" className="faq-inline-link">
              Schedule a strategy conversation
            </a>
            .
          </p>
        </details>
      </div>
    </div>
  );
}
