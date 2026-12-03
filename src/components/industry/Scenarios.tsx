export function Scenarios() {
  return (
    <section className="ic-scenarios" id="applications">
      <div className="dj-wrap">
        <span className="dj-label ic-eyebrow reveal">What this can look like</span>
        <div className="ic-scenarios-heading">
          <h2 className="reveal">
            Different problems.
            <br />
            Different kinds of work.
          </h2>
          <p className="reveal delay1">
            These illustrative scenarios connect a company’s challenge with the work I can deliver. They do not describe or identify a
            particular client engagement.
          </p>
        </div>
        <div className="ic-scenarios-list">
          <article className="ic-scenario reveal">
            <span className="ic-scenario-num">01</span>
            <div>
              <span className="mini">PRODUCT IN DEVELOPMENT</span>
              <h3>{"The workflow isn't ready for hygienists."}</h3>
            </div>
            <div>
              <p>
                Review the proposed experience against actual periodontal assessment and documentation workflows. Identify missing
                decisions, confusing terminology, and moments where additional clinician input is necessary.
              </p>
              <strong>Possible output</strong>
              <p>Clinical requirements and prioritized prototype feedback.</p>
            </div>
          </article>
          <article className="ic-scenario reveal">
            <span className="ic-scenario-num">02</span>
            <div>
              <span className="mini">ESTABLISHED PRODUCT</span>
              <h3>{"The feature isn't connecting."}</h3>
            </div>
            <div>
              <p>
                {
                  "Compare the company's lead message with the needs and purchasing considerations of the intended clinician. Evaluate whether clinical benefits are sufficiently clear."
                }
              </p>
              <strong>Possible output</strong>
              <p>Positioning recommendations and a revised education brief.</p>
            </div>
          </article>
          <article className="ic-scenario reveal">
            <span className="ic-scenario-num">03</span>
            <div>
              <span className="mini">UPCOMING LAUNCH</span>
              <h3>The product needs a clinical introduction.</h3>
            </div>
            <div>
              <p>
                Align launch communication, educator readiness, practice use cases, and conference activities so that awareness is
                accompanied by useful professional education.
              </p>
              <strong>Possible output</strong>
              <p>Clinical launch plan, training outline, and engagement priorities.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
