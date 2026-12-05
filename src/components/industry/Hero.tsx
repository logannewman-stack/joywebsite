import Image from "next/image";
import Link from "next/link";
import { zoomed } from "@/lib/image-sizes";

/**
 * The opening: the page's one H1, the two calls to action, and the photograph, which ends on the
 * content column's right edge and fades softly into the page (Dr. Joy, December 5).
 * The in-page links go through next/link: a plain "#" link adds a history entry the router does
 * not know, and Back to it from another page would leave that page on screen.
 */
export function Hero() {
  return (
    <section className="ic-hero" id="industry">
      <div className="ic-hero-copy">
        <span className="dj-label ic-eyebrow reveal">04 / Industry Collaborations</span>
        <h1 className="reveal delay1">Clinical strategy and education for dental manufacturers and technology companies.</h1>
        <p className="ic-lead reveal delay2">
          I help dental manufacturers and technology companies connect innovation with clinical practice through product strategy,
          commercialization, provider education, and ongoing advisory relationships.
        </p>
        <div className="reveal delay3">
          <div className="v14-hero-actions">
            <Link className="dj-btn dj-btn--dark" href="#industry-contact">
              Discuss a Collaboration <span className="dj-arrow" aria-hidden="true">↗</span>
            </Link>
            <Link className="dj-link" href="#capabilities">
              Explore capabilities <span aria-hidden="true">↓</span>
            </Link>
          </div>
          <div aria-label="Quick links" className="v14-quicklinks">
            <Link href="#companies">Industry experience</Link>
            <Link href="#work-together">Ways to work together</Link>
          </div>
        </div>
      </div>
      <div className="ic-hero-visual">
        <Image
          alt="Dr. Joy leading a business strategy discussion beside a presentation screen"
          className="ic-hero-photo"
          src="/media/industry/hero-dr-joy-strategy-discussion.jpg"
          width={1025}
          height={1535}
          sizes={zoomed(546, "(max-width: 850px) 100vw, (max-width: 1400px) 40vw")}
          quality={90}
          loading="eager"
          fetchPriority="high"
        />
        <div aria-hidden="true" className="ic-hero-veil" />
      </div>
    </section>
  );
}
