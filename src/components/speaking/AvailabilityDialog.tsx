/**
 * "Check Availability": the inquiry form every "Check availability" and
 * "Inquire" button opens. Nothing is stored or sent from the page: submitting
 * opens the visitor's email application with the details filled in
 * (see behaviour/dialogs.ts).
 *
 * The two notes marked data-review-note are Dr. Joy's notes inside the design
 * and are kept word for word until she decides what replaces them.
 */
export function AvailabilityDialog() {
  return (
    <dialog aria-labelledby="sp-availability-title" className="modal" id="sp-availability">
      <div className="modal-content">
        <button aria-label="Close inquiry form" className="close-modal" data-close-dialog type="button">
          <span aria-hidden="true">×</span>
        </button>
        <div className="dj-label">For meeting planners</div>
        <h2 id="sp-availability-title">Check Availability</h2>
        <p data-review-note>
          Share a few details about your event. In this design preview, the button prepares an email. Logan can connect the finished form to
          GoHighLevel.
        </p>
        <form>
          <div className="fields">
            <div className="field">
              <label htmlFor="sp-first">First name *</label>
              <input autoComplete="given-name" id="sp-first" name="first" required />
            </div>
            <div className="field">
              <label htmlFor="sp-last">Last name *</label>
              <input autoComplete="family-name" id="sp-last" name="last" required />
            </div>
            <div className="field">
              <label htmlFor="sp-email">Email address *</label>
              <input autoComplete="email" id="sp-email" name="email" required type="email" />
            </div>
            <div className="field">
              <label htmlFor="sp-organization">Organization</label>
              <input autoComplete="organization" id="sp-organization" name="organization" />
            </div>
            <div className="field">
              <label htmlFor="sp-eventdate">Event date</label>
              <input id="sp-eventdate" name="eventdate" type="date" />
            </div>
            <div className="field">
              <label htmlFor="sp-interest">Program of interest</label>
              <select id="sp-interest" name="interest">
                <option>Speaking inquiry</option>
                <option>Keynote</option>
                <option>Clinical course</option>
                <option>Hands-on workshop</option>
                <option>P3 conference workshop</option>
                <option>Other</option>
              </select>
            </div>
            <div className="field wide">
              <label htmlFor="sp-notes">Tell me about your event</label>
              <textarea id="sp-notes" name="notes" placeholder="Audience, goals, location, and program interests" />
            </div>
          </div>
          <div className="modal-foot">
            <small data-review-note>Prototype only. No form information is stored or submitted by this page.</small>
            <button className="dj-btn dj-btn--dark" type="submit">
              Compose inquiry email <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="form-msg" role="status" />
        </form>
      </div>
    </dialog>
  );
}
