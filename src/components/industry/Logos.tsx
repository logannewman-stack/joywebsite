import Image from "next/image";
import { LOGO_ROWS, type Logo } from "./logos";
import { zoomed } from "@/lib/image-sizes";

const LOGO_FOLDER = "/media/industry/logos/";

/**
 * One company mark, drawn into the design's logo box (144 x 45, 118 x 38 on phones). The PNGs go
 * through the image optimizer at that size; the SVG is served as it is, as the image docs advise.
 * They load eagerly: a logo still loading when its ribbon brings it on screen would pop in.
 */
function LogoImage({ logo, decorative = false }: { logo: Logo; decorative?: boolean }) {
  const vector = logo.file.endsWith(".svg");
  return (
    <Image
      alt={decorative ? "" : logo.name}
      src={LOGO_FOLDER + logo.file}
      width={logo.width}
      height={logo.height}
      sizes={vector ? undefined : zoomed(144, "(max-width: 600px) 118px")}
      unoptimized={vector}
      loading="eager"
    />
  );
}

/**
 * "Companies I have worked with": three ribbons of eleven logos that loop without a seam, the
 * middle one in reverse. A loop needs each ribbon's logos twice, so the second set is rendered
 * here, hidden from assistive technology and with empty alt text: each company is announced once.
 * A ribbon takes keyboard focus, which holds the motion and shows its logos in colour; the button
 * under the ribbons pauses and resumes them.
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
