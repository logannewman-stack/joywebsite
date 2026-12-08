import { speakerPacket } from "./content";

/**
 * "Get the speaker packet": the short form that "Get the speaker packet" and
 * row 07 of the Meeting Planner Resources open. First name, last name and
 * email are required, organization is optional. Submitting sends it to
 * GoHighLevel through /api/inquiry as a `speaker_packet` entry (tag
 * "speaker-packet-request", src/content/integrations.ts), so every request
 * reaches Dr. Joy's contacts; once it is accepted the form gives way to the
 * packet's download link (behaviour/dialogs.ts). Until the webhook is set, it
 * says nothing was sent and offers an email to Dr. Joy instead.
 */
export function PacketDialog() {
  return (
    <dialog aria-labelledby="sp-packet-title" className="modal modal--packet" id="sp-packet">
      <div className="modal-content">
        <button aria-label="Close speaker packet form" className="close-modal" data-close-dialog type="button">
          <span aria-hidden="true">×</span>
        </button>
        <div className="dj-label">For meeting planners</div>
        <h2 id="sp-packet-title">Get the speaker packet</h2>
        <form className="packet-form">
          <input aria-hidden="true" autoComplete="off" className="sp-hp" name="company_website" tabIndex={-1} />
          <div className="fields">
            <div className="field">
              <label htmlFor="sp-packet-first">First name *</label>
              <input autoComplete="given-name" id="sp-packet-first" name="first" required />
            </div>
            <div className="field">
              <label htmlFor="sp-packet-last">Last name *</label>
              <input autoComplete="family-name" id="sp-packet-last" name="last" required />
            </div>
            <div className="field">
              <label htmlFor="sp-packet-email">Email address *</label>
              <input autoComplete="email" id="sp-packet-email" name="email" required type="email" />
            </div>
            <div className="field">
              <label htmlFor="sp-packet-organization">Organization</label>
              <input autoComplete="organization" id="sp-packet-organization" name="organization" />
            </div>
          </div>
          <div className="modal-foot">
            <small>* Required</small>
            <button className="dj-btn dj-btn--dark" type="submit">
              Get the speaker packet <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="form-msg" role="status" />
        </form>
        {/* Shown once the request is sent. */}
        <div className="packet-done" hidden tabIndex={-1}>
          <p>Thank you. Here is your speaker packet.</p>
          <a className="dj-btn dj-btn--dark" href={speakerPacket.href} rel="noopener noreferrer" target="_blank">
            {speakerPacket.name}
            <span className="dj-visually-hidden">{`, ${speakerPacket.type}, ${speakerPacket.size} (opens in a new tab)`}</span>
            <span aria-hidden="true">↗</span>
          </a>
          <small className="packet-meta">{`${speakerPacket.type} · ${speakerPacket.size}`}</small>
        </div>
      </div>
    </dialog>
  );
}
