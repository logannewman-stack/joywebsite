import Image from "next/image";
import { LOGO_ROWS, type Logo } from "./logos";

const LOGO_FOLDER = "/media/industry/logos/";

/**
 * One company mark. The PNGs go through the image optimizer at the size of the logo box
 * (144px, 118px on phones); the SVG is served as it is, which is what the image docs ask for.
 * They load eagerly: a logo that is still loading when its ribbon brings it on screen would pop in.
 */
function LogoImage({ logo, decorative = false }: { logo: Logo; decorative?: boolean }) {
  const vector = logo.file.endsWith(".svg");
  return (
    <Image
      alt={decorative ? "" : logo.name}
      src={LOGO_FOLDER + logo.file}
      width={logo.width}
      height={logo.height}
      sizes={vector ? undefined : "(max-width: 600px) 118px, 144px"}
      quality={90}
      unoptimized={vector}
      loading="eager"
    />
  );
}

/**
 * "Companies I have worked with": three ribbons of eleven logos that loop without a seam.
 * A loop needs each ribbon's logos twice, so the second set is rendered here, hidden from
 * assistive technology and with empty alt text: every company is announced once.
 * Each ribbon can take keyboard focus, which stops the motion and shows its logos in colour;
 * the button under the ribbons pauses and resumes them for everyone.
 */
export function Logos() {
  return (
    <section className="ic-logos" id="companies">
      <div className="dj-wrap">
        <div className="ic-logos-head">
          <div>
            <span className="dj-label ic-eyebrow reveal">Industry experience</span>
            <h2 className="reveal">Companies I have worked with.</h2>
          </div>
          <p className="reveal delay1">Past and present collaborations across education, product, and clinical strategy.</p>
        </div>
      </div>
      <div className="v18-logo-marquee" id="v18-company-marquee">
        {LOGO_ROWS.map((row, index) => (
          <div
            aria-label={`Company logos, row ${index + 1} of ${LOGO_ROWS.length}`}
            className={`v18-logo-row v18-row-${index + 1}`}
            key={row[0].file}
            role="group"
            tabIndex={0}
          >
            <div className="v18-logo-track">
              <div className="v18-logo-group" role="list">
                {row.map((logo) => (
                  <div className="v18-logo-item" key={logo.file} role="listitem">
                    <LogoImage logo={logo} />
                  </div>
                ))}
              </div>
              <div className="v18-logo-group" aria-hidden="true">
                {row.map((logo) => (
                  <div className="v18-logo-item" key={logo.file}>
                    <LogoImage logo={logo} decorative />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="dj-wrap v18-logo-controls">
        <button type="button" className="v18-logo-pause" aria-controls="v18-company-marquee">
          <span aria-hidden="true">Ⅱ</span> <span className="v18-pause-label">Pause motion</span>
        </button>
      </div>
    </section>
  );
}
