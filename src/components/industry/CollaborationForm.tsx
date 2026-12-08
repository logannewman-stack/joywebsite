"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { EMAIL_MESSAGE, emailInputProps, flagField, FormAlert, Honeypot, mailtoFrom, sendInquiry, type Status } from "@/components/inquiry/feedback";
import { Field, Select, TextArea } from "@/components/inquiry/fields";
import { IconCheck, IconSpinner } from "@/components/inquiry/icons";
import { useInlineValidation } from "@/components/inquiry/validation";
import { collaborationInterests, inquiryTypes } from "@/content/integrations";

/**
 * The form under "What are you building next?" (Dr. Joy, December 7), on the page rather than in
 * the inquiry panel. First name, last name, email and company are required; the rest is optional.
 * It posts to /api/inquiry as "industry_collaboration" (GoHighLevel tag industry-collaboration)
 * and, like every form on the site, says plainly if it could not send and offers the email address.
 *
 * "I am interested in" is filled in by the links on the three cards above ("Discuss advisory" and
 * the others carry data-interest); the field shows a brief highlight when a link fills it.
 */
export function CollaborationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState(0);
  const [mailto, setMailto] = useState("");
  const [flash, setFlash] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const formEl = useRef<HTMLFormElement | null>(null);
  const validation = useInlineValidation();
  // One ref for both: this form's own handle, and the inline validation (which returns its cleanup).
  const formRef = useCallback(
    (el: HTMLFormElement | null) => {
      formEl.current = el;
      return validation(el);
    },
    [validation],
  );
  const sending = status === "sending";

  useEffect(() => {
    if (status === "error" || status === "not_configured") alertRef.current?.focus();
    if (status === "ok") doneRef.current?.focus();
  }, [status, attempt]);

  // The cards' links carry their choice down to "I am interested in".
  useEffect(() => {
    let timer = 0;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.<HTMLElement>("[data-interest]");
      const select = formEl.current?.elements.namedItem("interest");
      if (!link || !(select instanceof HTMLSelectElement)) return;
      select.value = link.dataset.interest ?? "";
      setFlash(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFlash(false), 1400);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer);
    };
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setStatus("sending");
    const result = await sendInquiry("industry_collaboration", form);
    if (result === "invalid_email") {
      setStatus("idle");
      flagField(form, "email", EMAIL_MESSAGE);
      return;
    }
    if (result !== "ok") setMailto(mailtoFrom(form, inquiryTypes.industry_collaboration.title));
    setStatus(result);
    setAttempt((n) => n + 1);
  };

  if (status === "ok") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="inq-done ic-form-done">
        <span className="inq-badge">
          <IconCheck />
        </span>
        <p className="inq-done-title">Thank you.</p>
        <p className="inq-lead">Your message is on its way. You’ll hear back soon.</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="inq-form ic-form"
      id="industry-form"
      aria-label="Discuss a Collaboration"
    >
      <Honeypot />
      <div className="inq-pair">
        <Field label="First name" name="first_name" required autoComplete="given-name" />
        <Field label="Last name" name="last_name" required autoComplete="family-name" />
      </div>
      <div className="inq-pair">
        <Field label="Email" name="email" type="email" required autoComplete="email" inputProps={emailInputProps} />
        <Field label="Company" name="company" required autoComplete="organization" />
      </div>
      <div className={flash ? "ic-form-interest is-prefilled" : "ic-form-interest"}>
        <Select label="I am interested in" name="interest" options={[...collaborationInterests]} />
      </div>
      <div className="inq-pair">
        <Field label="Product or technology" name="product" />
        <Field label="Clinical audience" name="audience" />
      </div>
      <TextArea label="Current challenge" name="challenge" rows={3} />
      <Field label="Decision timeline" name="timeline" />

      <p className="inq-small">Your details are used to respond to your inquiry.</p>

      <FormAlert ref={alertRef} status={status} mailto={mailto} />

      <div>
        <button type="submit" aria-disabled={sending || undefined} className="dj-btn dj-btn--dark inq-submit">
          {sending ? <IconSpinner /> : null}
          {sending ? "Sending" : "Discuss a Collaboration"}
          {!sending && <span aria-hidden="true">↗</span>}
        </button>
      </div>
    </form>
  );
}
