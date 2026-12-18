"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { EMAIL_MESSAGE, emailInputProps, flagField, FormAlert, Honeypot, mailtoFrom, sendInquiry, type Status } from "./feedback";
import { FieldError } from "./fields";
import { IconCheck, IconSpinner } from "./icons";
import { useInlineValidation } from "./validation";

/** What a visitor sees once subscribed. It promises nothing the email service might not send. */
export const SUBSCRIBED_MESSAGE = "You’re subscribed to From Dr. Joy. Thank you.";

/**
 * What FormAlert says while the signup is not connected (neither the GoHighLevel API nor GHL_WEBHOOK_URL_NEWSLETTER set).
 * Dr. Joy opened the signup on December 7, so it no longer says it will open later. Pass as its `notConnected`.
 */
export const NEWSLETTER_NOT_OPEN: [string, string] = [
  "Newsletter signup isn’t connected yet, so nothing was sent.",
  "To subscribe, email",
];

/**
 * The From Dr. Joy signup's behaviour, for a form in its own design (the
 * footer's Signature Finale, Insights' signup): posts the address to
 * /api/inquiry as a "newsletter" entry (GoHighLevel tag newsletter-from-dr-joy)
 * and reports honestly. "ok" only once GoHighLevel has accepted it;
 * "not_configured" while the signup is not connected (neither the GoHighLevel
 * API nor GHL_WEBHOOK_URL_NEWSLETTER is set: nothing was sent; say so with
 * NEWSLETTER_NOT_OPEN and offer the email address); "error" if the send failed.
 *
 * Put `formRef` and `onSubmit` on the <form>, `alertRef` on <FormAlert> and
 * `doneRef` on the thank-you element; focus moves to whichever appears. The
 * email input needs name="email" inside a [data-field] wrapper holding a
 * <FieldError /> for its inline message.
 */
export function useNewsletterSignup() {
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState(0);
  const [mailto, setMailto] = useState("");
  const alertRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);
  const formRef = useInlineValidation();
  const sending = status === "sending";

  useEffect(() => {
    if (status === "ok") doneRef.current?.focus();
    if (status === "error" || status === "not_configured") alertRef.current?.focus();
  }, [status, attempt]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setStatus("sending");
    const result = await sendInquiry("newsletter", form);
    if (result === "invalid_email") {
      setStatus("idle");
      flagField(form, "email", EMAIL_MESSAGE);
      return;
    }
    if (result !== "ok") setMailto(mailtoFrom(form, "Subscribe to From Dr. Joy"));
    setStatus(result);
    setAttempt((n) => n + 1);
  };

  return { status, sending, mailto, alertRef, doneRef, formRef, onSubmit };
}

/** A ready-made From Dr. Joy signup in the site's style, for a page that has none of its own design. */
export function NewsletterForm({
  tone = "light",
  cta = "Subscribe",
  placeholder = "Your email address",
  label = "Email address",
  className = "",
}: {
  tone?: "light" | "dark";
  cta?: string;
  placeholder?: string;
  label?: string;
  className?: string;
}) {
  const id = useId();
  const { status, sending, mailto, alertRef, doneRef, formRef, onSubmit } = useNewsletterSignup();
  const toneClass = tone === "dark" ? "inq-news inq-news--dark" : "inq-news";

  if (status === "ok") {
    return (
      <p ref={doneRef} tabIndex={-1} role="status" className={`${toneClass} inq-news-done ${className}`}>
        <span className="inq-badge inq-badge--small">
          <IconCheck />
        </span>
        {SUBSCRIBED_MESSAGE}
      </p>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className={`${toneClass} ${className}`} aria-label="From Dr. Joy newsletter">
      <Honeypot />
      <label htmlFor={`${id}-email`}>{label}</label>
      <div data-field="email" data-label="Email">
        <div className="inq-news-field">
          <input id={`${id}-email`} type="email" name="email" required autoComplete="email" placeholder={placeholder} {...emailInputProps} />
          <button type="submit" aria-disabled={sending || undefined}>
            {sending ? <IconSpinner /> : null}
            {sending ? "Sending" : cta}
            {!sending && <span aria-hidden="true">→</span>}
          </button>
        </div>
        <FieldError tone={tone} />
      </div>
      <FormAlert ref={alertRef} status={status} mailto={mailto} tone={tone} notConnected={NEWSLETTER_NOT_OPEN} />
    </form>
  );
}
