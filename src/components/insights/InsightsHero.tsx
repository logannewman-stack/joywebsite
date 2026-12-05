import Image from "next/image";
import { proposals } from "@/content/proposals";
import { zoomed } from "@/lib/image-sizes";

const alt = "Dr. Joy Void-Holmes, DHSc, RDH, seated in a professional setting";

const portrait = {
  width: 950,
  height: 1424,
  quality: 90,
  sizes: zoomed(360, "(max-width: 860px) calc(100vw - 48px)"),
};

/**
 * The same frame in colour, from Dr. Joy's own original (Headshots, JVH-130), for the design
 * proposal "colour" (src/content/proposals.ts): every page opens in colour.
 */
const colourSrc = "/media/insights/hero-dr-joy-seated-colour.jpg";

/** The black opening band: the page's one H1 and the feathered portrait. */
export function InsightsHero() {
  return (
    <section aria-labelledby="insights-title" className="is-hero">
      {/* A photograph beside its text: the narrower split column, so the pair reads as one composition. */}
      <div className="dj-wrap dj-wrap--split is-hero-grid">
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
          {proposals.colour.enabled ? (
            <Image {...portrait} alt={alt} className="pz-colour" src={colourSrc} loading="eager" fetchPriority="high" />
          ) : (
            <>
              <Image {...portrait} alt={alt} src="/media/insights/hero-dr-joy-seated.jpg" loading="eager" fetchPriority="high" />
              {/* Shown (and only then loaded) while the colour proposal is previewed. */}
              <Image {...portrait} alt={alt} className="pz-colour" src={colourSrc} loading="lazy" />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
