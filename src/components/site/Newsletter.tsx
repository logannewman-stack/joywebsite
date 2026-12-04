"use client";

import { useId } from "react";
import { emailInputProps, FormAlert, Honeypot } from "@/components/inquiry/feedback";
import { FieldError } from "@/components/inquiry/fields";
import { IconSpinner } from "@/components/inquiry/icons";
import { NEWSLETTER_NOT_OPEN, SUBSCRIBED_MESSAGE, useNewsletterSignup } from "@/components/inquiry/NewsletterForm";

/**
 * The footer's newsletter field, as designed (Signature Finale), now sending
 * for real: the address goes to GoHighLevel through /api/inquiry, tagged
 * newsletter-from-dr-joy. It reports what actually happened: subscribed once
 * GoHighLevel accepted it; until the signup is opened (its own webhook,
 * GHL_WEBHOOK_URL_NEWSLETTER, set once the email service and sending schedule
 * are approved), that signup isn't open yet and nothing was sent, with the
 * email address as the way in.
 */
export function Newsletter() {
  const id = useId();
  const { status, sending, mailto, alertRef, doneRef, formRef, onSubmit } = useNewsletterSignup();

  if (status === "ok") {
    return (
      <p ref={doneRef} tabIndex={-1} role="status" className="sf-done">
        {SUBSCRIBED_MESSAGE}
      </p>
    );
  }

  return (
    <form ref={formRef} className="sf-form" aria-label="Newsletter" onSubmit={onSubmit}>
      <Honeypot />
      <label htmlFor={id}>Email address</label>
      <div data-field="email" data-label="Email">
        <div className="sf-field">
          <input id={id} name="email" type="email" autoComplete="email" placeholder="Your email address" required {...emailInputProps} />
          <button type="submit" aria-disabled={sending || undefined}>
            {sending ? <IconSpinner /> : null}
            {sending ? "Sending" : "Subscribe"} {!sending && <span aria-hidden="true">→</span>}
          </button>
        </div>
        <FieldError tone="dark" />
      </div>
      <div className="sf-status">
        <FormAlert ref={alertRef} status={status} mailto={mailto} tone="dark" notConnected={NEWSLETTER_NOT_OPEN} />
      </div>
    </form>
  );
}
