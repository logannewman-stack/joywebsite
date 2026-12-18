"use client";

import { emailInputProps, FormAlert, Honeypot } from "@/components/inquiry/feedback";
import { FieldError } from "@/components/inquiry/fields";
import { IconSpinner } from "@/components/inquiry/icons";
import { NEWSLETTER_NOT_OPEN, SUBSCRIBED_MESSAGE, useNewsletterSignup } from "@/components/inquiry/NewsletterForm";

/**
 * The From Dr. Joy signup in the newsletter band, open (Dr. Joy, December 7).
 * The address goes to GoHighLevel through /api/inquiry like the footer's
 * signup (useNewsletterSignup), and the form reports what actually happened:
 * subscribed once GoHighLevel accepted it, or, while GoHighLevel is not
 * connected (the API, or GHL_WEBHOOK_URL_NEWSLETTER), that nothing was sent.
 */
export function InsightsSignup() {
  const { status, sending, mailto, alertRef, doneRef, formRef, onSubmit } = useNewsletterSignup();

  if (status === "ok") {
    return (
      <p ref={doneRef} tabIndex={-1} role="status" className="is-news-done">
        {SUBSCRIBED_MESSAGE}
      </p>
    );
  }

  return (
    <form ref={formRef} className="is-news-form" aria-label="Insights newsletter" onSubmit={onSubmit}>
      <Honeypot />
      <div data-field="email" data-label="Email">
        <label htmlFor="signupEmail">Email address</label>
        <input autoComplete="email" id="signupEmail" name="email" placeholder="name@example.com" required type="email" {...emailInputProps} />
        <FieldError />
      </div>
      <button className="dj-btn dj-btn--dark" type="submit" aria-disabled={sending || undefined}>
        {sending ? <IconSpinner /> : null}
        {sending ? "Sending" : "Subscribe to From Dr. Joy"} {!sending && <span aria-hidden="true">↗</span>}
      </button>
      <FormAlert ref={alertRef} status={status} mailto={mailto} notConnected={NEWSLETTER_NOT_OPEN} />
    </form>
  );
}
