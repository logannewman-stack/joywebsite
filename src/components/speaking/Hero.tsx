import Image from "next/image";
import Link from "next/link";
import { zoomed } from "@/lib/image-sizes";

/**
 * The black opening band: the headline, two ways in and a link for meeting
 * planners, with Dr. Joy on stage at the right.
 */
export function Hero() {
  return (
    <section className="hero" id="speaking-top">
      <div className="container hero-grid">
        <div className="hero-text">
          <div className="dj-label dj-label--on-dark">02 / Speaking</div>
          <h1>
            Presentations
            <br />
            grounded in
            <br />
            clinical practice.
          </h1>
          <p>
            I speak at dental conferences, study clubs, and professional organizations on periodontal care, emerging technology, the
            business of hygiene, and professional well-being.
          </p>
          <p>My presentations connect evidence with clinical experience and give attendees something to use the next clinic day.</p>
          <div className="hero-actions">
            {/* Through the router, so Back still works after the visitor moves on to another page. */}
            <Link className="dj-btn dj-btn--dark dj-btn--on-dark" href="#courses">
              View speaking topics <span aria-hidden="true">↗</span>
            </Link>
            <button aria-haspopup="dialog" className="dj-btn dj-btn--light dj-btn--on-dark" data-open-inquiry="Speaking inquiry" type="button">
              Submit a speaking inquiry <span aria-hidden="true">↗</span>
            </button>
          </div>
          {/* Meeting planners' early path: straight down to the resources, which stay in their own section below. */}
          <Link className="dj-link hero-planner-link" href="#planner">
            Meeting Planner Resources <span aria-hidden="true">↓</span>
          </Link>
        </div>
        {/* First screen: loaded eagerly. The photo is sized by its height (815 / 720 / 580 / 570px). */}
        <Image
          alt="Dr. Joy speaking on a dark stage in a black suit and glasses"
          className="hero-photo"
          src="/media/speaking/hero-dr-joy-on-stage.png"
          width={793}
          height={1200}
          quality={90}
          sizes={zoomed(539, "(max-width: 720px) 384px, (max-width: 980px) 476px")}
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-micro">Clinical education · Conference speaking · Interactive learning</div>
      </div>
    </section>
  );
}
