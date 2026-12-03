import Image from "next/image";

/** 01 / Meet Dr. Joy: the opening statement beside the staircase portrait and its gold arch. */
export function MeetHero() {
  return (
    <section aria-labelledby="meet-hero-title" className="hero">
      <div className="dj-wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="dj-label">01 / Meet Dr. Joy</span>
            <h1 id="meet-hero-title">
              My career has never{" "}
              <br />
              followed a single lane.
            </h1>
            <p>
              {
                "I've spent my career exploring dentistry from different perspectives: as a clinician, educator, leader, entrepreneur and strategist."
              }
            </p>
            <p>Each experience has shaped how I think, what I teach and the work I do today.</p>
            <a className="dj-btn dj-btn--dark dj-btn--pill" href="#perspectives">
              Discover my story <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-art">
            <Image
              alt="Dr. Joy smiling on the stairs in her original full-color photograph"
              src="/media/meet/hero-dr-joy-stairs.jpg"
              width={1366}
              height={2048}
              quality={90}
              sizes="(max-width: 620px) calc(100vw - 48px), (max-width: 1500px) 45vw, 640px"
              loading="eager"
              fetchPriority="high"
            />
            <svg className="hero-gold-arch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M 17 4 C -15 22, -15 78, 17 96" pathLength="100" />
            </svg>
          </div>
        </div>
        <div className="hero-tail">
          <span>Clinician / Educator / Strategist / Wife / Mom</span>
          <a href="#perspectives">Scroll to explore ↓</a>
        </div>
      </div>
    </section>
  );
}
