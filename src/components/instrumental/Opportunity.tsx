import { Calculator } from "./Calculator";
import { StoryDashboard } from "./StoryDashboard";

/** "Read the whole story": the four-step story with its demo dashboard, then the illustrative calculator. */
export function Opportunity() {
  return (
    <section className="snapshot" id="opportunity">
      <div className="shell">
        <div className="section-head" data-reveal="">
          <div className="tag">Read the whole story</div>
          <h2 className="section-title serif">
            You know the schedule. <em>Do you know the story your hygiene numbers are telling?</em>
          </h2>
          <p className="lead">
            The visible numbers are only part of the picture. The hidden leakage is where strategy begins. A busy department can generate
            impressive collections while high operating costs limit what remains. Better performance is not the same as cutting the quality
            of care.
          </p>
        </div>
        <StoryDashboard />
        <Calculator />
      </div>
    </section>
  );
}
