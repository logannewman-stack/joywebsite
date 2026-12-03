/** Profitability: business and clinical alignment, with the four-stage consulting lens. */
export function Business() {
  return (
    <section className="business" id="business">
      <div className="shell business-grid">
        <div data-reveal="">
          <div className="tag">Profitability / business and clinical alignment</div>
          <h2 className="section-title serif">
            More value from the work. <em>Not simply more work from the team.</em>
          </h2>
          <p className="lead">
            A productive department can still be an expensive one. The goal is not the lowest cost of care or the fullest possible schedule.
            It is better clinical and operational performance from an appropriately resourced hygiene department.
          </p>
          <p className="lead">
            Through the integrated Profitability engagement, Instrumental examines where existing resources can work more effectively and
            where additional investment may be justified. The objective is to support appropriate collections and better department
            contribution <b>without operating expenses rising proportionally</b>, while protecting the patient, the provider, and the
            practice.
          </p>
          <p className="fine">
            This is a strategic objective, not a guaranteed financial result. Department contribution is not practice adjusted EBITDA; any
            valuation implications require separate practice-wide analysis.
          </p>
          <a className="plain-link" href="#calculator">
            Explore the operating model <span aria-hidden="true">→</span>
          </a>
          <a className="plain-link engagement-inline" href="#offers" data-offer-jump="2">
            Explore the Profitability engagement <span aria-hidden="true">→</span>
          </a>
          <nav className="explore-p3-links" aria-label="Other P3 engagement options">
            <span>EXPLORE ANOTHER ENGAGEMENT</span>
            <a href="#offers" data-offer-jump="0">
              Protocols <span aria-hidden="true">↗</span>
            </a>
            <a href="#offers" data-offer-jump="1">
              Performance <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
        <div className="fin-flow" data-reveal="">
          <div className="flow-head">The consulting lens / beyond the calculator</div>
          <div className="flow-stage">
            <div className="flow-no">01</div>
            <div>
              <b>Clinical standards and provider capability</b>
              <span>Care decisions, workflows, documentation, and execution</span>
            </div>
          </div>
          <div className="flow-stage">
            <div className="flow-no">02</div>
            <div>
              <b>Operational performance</b>
              <span>Clinical judgment, team capacity, ergonomics, and reliable workflows</span>
            </div>
          </div>
          <div className="flow-stage">
            <div className="flow-no">03</div>
            <div>
              <b>Collections with responsible additional investment</b>
              <span>Strengthen department contribution without proportional cost growth</span>
            </div>
          </div>
          <div className="flow-stage">
            <div className="flow-no">04</div>
            <div>
              <b>Sustainable EBITDA and possible practice value</b>
              <span>Business-wide earnings, financial sustainability, and transaction context</span>
            </div>
          </div>
          <div className="flow-small">
            A cheaper instrument, a shorter visit, or a reduced team is not automatically a better business decision. We evaluate financial
            impact without trading away appropriate care or provider capability.
          </div>
        </div>
      </div>
    </section>
  );
}
