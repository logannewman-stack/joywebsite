import Image from "next/image";
import Link from "next/link";
import { drJoy } from "./content";

/** Founder: Dr. Joy Void-Holmes, with links back to the Dr. Joy RDH site. */
export function Founder() {
  return (
    <section className="founder section" id="about">
      <div className="shell founder-panel">
        <div className="founder-photo">
          <Image
            src="/media/instrumental/founder-dr-joy-void-holmes.png"
            alt="Dr. Joy Void-Holmes in a black professional suit"
            width={474}
            height={720}
            quality={90}
            sizes="(max-width: 580px) 191px, (max-width: 850px) 201px, 254px"
          />
        </div>
        <div className="founder-copy">
          <div className="tag">Founder / clinical credibility</div>
          <h2>Founded by Dr. Joy Void-Holmes, DHSc, RDH.</h2>
          <p>
            Dr. Joy brings more than two decades of chairside experience, years of clinical education, and strategic advisory work to
            Instrumental. She understands what strong standards look like on paper and what it takes for clinicians to carry them into a
            real appointment.
          </p>
          <p>Instrumental is where that clinical depth meets the business realities facing practice owners and DSO leaders.</p>
          <div className="founder-links">
            <Link className="plain-link" href={drJoy.meet}>
              Meet Dr. Joy <span aria-hidden="true">↗</span>
            </Link>
            <Link className="plain-link" href={drJoy.industry}>
              Industry partners: Dr. Joy, RDH <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
