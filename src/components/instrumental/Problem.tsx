/** "The real question": why hygiene still underperforms, in three rows. */
export function Problem() {
  return (
    <section className="problem" id="ins-why">
      <div className="shell problem-grid">
        <div data-reveal="">
          <div className="tag">The real question</div>
          <h2 className="problem-quote">
            {"You've invested in protocols. You've invested in training. You know the numbers."}{" "}
            <em>So why is hygiene still underperforming?</em>
          </h2>
          <div className="gold-rule" />
          <p className="lead">
            The answer is not always another course, another binder, or another production goal. More value from the work does not have to
            mean more work from the team.
          </p>
        </div>
        <div data-reveal="">
          <div className="problem-steps">
            <div className="problem-row">
              <span>01</span>
              <div>
                <b>The standards exist</b>
                <p>But are they current, clinically useful, and built around how the practice actually operates?</p>
              </div>
            </div>
            <div className="problem-row">
              <span>02</span>
              <div>
                <b>The team has been trained</b>
                <p>But do the skills, decisions, and workflows hold together once everyone returns to the chair?</p>
              </div>
            </div>
            <div className="problem-row">
              <span>03</span>
              <div>
                <b>The department is producing</b>
                <p>But what remains after operating costs, collections adjustments, and inconsistent execution?</p>
              </div>
            </div>
          </div>
          <p className="problem-ending">
            Sometimes the missing piece is not information. It is the alignment of standards, capability, and business performance.
          </p>
          <a className="plain-link engagement-inline" href="#offers">
            See how Instrumental works <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
