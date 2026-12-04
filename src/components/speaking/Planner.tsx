import { InquiryButton } from "@/components/inquiry";
import { mailto } from "@/content/site";

/** "Let's make it easy to plan.": a speaker resources request, or the availability form. */
export function Planner() {
  return (
    <section className="planner" id="planner">
      <div className="container">
        <div className="planner-header motion-reveal">
          <div>
            <div className="dj-label">Meeting planners</div>
            <h2 className="section-title">{"Let's make it easy to plan."}</h2>
          </div>
          <p>Find the resources you need, or tell me about your audience and what you are planning.</p>
        </div>
        <div className="planner-grid">
          <div className="planner-panel motion-reveal">
            <h3>Meeting Planner Resources</h3>
            <p>Professional bio, speaker packet, headshots, and detailed course information for your event.</p>
            <InquiryButton
              topic="speaking"
              href={mailto("Speaker Resources Request")}
              intro="Professional bio, speaker packet, headshots, and detailed course information for your event."
              preset={{ message: "Please send the speaker resources: professional bio, speaker packet, headshots, and course information." }}
            >
              Request speaker resources <span aria-hidden="true">↗</span>
            </InquiryButton>
          </div>
          <div className="planner-panel motion-reveal">
            <h3>Planning an Event?</h3>
            <p>{"Share the event date, your audience, and the program you're considering. We'll start with the right conversation."}</p>
            <button aria-haspopup="dialog" className="dj-btn dj-btn--dark" data-open-inquiry="Speaking inquiry" type="button">
              Check availability <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
