/** Who we advise: independent practices, multi-location groups and DSOs. */
export function Expertise() {
  return (
    <section className="audience" id="expertise">
      <div className="shell">
        <div className="tag" data-reveal="">
          Who we advise
        </div>
        <h2 className="section-title serif" data-reveal="">
          For leaders who want <em>more than activity.</em>
        </h2>
        <div className="audience-grid">
          <div className="audience-item" data-reveal="">
            <div className="tag">Independent practices</div>
            <h3>Clarity and consistency</h3>
            <p>{"Strengthen standards, team capability, and the hygiene department's role within practice operations."}</p>
          </div>
          <div className="audience-item" data-reveal="">
            <div className="tag">Multi-location groups</div>
            <h3>Alignment across teams</h3>
            <p>Reduce unnecessary variation and build repeatable clinical and operational expectations.</p>
          </div>
          <div className="audience-item" data-reveal="">
            <div className="tag">DSOs</div>
            <h3>Clinical depth at scale</h3>
            <p>Connect hygiene strategy with location-level execution, clinical governance, and enterprise objectives.</p>
          </div>
        </div>
        <div className="scale" data-reveal="">
          <div>
            <div className="tag">Enterprise application</div>
            <h3>Systems that travel. Clinical judgment that stays local.</h3>
            <p>
              Shared standards are most valuable when local teams can apply them appropriately. Instrumental helps organizations bring
              coherence to assessment, documentation, escalation, and team performance across locations.
            </p>
          </div>
          <div className="scale-dots">
            <span>LOCATION 01</span>
            <span>LOCATION 02</span>
            <span>LOCATION 03</span>
          </div>
        </div>
      </div>
    </section>
  );
}
