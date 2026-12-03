import Image from "next/image";
import Link from "next/link";

/** The black hero: the opening line, two ways in, and the portrait bleeding in from the right. */
export function Hero() {
  return (
    <section className="hero">
      <div className="dj-wrap hero-grid">
        <div className="hero-copy">
          <span className="dj-label dj-label--on-dark">DR. JOY VOID-HOLMES, DHSc, RDH</span>
          <h1>
            The work has always been <em>bigger than the chair.</em>
          </h1>
          <p>Clinical excellence matters. So does what it makes possible for patients, professionals, and practices.</p>
          <div className="actions">
            <a className="dj-btn dj-btn--dark dj-btn--on-dark" href="#work">
              Explore My Work <span aria-hidden="true">↗</span>
            </a>
            <Link className="dj-btn dj-btn--light dj-btn--on-dark" href="/meet-dr-joy">
              Meet Dr. Joy <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          {/* First screen: loaded eagerly. The photo is drawn 14% over its box, hence the sizes. */}
          <Image
            alt="Portrait of Dr. Joy"
            src="/media/home/hero-dr-joy.jpg"
            width={1367}
            height={2048}
            quality={90}
            sizes="(max-width: 720px) 114vw, (max-width: 1500px) 64vw, 960px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
