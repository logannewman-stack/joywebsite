import type { ReactNode } from "react";

/**
 * The five line drawings of the capability areas. Each appears three times in the design
 * (the stepper, its capability row, and the "clinical insight" diagram), always the same artwork.
 */
const DRAWINGS = {
  develop: (
    <>
      <rect height="31" rx="2" width="32" x="9" y="10" />
      <path d="M16 18h18M16 25h12M16 32h9M41 19h9v28H21v-6M33 37l12-12 4 4-12 12-6 2z" />
      <circle className="rose" cx="37" cy="14" r="3" />
    </>
  ),
  position: (
    <>
      <circle cx="29" cy="29" r="19" />
      <circle cx="29" cy="29" r="11" />
      <path d="M29 4v9M29 45v9M4 29h9M45 29h9M29 29l14-14" />
      <circle className="rose" cx="29" cy="29" r="3" />
      <path className="rose" d="M42 11h7v7" />
    </>
  ),
  introduce: (
    <>
      <path d="M8 45h43M12 42V31h8v11M25 42V24h8v18M38 42V14h8v28M11 23l12-8 9 3 15-11M40 7h7v7" />
      <circle className="rose" cx="47" cy="7" r="3" />
    </>
  ),
  educate: (
    <>
      <path d="M8 14c8-4 15-3 21 2v29c-6-5-13-6-21-2zM50 14c-8-4-15-3-21 2v29c6-5 13-6 21-2zM13 22l10 2M13 29l10 2M35 24l10-2M35 31l10-2" />
      <path className="rose" d="M23 8l6-4 6 4" />
    </>
  ),
  engage: (
    <>
      <circle cx="29" cy="12" r="6" />
      <circle cx="12" cy="40" r="6" />
      <circle cx="46" cy="40" r="6" />
      <path d="M26 18L15 34M32 18l11 16M18 40h22" />
      <circle className="rose" cx="29" cy="30" r="4" />
      <path d="M29 18v8M16 37l9-5M42 37l-9-5" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export function LineArt({ name }: { name: keyof typeof DRAWINGS }) {
  return (
    <svg
      aria-hidden="true"
      className="v10-line-art"
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 58 58"
    >
      {DRAWINGS[name]}
    </svg>
  );
}
