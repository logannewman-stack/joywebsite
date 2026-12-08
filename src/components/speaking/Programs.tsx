import Image from "next/image";
import Link from "next/link";

/**
 * "Programs, Keynotes, and P3": three columns under gold rules. The course and
 * keynote outlines are the PDFs in /public/pdfs; the P3 column opens the
 * availability form or leads to Hands-On Education.
 */
export function Programs() {
  return (
    <section className="programs" id="programs">
      <div className="container">
        <div className="programs-head motion-reveal">
          <div>
            <div className="dj-label">Practice / People / Impact</div>
            <h2 className="section-title">Programs, Keynotes, and P3</h2>
          </div>
          <p>Programs connecting clinical care with practice operations, professional development, and the business of hygiene.</p>
        </div>
        <div className="program-grid">
          <div className="program-col motion-reveal">
            <div className="program-column-heading">
              <span className="program-number">01</span>
              <h3>For Dental Teams &amp; Organizations</h3>
            </div>
            <div className="program-entry">
              <h4>The Business of Hygiene</h4>
              <p>Turning Prevention Into Production, Profit, and Practice Value</p>
              <a className="dj-link" href="/pdfs/the-business-of-hygiene.pdf" rel="noopener noreferrer" target="_blank">
                Course details <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="program-entry">
              <h4>Caregiver. Strategist. Owner.</h4>
              <p>Know Your Numbers. Increase Your Worth. Prove Your Worth.</p>
              <a className="dj-link" href="/pdfs/caregiver-strategist-owner.pdf" rel="noopener noreferrer" target="_blank">
                Course details <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="program-col motion-reveal">
            <div className="program-column-heading">
              <span className="program-number">02</span>
              <h3>Keynote Presentations</h3>
            </div>
            <div className="program-entry">
              <h4>The Power of the Hygiene Hour</h4>
              <p>Reimagining the Appointment, Empowering the Clinician</p>
              <a className="dj-link" href="/pdfs/the-power-of-the-hygiene-hour.pdf" rel="noopener noreferrer" target="_blank">
                Keynote details <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="program-entry">
              <h4>Boundaries, Burnout, and Breakthrough</h4>
              <p>Becoming the Chief Boundary Officer of Your Life</p>
              <a className="dj-link" href="/pdfs/boundaries-burnout-and-breakthrough.pdf" rel="noopener noreferrer" target="_blank">
                Keynote details <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="program-col motion-reveal">
            <div className="program-column-heading">
              <span className="program-number">03</span>
              <span className="p3-inline">
                {/* Dr. Joy's new P3 mark, whole (the old artwork was cut off). */}
                <Image alt="P3" src="/media/shared/p3/p3-mark-black.svg" width={200} height={124} unoptimized />
              </span>
              <h3>{"Dr. Joy's P3"}</h3>
            </div>
            <div className="program-entry">
              <h4>Bring P3 to Your Conference</h4>
              <p>P3 Interactive and P3 Mini are available for conference and organization programs.</p>
              <button aria-haspopup="dialog" className="dj-link" data-open-inquiry="P3 conference workshop" type="button">
                Inquire about P3 <span aria-hidden="true">↗</span>
              </button>
            </div>
            <div className="program-entry">
              <h4>Attend P3</h4>
              <p>I host my own P3 events throughout the year. See upcoming programs and register.</p>
              <Link className="dj-link" href="/hands-on-education">
                Upcoming P3 events <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
