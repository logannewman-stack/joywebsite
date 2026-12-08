import { InterestLink } from "./interest";

/**
 * The invitation on black: three ways in (attend, bring P3 to a conference, bring it to a
 * team), each opening the interest form with its experience chosen, strung on the dotted pathway that drifts across the band.
 * The pathway moves for as long as the page is open, so it has a pause control (not in the
 * design; added for visitors who need the motion to stop).
 */
export function EducationInvite() {
  return (
    <section className="v30-invite" aria-labelledby="v30-invite-title">
      <div className="dj-wrap v30-wrap">
        <header className="v30-heading">
          <span className="dj-label dj-label--on-dark">Experience P3</span>
          <h2 id="v30-invite-title">
            Bring your questions.
            <br />
            Bring your curiosity.
          </h2>
          <p>
            Whether you want to attend P3, bring it to a conference, or arrange hands-on education for your dental team, choose the
            experience that fits your goals.
          </p>
        </header>
        <div className="v30-choices v34-pathway">
          <span className="v34-dots" aria-hidden="true" />
          <InterestLink className="v30-choice" experience="P3 Annual Conference">
            <span className="v34-node">
              <svg
                className="v30-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="7" r="3" />
                <path d="M5 20v-2a7 7 0 0 1 14 0v2" />
              </svg>
            </span>
            <span className="v30-audience">FOR CLINICIANS</span>
            <span className="v30-action">Attend a P3 event</span>
            <span className="v30-arrow" aria-hidden="true">
              ↗
            </span>
          </InterestLink>
          <InterestLink className="v30-choice" experience="P3 Interactive">
            <span className="v34-node">
              <svg
                className="v30-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="9" y="2" width="6" height="13" rx="3" />
                <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8" />
              </svg>
            </span>
            <span className="v30-audience">FOR MEETING PLANNERS</span>
            <span className="v30-action">Bring P3 to your conference</span>
            <span className="v30-arrow" aria-hidden="true">
              ↗
            </span>
          </InterestLink>
          <InterestLink className="v30-choice" experience="P3 In-Office Team Training">
            <span className="v34-node">
              <svg
                className="v30-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="7" r="3" />
                <path d="M2 20v-2a7 7 0 0 1 14 0v2M16 4a3 3 0 0 1 0 6M22 20v-2a6 6 0 0 0-4-5" />
              </svg>
            </span>
            <span className="v30-audience">FOR DENTAL TEAMS</span>
            <span className="v30-action">Bring P3 to your team</span>
            <span className="v30-arrow" aria-hidden="true">
              ↗
            </span>
          </InterestLink>
        </div>
        <button className="v34-pause" type="button" aria-pressed="false">
          Pause motion <span aria-hidden="true">❚❚</span>
        </button>
      </div>
    </section>
  );
}
