import Image from "next/image";
import { links } from "@/content/site";
import { zoomed } from "@/lib/image-sizes";

/**
 * 05 / From ideas to reality: the five ventures. Instrumental and the P3 Growth
 * System link to the Instrumental site; the design gives no address for the
 * other three, so they stay plain text.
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
              <h3>Dr. Joy RDH</h3>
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
              <h3>Jell-Ed</h3>
            </div>
            <p>Continuing education designed primarily for dental hygiene educators, with learning for clinicians across dentistry.</p>
          </article>
          <article className="venture">
            <span className="venture-role">Founder</span>
            <div className="venture-brand venture-brand-instrumental">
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
                <Image src="/media/meet/p3-logo.png" alt="" className="p3" width={199} height={99} sizes={zoomed(49)} />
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
