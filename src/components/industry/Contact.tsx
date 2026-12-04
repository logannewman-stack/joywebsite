import { InquiryButton } from "@/components/inquiry";
import { mailto } from "@/content/site";

/** The closing call: "What are you building next?", opening the inquiry panel (partnership or launch). */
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
        <div className="ic-brief-tags">
          <span>Product or technology</span>
          <span>Clinical audience</span>
          <span>Current challenge</span>
          <span>Decision timeline</span>
        </div>
        <div className="reveal delay2">
          <InquiryButton
            choices={["partnership", "clinical_launch", "general"]}
            href={mailto("Industry Collaboration Inquiry")}
            intro="Developing a product, preparing for launch, or trying to improve clinical uptake? Tell me about the challenge."
          >
            Discuss a Collaboration <span className="dj-arrow" aria-hidden="true">↗</span>
          </InquiryButton>
        </div>
      </div>
    </section>
  );
}
