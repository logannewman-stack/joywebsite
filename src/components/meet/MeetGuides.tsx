/**
 * 06 / Community & service: the Bowie Boys & Girls Club story in four chapters.
 * The chapter list is readable on its own; MeetBehaviour plays the chapters in
 * the panel beside it (once when it comes into view, then on "Play story" and
 * "Replay"), moving the marker round the field and counting up the years.
 */
export function MeetGuides() {
  return (
    <section className="section community" id="guides">
      <div className="dj-wrap">
        <div className="community-heading">
          <span className="dj-label">{"06 / Community & service"}</span>
          <h2>What guides my work.</h2>
          <p>It started at a football field in Bowie.</p>
        </div>
        <div className="story-shell" id="story-shell">
          <div className="story-side">
            <div className="story-kicker">
              {"THE BOWIE BOYS & GIRLS CLUB"} <span>01 — 04</span>
            </div>
            <div aria-label="Community story chapters" className="story-steps" role="group">
              <button aria-pressed="true" className="story-step" type="button">
                <span>01</span>
                <span>
                  <strong>It started with football.</strong>
                  <small>My oldest son joined the club. I had a lot to say about how I thought things should go.</small>
                </span>
              </button>
              <button aria-pressed="false" className="story-step" type="button">
                <span>02</span>
                <span>
                  <strong>A question changed things.</strong>
                  <small>If you are going to complain, why not do something about it?</small>
                </span>
              </button>
              <button aria-pressed="false" className="story-step" type="button">
                <span>03</span>
                <span>
                  <strong>I joined the board.</strong>
                  <small>Team mom, cheer commissioner, football administrator, executive board secretary.</small>
                </span>
              </button>
              <button aria-pressed="false" className="story-step" type="button">
                <span>04</span>
                <span>
                  <strong>More than 20 years later.</strong>
                  <small>Our children have aged out. My husband and I are still volunteering.</small>
                </span>
              </button>
            </div>
            <div className="story-controls">
              <button id="story-play" type="button">
                ▶ Play story
              </button>
              <button id="story-replay" type="button">
                ↻ Replay
              </button>
              <span id="story-status">Chapter 1 of 4</span>
            </div>
          </div>
          <div className="story-visual" data-phase="0" id="story-visual">
            <div className="story-visual-label">
              <span>THE MOMENT THAT MATTERED</span>
              <span id="story-label">01 / THE BEGINNING</span>
            </div>
            <svg aria-hidden="true" className="field-lines" preserveAspectRatio="xMidYMid slice" viewBox="0 0 600 410">
              <rect fill="none" height="350" rx="175" stroke="#d9cfbd" width="530" x="35" y="30" />
              <rect fill="none" height="310" rx="155" stroke="#e9e2d6" width="490" x="55" y="50" />
              <path d="M60 205 H540 M300 50 V360" fill="none" stroke="#e7e0d4" />
              <circle cx="300" cy="205" fill="none" r="77" stroke="#e0d6c5" />
              <path
                d="M92 205 C92 105 185 75 300 75 S508 105 508 205 S415 335 300 335 S92 305 92 205"
                fill="none"
                className="story-track"
                id="story-track"
                pathLength="100"
                stroke="#ac8e56"
                strokeLinecap="round"
                strokeWidth="2.2"
              />
              <circle className="story-dot" cx="92" cy="205" fill="#111" id="story-dot" r="7" stroke="#fff" strokeWidth="3" />
            </svg>
            <div className="story-words" id="story-words">
              <span className="story-overline" id="story-overline">
                ONE FAMILY. ONE COMMUNITY.
              </span>
              <div className="story-main" id="story-main">
                It started
                <br />
                with football.
              </div>
              <p id="story-caption">My oldest son started playing at the club.</p>
            </div>
            <div className="story-visual-bottom">
              <span>SHOWING UP. GETTING INVOLVED.</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="story-meter">
              <i />
            </div>
          </div>
        </div>
        <div className="community-coda">
          <div className="coda-mark">
            <svg aria-hidden="true" viewBox="0 0 64 64">
              <path d="M32 4v56M4 32h56M12 12l40 40M52 12L12 52" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="32" cy="32" fill="none" r="20" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
          <p>{"I've also brought dental hygiene students to the club to educate young athletes about oral health, vaping and tobacco."}</p>
          <p className="coda-strong">
            My children have moved on.
            <br />
            {"My commitment hasn't."}
          </p>
        </div>
      </div>
    </section>
  );
}
