/** FAQ group 1 of 3: the business and EBITDA questions (8). */
export function FaqFinancial() {
  return (
    <div className="faq-topic" id="faq-financial">
      <div className="faq-topic-header">
        <span className="faq-topic-label">{"The business & EBITDA questions"}</span>
        <span className="faq-topic-count">08 questions</span>
      </div>
      <div className="faq-questions">
        <details>
          <summary>Our hygiene department is busy and producing. Why would we need consulting?</summary>
          <p>
            A busy schedule and strong production do not automatically mean strong financial performance. Collections, staffing and supply
            expenses, unused capacity, workflow friction, and the costs required to deliver care all affect what remains. Instrumental looks
            at the relationship between clinical operations and financial performance, not activity alone.
          </p>
        </details>
        <details>
          <summary>We already track production, reappointment, and periodontal KPIs. What else is there to learn?</summary>
          <p>
            Knowing the numbers is different from understanding what drives them. We look for disconnects among clinical standards, provider
            capability, execution, patient continuity, collections, and operating expenses. The important question is not simply whether a
            KPI is high or low, but what a responsible change would require and whether it would improve the department.
          </p>
        </details>
        <details>
          <summary>Are you going to tell us to buy cheaper products or cut clinical resources?</summary>
          <p>
            No. The goal is not the lowest possible expense line. Instrument quality, ergonomics, clinician support, adequate appointment
            time, and the ability to deliver appropriate care matter. Sometimes the sound financial decision is to invest in a better
            resource or workflow, not eliminate it.
          </p>
        </details>
        <details>
          <summary>Can our department become more productive without a matching increase in operating expenses?</summary>
          <p>
            That is an opportunity worth evaluating. Better use of available capacity, stronger handoffs, consistent workflows, and improved
            execution may increase appropriate collections without costs rising at the same rate. Some improvements require additional
            spending. We assess whether that investment is justified by clinical needs, team capability, and sustainable contribution.
          </p>
        </details>
        <details>
          <summary>Does better productivity mean shorter appointments or more treatment?</summary>
          <p>
            {
              "Not by default. Clinical findings, patient needs, and the dentist's diagnosis should drive recommended care. Instrumental does not equate efficiency with rushing visits, creating quotas, or recommending services without clinical justification. The patient and the provider remain part of the business decision."
            }
          </p>
        </details>
        <details>
          <summary>How does hygiene performance relate to EBITDA?</summary>
          <p>
            {
              "Hygiene can influence practice collections, expenses, operational consistency, and risk. But a hygiene department's contribution is not the same thing as practice-wide adjusted EBITDA. Any EBITDA impact depends on the incremental collections actually received, the costs of producing them, shared expenses, and other practice-level adjustments. We discuss those relationships without assuming a one-for-one increase."
            }
          </p>
        </details>
        <details>
          <summary>Does improving hygiene guarantee a higher valuation or sale price?</summary>
          <p>
            No. Buyers consider sustainable practice-wide earnings, growth quality, risk, market conditions, and their own valuation
            approach. Stronger hygiene systems and financial contribution may support a more compelling practice story, but Instrumental
            does not promise a valuation multiple, transaction outcome, or return on investment.
          </p>
        </details>
        <details>
          <summary>{"Is the website's financial calculator a forecast for my practice?"}</summary>
          <p>
            No. The calculator is an educational scenario based on assumptions entered by the visitor. It is not a practice audit, clinical
            assessment, financial forecast, or valuation opinion. An actual engagement would require a defined scope and review of relevant
            practice information.
          </p>
        </details>
      </div>
    </div>
  );
}
