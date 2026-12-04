/*
 * The few marks the forms need, drawn inline (no icon library): a check, a
 * close cross, an alert, a chevron for selects and the sending spinner. Each
 * is decorative (aria-hidden) and takes the text colour.
 */

type IconProps = { className?: string };

const base = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function IconCheck({ className = "inq-icon" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function IconClose({ className = "inq-icon" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function IconAlert({ className = "inq-icon" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.4v.1" />
    </svg>
  );
}

export function IconChevron({ className = "inq-icon" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6.5 9.5l5.5 5.5 5.5-5.5" />
    </svg>
  );
}

export function IconSpinner({ className = "inq-icon inq-spin" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M21 12a9 9 0 1 1-6.2-8.56" />
    </svg>
  );
}
