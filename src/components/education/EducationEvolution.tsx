import Image from "next/image";
import type { CSSProperties } from "react";
import { zoomed } from "@/lib/image-sizes";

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
            <div className="t36-stop" style={{ "--d": "0ms" } as CSSProperties}>
              <span className="t36-dot" aria-hidden="true" />
              <article className="v23-milestone">
                <div className="v23-year">2022</div>
                <div className="v23-type">The beginning</div>
                <h3>One space. More possibilities.</h3>
                <p>The first P3 brought hands-on learning and broader clinical education together for hygienists.</p>
              </article>
            </div>
            <div className="t36-stop" style={{ "--d": "220ms" } as CSSProperties}>
              <span className="t36-dot" aria-hidden="true" />
              <article className="v23-milestone">
                <div className="v23-year">As it grew</div>
                <div className="v23-type">The experience expands</div>
                <h3>More than instrumentation.</h3>
                <p>Different technologies, new formats, and a broader view of the operatory became part of the P3 experience.</p>
              </article>
            </div>
            <div className="t36-stop" style={{ "--d": "440ms" } as CSSProperties}>
              <span className="t36-dot" aria-hidden="true" />
              <article className="v23-milestone">
                <div className="v23-year">2026</div>
                <div className="v23-type">A new learning format</div>
                <h3>Practice, coaching, assessment.</h3>
                <p>The P3 Certificate Course introduced an assessment-based experience in selected clinical skills.</p>
              </article>
            </div>
            <div className="t36-stop" style={{ "--d": "660ms" } as CSSProperties}>
              <span className="t36-dot" aria-hidden="true" />
              <article className="v23-milestone">
                <div className="v23-year">And next</div>
                <div className="v23-type">Continued evolution</div>
                <h3>Never the same room twice.</h3>
                <p>The education continues to change with clinical advances, participant needs, and the profession itself.</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
