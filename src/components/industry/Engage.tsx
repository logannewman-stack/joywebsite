import Link from "next/link";

/**
 * "The right relationship for the work.": the three ways of working together. Each card has a thin
 * gold line across its top, lifts a little under the pointer, and ends on a link down to the form
 * at the foot of the page that fills in "I am interested in" with the card's choice
 * (CollaborationForm; Dr. Joy, December 7).
 */
export function Engage() {
  return (
    <section className="ic-engage" id="work-together">
      <div className="dj-wrap">
        <span className="dj-label ic-eyebrow reveal">02 / How we work together</span>
        <div className="ic-engage-top">
          <h2 className="reveal">The right relationship for the work.</h2>
          <p className="reveal delay1">
            Choose the relationship that fits your objective: ongoing guidance, a defined project, or a focused educational collaboration.
          </p>
        </div>
        <div className="ic-engagements">
          <article className="ic-engagement reveal">
            <div className="num">01 / ONGOING</div>
            <svg
              aria-hidden="true"
              className="v15-graphic"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              viewBox="0 0 96 88"
            >
              <circle cx="48" cy="39" r="24" />
              <path className="accent" d="M48 15a24 24 0 0 1 23 18M71 33l-9-4m9 4 3-9M48 63a24 24 0 0 1-23-18M25 45l9 4m-9-4-3 9" />
              <rect height="18" rx="2" width="18" x="39" y="30" />
              <path d="M39 36h18M44 27v6m8-6v6M44 41h3m4 0h2" />
              <path d="M10 75h76" opacity=".35" />
            </svg>
            <h3>Fractional Clinical Strategy Advisory</h3>
            <p>
              Defined monthly access to strategy and clinical guidance, with larger projects contracted separately. Useful when priorities
              evolve across a product portfolio or launch cycle.
            </p>
            <Link className="ic-engage-link" href="#industry-form" data-interest="Fractional Clinical Strategy Advisory">
              Discuss advisory <span aria-hidden="true">↓</span>
            </Link>
          </article>
          <article className="ic-engagement reveal delay1">
            <div className="num">02 / DEFINED SCOPE</div>
            <svg
              aria-hidden="true"
              className="v15-graphic"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              viewBox="0 0 96 88"
            >
              <rect height="42" rx="2" width="64" x="16" y="21" />
              <path d="M16 32h64M31 32v31M49 32v31M65 32v31" opacity=".4" />
              <path className="accent" d="M22 43h19M37 52h22M56 42h18" strokeWidth="5" />
              <circle cx="23" cy="26" r="1.5" />
              <circle cx="29" cy="26" r="1.5" />
              <path d="M16 75h64M16 71v8M80 71v8" />
            </svg>
            <h3>Contracted Strategic Projects</h3>
            <p>
              An agreed problem, scope, timeline, and deliverables. Useful for a product assessment, curriculum build, clinical requirements
              review, or launch planning project.
            </p>
            <Link className="ic-engage-link" href="#industry-form" data-interest="Contracted Strategic Projects">
              Discuss a project <span aria-hidden="true">↓</span>
            </Link>
          </article>
          <article className="ic-engagement reveal delay2">
            <div className="num">03 / EDUCATION</div>
            <svg
              aria-hidden="true"
              className="v15-graphic"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              viewBox="0 0 96 88"
            >
              <rect height="36" rx="2" width="50" x="23" y="13" />
              <path className="accent" d="M29 39l12-11 11 6 15-13" />
              <path d="M48 49v8m-10 0h20" />
              <circle cx="20" cy="60" r="5" />
              <circle cx="48" cy="66" r="5" />
              <circle cx="76" cy="60" r="5" />
              <path d="M10 77q10-12 20 0M38 83q10-12 20 0M66 77q10-12 20 0" />
            </svg>
            <h3>{"Sponsored Education & Speaking"}</h3>
            <p>
              A focused education or professional engagement collaboration, with clear roles, content review, and appropriate disclosure of
              sponsorship.
            </p>
            <Link className="ic-engage-link" href="#industry-form" data-interest="Sponsored Education & Speaking">
              Discuss education <span aria-hidden="true">↓</span>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
