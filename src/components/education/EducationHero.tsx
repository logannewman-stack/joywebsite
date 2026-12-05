import Image from "next/image";
import type { CSSProperties } from "react";
import { zoomed } from "@/lib/image-sizes";

/** The ribbon's photographs, in order, with the focal point each frame keeps in view. */
const FRAMES = [
  { focus: "42% 55%", src: "/media/education/ribbon-01-clinical-technique-demonstration.webp", alt: "Clinical technique demonstration", width: 720, height: 540 },
  { focus: "50% 49%", src: "/media/education/ribbon-02-participants-exploring-technology-hands-on-session.webp", alt: "Participants exploring technology at a hands-on session", width: 480, height: 720 },
  { focus: "50% 35%", src: "/media/education/ribbon-03-dental-instrument-positioned-against-typodont.webp", alt: "Dental instrument positioned against a typodont", width: 540, height: 720 },
  { focus: "44% 49%", src: "/media/education/ribbon-04-individual-coaching-workshop.webp", alt: "Individual coaching during a workshop", width: 720, height: 540 },
  { focus: "50% 41%", src: "/media/education/ribbon-05-participants-celebrating-together.webp", alt: "Participants celebrating together", width: 720, height: 540 },
  { focus: "50% 48%", src: "/media/education/ribbon-06-hands-on-guidance-using-dental-model.webp", alt: "Hands-on guidance using a dental model", width: 540, height: 720 },
  { focus: "50% 68%", src: "/media/education/ribbon-07-participants-learning-together-classroom.webp", alt: "Participants learning together in a classroom", width: 720, height: 540 },
  { focus: "55% 47%", src: "/media/education/ribbon-08-participants-observing-demonstration.webp", alt: "Participants observing a demonstration", width: 540, height: 720 },
  { focus: "50% 42%", src: "/media/education/ribbon-09-participant-examining-clinical-instruments.webp", alt: "Participant examining clinical instruments", width: 540, height: 720 },
  { focus: "52% 32%", src: "/media/education/ribbon-10-instructor-teaching-clinical-instrumentation.webp", alt: "Instructor teaching clinical instrumentation", width: 540, height: 720 },
];

/**
 * One copy of the ribbon. The second copy (aria-hidden, empty alt) follows the first so the
 * loop is seamless; the design cloned it in script, here it is rendered once on the server.
 */
function RibbonSet({ copy }: { copy?: boolean }) {
  return (
    <div className="v17-set" aria-hidden={copy || undefined}>
      {FRAMES.map((frame, i) => (
        <div className="v17-frame" key={frame.src} style={{ "--i": String(i), "--focus": frame.focus } as CSSProperties}>
          <Image
            src={frame.src}
            alt={copy ? "" : frame.alt}
            draggable={false}
            width={frame.width}
            height={frame.height}
            quality={90}
            sizes={zoomed(285, "(max-width: 820px) 220px")}
            loading="eager"
          />
        </div>
      ))}
    </div>
  );
}

/**
 * The opening: the page's one H1 beside Dr. Joy's portrait in the centred content area, and
 * under both, across the full width of the screen, the ribbon of workshop photographs that
 * drifts and sways (with its own pause control).
 */
export function EducationHero() {
  return (
    <section aria-labelledby="education-hero-title" className="hero">
      <div className="dj-wrap hero-main">
        <div className="hero-copy">
          <span className="dj-label">The P3 Hands-On Experience · Est. 2022</span>
          <h1 id="education-hero-title">
            <span className="v16-lead">The difference is</span>
            <span className="v16-emphasis">
              in the <span>doing.</span>
            </span>
          </h1>
          <p className="hero-summary">
            Explore new technology, refine your clinical skills, and discover what’s possible when learning moves beyond the lecture.
          </p>
          <div className="hero-actions">
            <a className="dj-btn dj-btn--dark" href="#in-the-room">
              Explore the experience <span aria-hidden="true">↗</span>
            </a>
            <a className="dj-btn dj-btn--light" href="#why">
              Why I created P3 <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            alt="Dr. Joy in a white jacket holding dental instruments and a typodont"
            src="/media/education/hero-dr-joy.webp"
            width={1800}
            height={1201}
            quality={90}
            sizes={zoomed(725, "(max-width: 820px) 102vw, (max-width: 1400px) 53vw")}
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="v17-ribbon" role="region" aria-label="P3 learning in action">
        <div className="v17-window">
          <div className="v17-track">
            <RibbonSet />
            <RibbonSet copy />
          </div>
        </div>
        <button className="v17-pause" type="button" aria-pressed="false">
          Pause photos <span aria-hidden="true">❚❚</span>
        </button>
      </div>
    </section>
  );
}
