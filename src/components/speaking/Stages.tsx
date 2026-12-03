import { stageRibbons } from "./content";

/**
 * "Where I've Spoken" on the page's own pale stone texture: two ribbons of
 * stages and organizations drifting in opposite directions (with a pause
 * button), then Anne Duffy's endorsement.
 *
 * Each ribbon holds its names twice so it can loop without a seam; the second
 * copy is hidden from assistive technology and whenever the ribbon stands still.
 */
export function Stages() {
  return (
    <section className="stages" id="stages">
      <div className="container">
        <div className="stages-heading motion-reveal">
          <div className="dj-label">Selected stages &amp; organizations</div>
          <h2 className="section-title">{"Where I've Spoken"}</h2>
          <p>Conferences, associations, and industry stages across the United States and Canada.</p>
        </div>
        <div className="stage-motion">
          {stageRibbons.map((names, track) => (
            <div className={`name-track track-${track}`} key={track}>
              <div>
                {names.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
              <div aria-hidden="true">
                {names.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="stage-pause">
          <button aria-pressed="false" type="button">
            Pause movement
          </button>
        </div>
        <div aria-label="Meeting planner testimonial" className="stage-endorsement motion-reveal" role="group">
          <div className="dj-label dj-label--plain stage-endorsement-label">A WORD FROM A MEETING PLANNER</div>
          <div className="stage-endorsement-main">
            <span aria-hidden="true" className="stage-endorsement-symbol">
              “
            </span>
            <blockquote>
              When she keynoted our sold-out conference, she created a meaningful experience that sparked connection, confidence, and a
              lasting impact that resonated with our attendees long after the event ended.
            </blockquote>
          </div>
          <div className="stage-endorsement-credit">
            <strong>Anne Duffy</strong>
            <span>Founder &amp; CEO, Dental Entrepreneur Woman (DeW)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
