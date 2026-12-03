/** Protocols: clinical and operational advisory, the illustrative framework card and four advisory areas. */
export function Protocols() {
  return (
    <section className="protocols" id="protocols">
      <div className="shell">
        <div className="protocol-grid">
          <div data-reveal="">
            <div className="tag">Protocols / clinical and operational advisory</div>
            <h2 className="section-title serif">
              {"Having protocols isn't the same as"} <em>having effective protocols.</em>
            </h2>
            <p className="lead">
              Protocols should be more than documents on a shelf. Some practices need standards built from the ground up. Others need
              existing standards evaluated because they are outdated, clinically incomplete, inefficient, or inconsistent with how the team
              actually delivers care.
            </p>
            <p className="lead">
              Instrumental <b>assesses, develops, and redesigns</b> evidence-informed clinical standards and operational workflows. We
              connect clinical decision-making, documentation, efficiency, provider capability, and the practical realities of the
              organization. The objective is not another binder. It is a standard people can use.
            </p>
            <div className="protocol-callout">
              <b>Clinical rigor meets operational reality.</b> We examine whether documentation supports care delivered, where workflows
              introduce avoidable friction, and how procedure selection aligns with current coding requirements. We also consider clinical
              time, appropriate instruments, and the resources providers need to deliver good care. Final diagnosis, coding, payer, and
              legal decisions remain with the appropriate professionals.
            </div>
            <a className="plain-link engagement-inline" href="#offers" data-offer-jump="0">
              See a Protocols engagement <span aria-hidden="true">→</span>
            </a>
            <nav className="explore-p3-links" aria-label="Other P3 engagement options">
              <span>EXPLORE ANOTHER ENGAGEMENT</span>
              <a href="#offers" data-offer-jump="1">
                Performance <span aria-hidden="true">↗</span>
              </a>
              <a href="#offers" data-offer-jump="2">
                Profitability <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </div>
          <div className="protocol-visual" data-reveal="">
            <div className="doc-corner">ILLUSTRATIVE FRAMEWORK</div>
            <div className="doc-paper">
              <div className="doc-top">
                <strong>INSTRUMENTAL / CARE SYSTEMS</strong>
                <span>STRATEGY + CLINICAL CLARITY</span>
              </div>
              <h3>From the standard to the chair.</h3>
              <div className="doc-row">
                <b>01</b>
                <span>Define what must be assessed</span>
              </div>
              <div className="doc-row">
                <b>02</b>
                <span>Clarify criteria, decision rights, and escalation</span>
              </div>
              <div className="doc-row">
                <b>03</b>
                <span>Document findings and care delivered</span>
              </div>
              <div className="doc-row">
                <b>04</b>
                <span>Translate decisions into workable clinical steps</span>
              </div>
              <div className="doc-row">
                <b>05</b>
                <span>Set follow-up, re-evaluation, and quality checks</span>
              </div>
              <div className="doc-bottom">
                <small>EVIDENCE-INFORMED</small>
                <small>WORKFLOW-READY</small>
                <small>OWNER-ALIGNED</small>
              </div>
            </div>
          </div>
        </div>
        <div className="protocol-areas" data-reveal="">
          <div className="area">
            <b>Assessment and clinical criteria</b>
            <p>
              New-patient evaluation, adult and pediatric periodontal assessment, medical-risk review, imaging, and diagnostic decision
              frameworks.
            </p>
          </div>
          <div className="area">
            <b>Pathways and continuing care</b>
            <p>
              Individualized treatment pathways, periodontal maintenance, recall intervals, referrals, and post-treatment re-evaluation.
            </p>
          </div>
          <div className="area">
            <b>Documentation and coding alignment</b>
            <p>
              Structured notes, charting, support for services actually delivered, and coordination with current CDT coding and billing
              resources.
            </p>
          </div>
          <div className="area">
            <b>Operational workflow design</b>
            <p>
              Chairside sequence, dentist handoffs, reappointment, reactivation, and consistent processes across providers or locations.
            </p>
          </div>
        </div>
        <p className="scope-note">
          The examples above describe advisory capabilities, not a fixed deliverable list. Project scope, adoption, and any training or
          rollout support are agreed with each client.
        </p>
      </div>
    </section>
  );
}
