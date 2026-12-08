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
            These three illustrative scenarios show how I approach different product challenges and what each engagement could deliver.
            They do not describe or identify a particular client engagement.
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
                I compare the prototype with how hygienists assess and document periodontal findings. That helps identify unclear terms,
                missing steps, and decisions that need more clinician input.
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
                I compare the product message with what clinicians need and consider when buying, then identify which clinical benefits
                need to come through more clearly.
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
                I align launch messaging, educator training, and conference activities around practical examples of when and how
                clinicians would use the product.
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
