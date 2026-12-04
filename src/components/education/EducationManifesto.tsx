/**
 * The principle on marble: no two P3 events are the same.
 * (In the design this block sits outside the scripted part of the page, so it has no
 * entrance animation; it has none here either.)
 */
export function EducationManifesto() {
  return (
    <section className="manifesto v24-bridge" aria-labelledby="v24-bridge-heading">
      <div className="dj-wrap">
        <div className="v24-bridge-inner">
          <span className="dj-label">A principle, not a repeated script</span>
          <h2 id="v24-bridge-heading">
            No two P3 events <strong>are ever the same.</strong>
          </h2>
          <div className="v24-rule" aria-hidden="true" />
          <p className="v24-changing">The participants change. The technology changes. The questions change.</p>
          <p className="v24-purpose">
            <strong>{"The purpose doesn't:"}</strong> create room for clinicians to learn, try, refine, and feel valued.
          </p>
          <a className="dj-link" href="#formats">
            See the ways to experience P3 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
