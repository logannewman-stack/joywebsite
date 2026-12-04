"use client";

import { useId, type ChangeEventHandler, type InputHTMLAttributes, type ReactNode } from "react";
import { IconAlert, IconChevron } from "./icons";

/*
 * Form fields for the inquiry panel, in the site's own type (Inter, ink on
 * white, thin grey lines). Labels are sentence case at 14px so they read
 * easily on a phone; optional fields say so on the right, required ones carry
 * no mark. Each wrapper has data-field / data-label, which the email fallback
 * uses to label what the visitor typed. A field is a wrapper holding its
 * <label>, its control and the place for its validation message: the message
 * sits outside the label so it is read as the field's description, not as
 * part of its name. Styles: styles/inquiry.css.
 */

/**
 * Where a field's validation message appears, inside its [data-field] wrapper. It is empty and hidden
 * until a check fails; useInlineValidation (validation.ts) fills it in and shows it. Ink on white,
 * white on black: the site has no warning colour.
 */
export function FieldError({ tone = "light" }: { tone?: "light" | "dark" }) {
  const id = useId();
  return (
    <span id={`${id}-error`} data-error hidden className={tone === "dark" ? "inq-error inq-error--dark" : "inq-error"}>
      <IconAlert className="inq-icon inq-error-icon" />
      <span data-error-text />
    </span>
  );
}

function FieldLabel({ label, required, hint }: { label: string; required?: boolean; hint?: string }) {
  const note = hint ?? (required ? null : "Optional");
  return (
    <span className="inq-label">
      <span>{label}</span>
      {note && <span className="inq-note">{note}</span>}
    </span>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
  hint,
  defaultValue,
  inputProps,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  /** Replaces the "Optional" note, e.g. "Required for texts". */
  hint?: string;
  defaultValue?: string;
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
}) {
  const id = useId();
  return (
    <div className="inq-field" data-field={name} data-label={label}>
      <label htmlFor={id}>
        <FieldLabel label={label} required={required} hint={hint} />
      </label>
      <input
        {...inputProps}
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="inq-control"
      />
      <FieldError />
    </div>
  );
}

export function TextArea({
  label,
  name,
  required = false,
  rows = 4,
  defaultValue,
}: {
  label: string;
  name: string;
  required?: boolean;
  rows?: number;
  defaultValue?: string;
}) {
  const id = useId();
  return (
    <div className="inq-field" data-field={name} data-label={label}>
      <label htmlFor={id}>
        <FieldLabel label={label} required={required} />
      </label>
      <textarea id={id} name={name} required={required} rows={rows} defaultValue={defaultValue} className="inq-control inq-textarea" />
      <FieldError />
    </div>
  );
}

export function Select({
  label,
  name,
  options,
  required = false,
  defaultValue = "",
  hint,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  defaultValue?: string;
  hint?: string;
}) {
  const id = useId();
  return (
    <div className="inq-field" data-field={name} data-label={label}>
      <label htmlFor={id}>
        <FieldLabel label={label} required={required} hint={hint} />
      </label>
      <span className="inq-select">
        <select id={id} name={name} required={required} defaultValue={defaultValue} className="inq-control">
          <option value="" disabled>
            Choose one
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <IconChevron className="inq-icon inq-chevron" />
      </span>
      <FieldError />
    </div>
  );
}

export function CheckGroup({
  legend,
  name,
  options,
  defaultValues = [],
}: {
  legend: string;
  name: string;
  options: string[];
  defaultValues?: string[];
}) {
  return (
    <fieldset className="inq-field inq-checks" data-field={name} data-label={legend}>
      <legend>
        <FieldLabel label={legend} />
      </legend>
      <div className="inq-chips">
        {options.map((o) => (
          <label key={o} className="inq-chip">
            <input type="checkbox" name={name} value={o} defaultChecked={defaultValues.includes(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Consent({
  name,
  label,
  children,
  onChange,
  defaultChecked,
}: {
  name: string;
  /** Short name for the email fallback, e.g. "Text messages". */
  label?: string;
  children: ReactNode;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  defaultChecked?: boolean;
}) {
  return (
    <label className="inq-consent" data-field={name} data-label={label ?? name}>
      <input type="checkbox" name={name} onChange={onChange} defaultChecked={defaultChecked} />
      <span>
        {children} <span className="inq-note">(optional)</span>
      </span>
    </label>
  );
}
