/**
 * "Delivery Formats": four formats along one line. As the row scrolls into
 * view a gold rule runs across it and each format lights in turn; every card
 * opens the availability form with its format chosen.
 */
export function Formats() {
  return (
    <section className="formats" id="speaking-formats">
      <div className="container">
        <div className="formats-head motion-reveal">
          <div>
            <div className="dj-label">Ways to collaborate</div>
            <h2 className="section-title">Delivery Formats</h2>
          </div>
          <p>Choose the format that fits your audience, schedule, and learning goals.</p>
        </div>
        <div className="format-grid">
          <div aria-hidden="true" className="format-line">
            <i />
          </div>
          <article className="format-card">
            <span aria-hidden="true" className="format-motion-rule" />
            <div className="format-n">01 / INSPIRE</div>
            <h3>Keynotes</h3>
            <p>Featured presentations for conferences, study clubs, and professional organizations, shaped for your event.</p>
            <button aria-haspopup="dialog" className="dj-btn dj-btn--dark" data-open-inquiry="Keynote" type="button">
              Check availability <span aria-hidden="true">↗</span>
            </button>
          </article>
          <article className="format-card">
            <span aria-hidden="true" className="format-motion-rule" />
            <div className="format-n">02 / EXPLORE</div>
            <h3>Clinical Courses</h3>
            <p>Evidence-based lectures with practical approaches to assessment, treatment, communication, and prevention.</p>
            <button aria-haspopup="dialog" className="dj-btn dj-btn--dark" data-open-inquiry="Clinical course" type="button">
              Check availability <span aria-hidden="true">↗</span>
            </button>
          </article>
          <article className="format-card">
            <span aria-hidden="true" className="format-motion-rule" />
            <div className="format-n">03 / PARTICIPATE</div>
            <h3>Hands-On Workshops</h3>
            <p>Skill-focused learning with instruments and product in hand, including P3 conference workshops.</p>
            <button aria-haspopup="dialog" className="dj-btn dj-btn--dark" data-open-inquiry="Hands-on workshop" type="button">
              Check availability <span aria-hidden="true">↗</span>
            </button>
          </article>
          <article className="format-card">
            <span aria-hidden="true" className="format-motion-rule" />
            <div className="format-n">04 / CONNECT</div>
            <h3>Virtual</h3>
            <p>Live webinars for study clubs, organizations, and distributed teams.</p>
            <button aria-haspopup="dialog" className="dj-btn dj-btn--dark" data-open-inquiry="Virtual presentation" type="button">
              Check availability <span aria-hidden="true">↗</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
