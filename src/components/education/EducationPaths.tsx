import Image from "next/image";
import { links } from "@/content/site";

/**
 * The next chapter (#consulting): one origin, two paths. The branch draws itself when it
 * comes into view. P3 education leads back up to the formats (an up arrow); the P3 Growth System leads to
 * Instrumental, Dr. Joy's separate consulting brand.
 */
export function EducationPaths() {
  return (
    <section className="v30-paths" id="consulting" aria-labelledby="v30-path-title">
      <div className="dj-wrap v30-wrap">
        <header className="v30-heading">
          <span className="dj-label">The next chapter</span>
          <h2 id="v30-path-title">
            One origin.
            <br />
            Two distinct paths.
          </h2>
          <p>
            As P3 matured, my work with dental practices introduced a different challenge: helping entire hygiene departments strengthen
            clinical standards, professional performance, and practice sustainability.
          </p>
        </header>
        <div className="v30-branch" aria-label="P3 education and consulting paths">
          <div className="v30-origin">
            {/* Dr. Joy's P3 mark (December 7), served as it is, like the site's other vector marks. */}
            <Image className="v30-origin-mark" src="/media/shared/p3/p3-mark-black.svg" alt="P3" width={200} height={124} unoptimized />
          </div>
          <svg className="v30-branch-svg" viewBox="0 0 800 68" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="v30-track"
              d="M400 0 V16 Q400 28 388 28 H212 Q200 28 200 40 V63 M400 16 Q400 28 412 28 H588 Q600 28 600 40 V63"
            />
            <path
              className="v30-draw"
              pathLength="1"
              d="M400 0 V16 Q400 28 388 28 H212 Q200 28 200 40 V63 M400 16 Q400 28 412 28 H588 Q600 28 600 40 V63"
            />
            <circle cx="200" cy="63" r="3.5" />
            <circle cx="600" cy="63" r="3.5" />
          </svg>
          <div className="v30-lanes">
            <article>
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
                <path d="M2 9l10-5 10 5-10 5L2 9Z" />
                <path d="M6 11v6c3 3 9 3 12 0v-6M22 9v7" />
              </svg>
              <span className="v30-brand">DR. JOY RDH</span>
              <h3>P3 Hands-On Experience</h3>
              <p>Clinician education, clinical skills development and professional growth.</p>
              <a className="dj-link" href="#formats">
                Explore P3 education <span aria-hidden="true">↑</span>
              </a>
            </article>
            <article>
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
                <path d="M4 4v16h16M7 15l4-4 3 2 6-7M16 6h4v4" />
              </svg>
              <span className="v30-brand">INSTRUMENTAL</span>
              <h3>P3 Growth System</h3>
              <p>A separate practice and DSO consulting offering built around Protocols, Performance, and Profitability.</p>
              <a className="dj-link" href={links.instrumental}>
                Explore consulting <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
