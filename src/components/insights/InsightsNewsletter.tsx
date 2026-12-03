import { InsightsSignup } from "./InsightsSignup";

/** The newsletter band on marble. The form answers honestly until the email service is connected. */
export function InsightsNewsletter() {
  return (
    <section className="is-section is-news" id="newsletter">
      <div className="dj-wrap is-news-layout">
        <div className="is-news-copy reveal">
          <span className="dj-label">04 / Stay connected</span>
          <h2>From Dr. Joy</h2>
          <p>Clinical perspectives. Professional conversations. Ideas worth exploring.</p>
          <p className="is-small">
            Join me as I examine the evolving landscape of dentistry, challenge conventional thinking, and share what I am learning along
            the way.
          </p>
        </div>
        <div className="is-news-card reveal">
          <span className="dj-label">Newsletter</span>
          <h3>Good ideas are worth sharing.</h3>
          <InsightsSignup />
        </div>
      </div>
    </section>
  );
}
