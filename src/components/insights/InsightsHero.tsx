import Image from "next/image";

/**
 * The opening, as in Dr. Joy's "Insights Hero New Photo" preview (December 7):
 * her colour photograph on the left (JVH-114, no black and white filter), and
 * a true-black panel on the right with the label, the page's one H1, the
 * paragraph and the two buttons. The photograph is shifted so there is clear
 * space between her face and the heading; on a phone it sits under the text,
 * cropped so her face stays whole.
 */
export function InsightsHero() {
  return (
    <section aria-labelledby="insights-title" className="is-hero">
      <div className="is-hero-grid">
        <div className="ins-hero-photo">
          <Image
            alt="Dr. Joy Void-Holmes smiling in a red dress against a wood-panelled wall"
            src="/media/insights/hero-dr-joy-red-dress.jpg"
            width={2400}
            height={1602}
            quality={90}
            sizes="(max-width: 860px) 100vw, 50vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="is-hero-panel">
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
        </div>
      </div>
    </section>
  );
}
