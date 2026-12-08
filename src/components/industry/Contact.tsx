import { CollaborationForm } from "./CollaborationForm";

/**
 * The closing call: "What are you building next?", with the short form on the page (Dr. Joy,
 * December 7: it replaces the button that opened an email, and its four field names are real fields).
 */
export function Contact() {
  return (
    <section className="ic-contact" id="industry-contact">
      <div className="dj-wrap ic-contact-inner">
        <span className="dj-label ic-eyebrow reveal">04 / Start a conversation</span>
        <h2 className="reveal">What are you building next?</h2>
        <p className="reveal delay1">
          Developing a product, preparing for launch, or trying to improve clinical uptake? Tell me about the challenge. We can explore
          whether advisory, project, or education support is the right fit.
        </p>
        <div className="ic-form-wrap reveal delay2">
          <CollaborationForm />
        </div>
      </div>
    </section>
  );
}
