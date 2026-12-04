"use client";

import { useId, useState, type FormEvent } from "react";
import { mailto, site } from "@/content/site";

/**
 * The footer's newsletter field, as designed.
 *
 * The email service (GoHighLevel) and the sending schedule are not confirmed
 * yet, so nothing is subscribed and nothing claims to be. Submitting says so
 * and offers the one route that does work today: an email to Dr. Joy's
 * address. When the service is connected, post the address there and show its
 * real answer, success or failure.
 */
export function Newsletter() {
  const id = useId();
  const [asked, setAsked] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setAsked(typeof email === "string" ? email.trim() : "");
  };

  const subject = "Add me to From Dr. Joy";
  const body = asked ? `Please add ${asked} to From Dr. Joy.` : "";
  const href = body ? `${mailto(subject)}&body=${encodeURIComponent(body)}` : mailto(subject);

  return (
    <form className="sf-form" aria-label="Newsletter" onSubmit={onSubmit}>
      <label htmlFor={id}>Email address</label>
      <div className="sf-field">
        <input id={id} name="email" type="email" autoComplete="email" placeholder="Your email address" required />
        <button type="submit">
          Subscribe <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className="sf-status" role="status" aria-live="polite">
        {asked ? (
          <>
            Newsletter signup isn’t open yet, so nothing was sent. To be added when it starts, email{" "}
            <a href={href}>{site.email}</a>.
          </>
        ) : null}
      </p>
    </form>
  );
}
