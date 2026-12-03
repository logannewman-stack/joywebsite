import Image from "next/image";

/** The black opening band: the page's one H1 and the feathered portrait. */
export function InsightsHero() {
  return (
    <section aria-labelledby="insights-title" className="is-hero">
      <div className="dj-wrap is-hero-grid">
        <div className="is-hero-copy reveal">
          <span className="dj-label dj-label--on-dark">05 / Insights</span>
          <h1 id="insights-title">Contributing to the conversation. Advancing the profession.</h1>
          <p>
            Original perspectives, published work, and professional conversations exploring clinical care, education, and the future of
            dental hygiene.
          </p>
          <div className="ins-hero-links">
            <a className="dj-btn dj-btn--dark dj-btn--on-dark" href="#journal">READ THE BLOG</a>
            <a className="dj-btn dj-btn--light dj-btn--on-dark" href="#published">SEE PUBLISHED WORK</a>
          </div>
        </div>
        <div className="ins-hero-photo reveal">
          <Image
            alt="Dr. Joy Void-Holmes, DHSc, RDH, seated in a professional setting"
            src="/media/insights/hero-dr-joy-seated.jpg"
            width={950}
            height={1424}
            quality={90}
            sizes="(max-width: 860px) calc(100vw - 48px), 28vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
