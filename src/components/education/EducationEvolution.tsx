import Image from "next/image";
import type { CSSProperties } from "react";
import { zoomed } from "@/lib/image-sizes";

type Photo = { src: string; alt: string; width: number; height: number };

type Stop = {
  year: string;
  type: string;
  title: string;
  text: string;
  /**
   * A photograph from this year, for the design proposal "timeline" (src/content/proposals.ts):
   * choosing the year shows it beside the milestone. Only a photograph the site already ties to
   * the year (its caption, alt text or file name); null until there is one.
   */
  photo: Photo | null;
};

/** The four stops, as approved. */
const STOPS: Stop[] = [
  {
    year: "2022",
    type: "The beginning",
    title: "One space. More possibilities.",
    text: "The first P3 brought hands-on learning and broader clinical education together for hygienists.",
    // Captioned "2022 / Where it started. The first P3." above; alt "...the first P3 workshop in 2022".
    photo: { src: "/media/education/evolution-first-p3-2022.webp", alt: "The group at the first P3 workshop in 2022", width: 1200, height: 460 },
  },
  {
    year: "As it grew",
    type: "The experience expands",
    title: "More than instrumentation.",
    text: "Different technologies, new formats, and a broader view of the operatory became part of the P3 experience.",
    // The card captioned "As it grew" above.
    photo: { src: "/media/education/p3-intraoral-scanning.webp", alt: "Participants practicing intraoral scanning", width: 440, height: 440 },
  },
  {
    year: "2026",
    type: "A new learning format",
    title: "Practice, coaching, assessment.",
    text: "The P3 Certificate Course introduced an assessment-based experience in selected clinical skills.",
    // The card captioned "2026" above; alt "...an October 2026 P3 workshop".
    photo: { src: "/media/education/evolution-coaching-2026.jpg", alt: "Individual coaching during an October 2026 P3 workshop", width: 850, height: 638 },
  },
  {
    year: "And next",
    type: "Continued evolution",
    title: "Never the same room twice.",
    text: "The education continues to change with clinical advances, participant needs, and the profession itself.",
    photo: null,
  },
];

/**
 * How P3 has grown: the first group photograph with two pinned cards, then the horizontal
 * timeline whose line draws and whose stops rise in turn when it comes into view. The line
 * runs the full width of the screen; the four stops sit in the centred container.
 */
export function EducationEvolution() {
  return (
    <section className="evolution v23-evolution" id="evolution">
      <div className="dj-wrap">
        <div className="sectiontop reveal">
          <span className="dj-label">The story continues</span>
          <span className="num">04 / EVOLUTION</span>
        </div>
        <div className="evolution-head">
          <h2 className="reveal">P3 was never meant to stand still.</h2>
          <p className="reveal">
            The first P3 took place in 2022. Since then, the experience, the curriculum, and even what P3 represents have evolved.
          </p>
        </div>
        <div className="t36">
          <div className="t36-stage reveal">
            <figure className="t36-big">
              <div className="p11-fx">
                <Image
                  alt="The group at the first P3 workshop in 2022"
                  src="/media/education/evolution-first-p3-2022.webp"
                  width={1200}
                  height={460}
                  quality={90}
                  sizes={zoomed(1040, "(max-width: 1100px) 100vw")}
                />
              </div>
            </figure>
            <figure className="t36-card t36-a">
              <Image
                src="/media/education/p3-intraoral-scanning.webp"
                alt="Participants practicing intraoral scanning"
                width={440}
                height={440}
                quality={90}
                sizes={zoomed(200, "(max-width: 900px) 46vw")}
              />
              <figcaption>As it grew</figcaption>
            </figure>
            <figure className="t36-card t36-b">
              <Image
                src="/media/education/evolution-coaching-2026.jpg"
                alt="Individual coaching during an October 2026 P3 workshop"
                width={850}
                height={638}
                quality={90}
                sizes={zoomed(200, "(max-width: 900px) 46vw")}
              />
              <figcaption>2026</figcaption>
            </figure>
            <div className="t36-cap">
              <span className="p11-yr">2022</span>
              <span className="p11-ln" />
              <span className="p11-cap">Where it started. The first P3.</span>
            </div>
          </div>
        </div>
      </div>
      <div className="t36-rail" aria-label="P3 evolution timeline">
        <span className="t36-line" aria-hidden="true">
          <i />
        </span>
        <div className="dj-wrap">
          <div className="t36-stops">
            {STOPS.map((stop, i) => (
              <div className="t36-stop" key={stop.year} style={{ "--d": `${i * 220}ms` } as CSSProperties}>
                <span className="t36-dot" aria-hidden="true" />
                <article className="v23-milestone">
                  <div className="v23-year">{stop.year}</div>
                  {stop.photo && (
                    // Proposal "timeline": the year as a button that shows its photograph (hidden until the proposal is on).
                    <button className="v23-year pz-tl-year" type="button" aria-expanded="false" aria-controls={`evolution-photo-${i}`}>
                      {stop.year}
                    </button>
                  )}
                  <div className="v23-type">{stop.type}</div>
                  <h3>{stop.title}</h3>
                  <p>{stop.text}</p>
                  {stop.photo && (
                    <figure className="pz-tl-photo" id={`evolution-photo-${i}`}>
                      <Image
                        src={stop.photo.src}
                        alt={stop.photo.alt}
                        width={stop.photo.width}
                        height={stop.photo.height}
                        quality={90}
                        sizes={zoomed(248)}
                        loading="lazy"
                      />
                    </figure>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
