/**
 * The P3 Field Guide: a reserved space for launch content. Every line in it is a note
 * about what is planned, kept exactly as designed until the client decides (data-review-note).
 */
export function FieldGuide() {
  return (
    <section className="future-guide" id="guide" data-review-note="">
      <div className="shell guide-grid">
        <div>
          <div className="tag">Future resource / preview only</div>
          <h2>The P3 Field Guide</h2>
          <p>
            A downloadable briefing is planned to explain the connected framework and the questions practice leaders should ask. Approved
            client stories and testimonials can be added only after permission is obtained. No download or email collection is active in
            this prototype.
          </p>
        </div>
        <div className="guide-pill">Reserved for launch content</div>
      </div>
    </section>
  );
}
