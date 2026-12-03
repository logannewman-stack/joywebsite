/** "A direct way in": three shortcuts that open the matching engagement under How We Work. */
export function EngagementPreview() {
  return (
    <section className="engagement-preview" id="engagement-preview" aria-labelledby="previewTitle">
      <div className="shell preview-layout">
        <div className="preview-intro">
          <div className="tag">A direct way in</div>
          <h2 id="previewTitle" className="serif">
            Already know where you need help?
          </h2>
          <p>Skip to the engagement that fits. Read the scope, then download a brief you can share with your team.</p>
        </div>
        <div className="preview-options" aria-label="Jump to an engagement">
          <a href="#offers" data-offer-jump="0" className="preview-choice">
            <span className="preview-count">01</span>
            <span className="preview-main">
              <strong>Protocols</strong>
              <small>Develop or redesign clinical systems</small>
            </span>
            <span aria-hidden="true" className="preview-arrow">
              ↗
            </span>
          </a>{" "}
          <a href="#offers" data-offer-jump="1" className="preview-choice">
            <span className="preview-count">02</span>
            <span className="preview-main">
              <strong>Performance</strong>
              <small>Hands-on clinical team training</small>
            </span>
            <span aria-hidden="true" className="preview-arrow">
              ↗
            </span>
          </a>{" "}
          <a href="#offers" data-offer-jump="2" className="preview-choice">
            <span className="preview-count">03</span>
            <span className="preview-main">
              <strong>Profitability</strong>
              <small>Typically 6–12 months of strategic advisory</small>
            </span>
            <span aria-hidden="true" className="preview-arrow">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
