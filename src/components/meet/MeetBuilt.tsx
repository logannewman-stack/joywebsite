import Image from "next/image";
import Link from "next/link";
import { links } from "@/content/site";
import { zoomed } from "@/lib/image-sizes";

/**
 * 05 / From ideas to reality: the five ventures. The names are the links (Dr. Joy,
 * December 6): Dr. Joy RDH leads to Home's Explore My Work, Jell-Ed to its own site
 * in a new tab, Instrumental and the P3 Growth System to the Instrumental site
 * (`links.instrumental`). The Student Planner stays plain text. Instrumental's logo
 * is still to come, so its logo space is left open and its name lines up with the others.
 */
export function MeetBuilt() {
  return (
    <section className="section built" id="built">
      <div className="dj-wrap">
        <div className="section-lead">
          <div>
            <span className="dj-label">05 / From ideas to reality</span>
            <h2>{"What I've built."}</h2>
          </div>
          <p>
            Five ventures and resources reflecting different parts of my work in education, professional development, and dental hygiene
            practice.
          </p>
        </div>
        <div className="ventures">
          <article className="venture">
            <span className="venture-role">Founder</span>
            <div className="venture-brand">
              <span className="venture-logo">
                <Image src="/media/meet/dr-joy-rdh-logo.png" alt="" className="venture-logo-art" width={1400} height={453} sizes={zoomed(104)} />
              </span>
              <span className="venture-connector" aria-hidden="true" />
              <h3>
                <Link href="/#work">Dr. Joy RDH</Link>
              </h3>
            </div>
            <p>Speaking, hands-on education, and industry collaborations.</p>
          </article>
          <article className="venture">
            <span className="venture-role">Co-founder</span>
            <div className="venture-brand">
              <span className="venture-logo">
                <Image src="/media/meet/jell-ed-logo.png" alt="" className="venture-logo-art" width={600} height={360} sizes={zoomed(104)} />
              </span>
              <span className="venture-connector" aria-hidden="true" />
              <h3>
                <a href="https://www.jell-ed.com/" target="_blank" rel="noopener noreferrer">
                  Jell-Ed<span className="dj-visually-hidden"> (opens in a new tab)</span>
                </a>
              </h3>
            </div>
            <p>Continuing education designed primarily for dental hygiene educators, with learning for clinicians across dentistry.</p>
          </article>
          <article className="venture">
            <span className="venture-role">Founder</span>
            <div className="venture-brand">
              {/* Instrumental's logo is coming later: its space is kept open. */}
              <span className="venture-logo" />
              <span className="venture-connector" aria-hidden="true" />
              <h3>
                <a href={links.instrumental}>Instrumental</a>
              </h3>
            </div>
            <p>Helping practices strengthen clinical performance and sustainable practice value.</p>
          </article>
          <article className="venture">
            <span className="venture-role">Creator</span>
            <div className="venture-brand">
              <span className="venture-logo">
                <Image src="/media/shared/p3/p3-mark-black.svg" alt="" className="p3" width={200} height={124} unoptimized />
              </span>
              <span className="venture-connector" aria-hidden="true" />
              <h3>
                <a href={links.instrumental}>P3 Growth System</a>
              </h3>
            </div>
            <p>A clinical and financial growth system for the dental hygiene department, offered through Instrumental.</p>
          </article>
          <article className="venture">
            <span className="venture-role">Creator</span>
            <div className="venture-brand">
              <span className="venture-logo">
                <Image src="/media/meet/student-planner-logo.png" alt="" className="venture-logo-art" width={629} height={360} sizes={zoomed(104)} />
              </span>
              <span className="venture-connector" aria-hidden="true" />
              <h3>Dental Hygiene Student Planner</h3>
            </div>
            <p>A planning resource for students preparing for a career in dental hygiene.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
