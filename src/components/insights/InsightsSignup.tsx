/**
 * The signup form in the newsletter band, exactly as approved: the field and
 * button are switched off and the note under them says why.
 *
 * The email service and the sending schedule are not confirmed, so nothing can
 * be subscribed yet. When the service is connected: remove `disabled` from the
 * field and the button, post the address to the service, and show its real
 * answer (success or failure) in the note.
 */
export function InsightsSignup() {
  return (
    <form className="is-news-form" aria-label="Insights newsletter">
      <label htmlFor="signupEmail">Email address</label>
      <input aria-describedby="signupNotice" autoComplete="email" disabled id="signupEmail" name="email" placeholder="name@example.com" type="email" />
      <button className="dj-btn dj-btn--dark" disabled type="button">
        Subscribe to From Dr. Joy <span aria-hidden="true">↗</span>
      </button>
      <p className="is-note" data-review-note id="signupNotice">
        Newsletter signup will open when the email platform and publishing schedule are ready.
      </p>
    </form>
  );
}
