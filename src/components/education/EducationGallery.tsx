import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * The mosaic: ten columns of five photographs, each column set a little lower or higher
 * (its offset) and drifting slowly up or down. The photographs are square: 440 px unless
 * `size` says otherwise.
 */
const COLUMNS: { drift: string; offset: string; tiles: { alt: string; src: string; size?: number }[] }[] = [
  {
    drift: "up",
    offset: "0px",
    tiles: [
      { alt: "Dr. Joy laughing with a participant", src: "/media/education/gallery-01-dr-joy-laughing-participant.webp" },
      { alt: "A packed P3 workshop room", src: "/media/education/gallery-02-packed-workshop-room.webp" },
      { alt: "A workshop session facing the screens", src: "/media/education/gallery-03-workshop-session-facing-screens.webp" },
      { alt: "Dr. Joy working with participants at their table", src: "/media/education/gallery-04-dr-joy-working-participants-table.webp" },
      { alt: "Hands practicing with an instrument", src: "/media/education/gallery-05-hands-practicing-instrument.webp", size: 420 },
    ],
  },
  {
    drift: "down",
    offset: "64px",
    tiles: [
      { alt: "Hands practicing with a dental instrument", src: "/media/education/gallery-06-hands-practicing-dental-instrument.webp" },
      { alt: "Dr. Joy with two team members at a P3 welcome table", src: "/media/education/gallery-07-dr-joy-two-team-members.webp" },
      { alt: "A P3 group photograph", src: "/media/education/gallery-08-group-photograph.webp" },
      { alt: "Participants gathered around a live demonstration", src: "/media/education/gallery-09-participants-gathered-around-live-demonstration.webp" },
      { alt: "A workshop room facing the screen", src: "/media/education/gallery-10-workshop-room-facing-screen.webp" },
    ],
  },
  {
    drift: "up",
    offset: "18px",
    tiles: [
      { alt: "Dr. Joy smiling as she walks the room", src: "/media/education/gallery-11-dr-joy-smiling-walks-room.webp" },
      { alt: "Participants laughing during a session", src: "/media/education/gallery-12-participants-laughing-session.webp" },
      { alt: "Participants practicing a technique together", src: "/media/education/gallery-13-participants-practicing-technique-together.webp" },
      { alt: "A participant smiling while holding an instrument", src: "/media/education/gallery-14-participant-smiling-while-holding-instrument.webp", size: 420 },
      { alt: "Dr. Joy coaching a small group", src: "/media/education/gallery-15-dr-joy-coaching-small-group.webp" },
    ],
  },
  {
    drift: "down",
    offset: "88px",
    tiles: [
      { alt: "Dr. Joy demonstrating a technique at the front of a P3 workshop", src: "/media/education/gallery-16-dr-joy-demonstrating-technique-front.webp", size: 420 },
      { alt: "One-on-one coaching during hands-on practice", src: "/media/education/gallery-17-one-on-one-coaching-hands-on-practice.webp" },
      { alt: "Participants practicing laser technique", src: "/media/education/gallery-18-participants-practicing-laser-technique.webp" },
      { alt: "A participant practicing on a typodont", src: "/media/education/gallery-19-participant-practicing-typodont.webp" },
      { alt: "Participants practicing instrument sharpening", src: "/media/education/gallery-20-participants-practicing-instrument-sharpening.webp" },
    ],
  },
  {
    drift: "up",
    offset: "36px",
    tiles: [
      { alt: "A group of participants smiling together", src: "/media/education/gallery-21-group-participants-smiling-together.webp" },
      { alt: "Dr. Joy coaching a table of participants", src: "/media/education/gallery-22-dr-joy-coaching-table-participants.webp" },
      { alt: "A participant practicing at a workshop table", src: "/media/education/gallery-23-participant-practicing-workshop-table.webp" },
      { alt: "Gloved hands practicing on a typodont", src: "/media/education/gallery-24-gloved-hands-practicing-typodont.webp" },
      { alt: "A workshop session in progress", src: "/media/education/gallery-25-workshop-session-progress.webp" },
    ],
  },
  {
    drift: "down",
    offset: "4px",
    tiles: [
      { alt: "Dr. Joy teaching at the screen", src: "/media/education/gallery-26-dr-joy-teaching-screen.webp" },
      { alt: "Participants examining an instrument", src: "/media/education/gallery-27-participants-examining-instrument.webp", size: 420 },
      { alt: "Typodonts lined up before a workshop", src: "/media/education/gallery-28-typodonts-lined-up-before-workshop.webp" },
      { alt: "Participants practicing intraoral scanning", src: "/media/education/p3-intraoral-scanning.webp" },
      { alt: "A participant practicing on a typodont", src: "/media/education/gallery-29-participant-practicing-typodont.webp" },
    ],
  },
  {
    drift: "up",
    offset: "72px",
    tiles: [
      { alt: "A full room watching Dr. Joy teach", src: "/media/education/gallery-30-full-room-watching-dr-joy.webp" },
      { alt: "A typodont on a workshop table", src: "/media/education/gallery-31-typodont-workshop-table.webp" },
      { alt: "Dr. Joy demonstrating positioning from a chair", src: "/media/education/gallery-32-dr-joy-demonstrating-positioning-chair.webp" },
      { alt: "Dr. Joy working with a participant", src: "/media/education/gallery-33-dr-joy-working-participant.webp" },
      { alt: "A full workshop room at work", src: "/media/education/gallery-34-full-workshop-room-work.webp" },
    ],
  },
  {
    drift: "down",
    offset: "26px",
    tiles: [
      { alt: "Dr. Joy pointing to a technique on screen", src: "/media/education/gallery-35-dr-joy-pointing-technique-screen.webp" },
      { alt: "Dr. Joy guiding a participant", src: "/media/education/gallery-36-dr-joy-guiding-participant.webp" },
      { alt: "A P3 group photograph by the windows", src: "/media/education/gallery-37-group-photograph-windows.webp" },
      { alt: "Participants practicing a technique", src: "/media/education/gallery-38-participants-practicing-technique.webp", size: 420 },
      { alt: "Dr. Joy opening a workshop morning", src: "/media/education/gallery-39-dr-joy-opening-workshop-morning.webp" },
    ],
  },
  {
    drift: "up",
    offset: "92px",
    tiles: [
      { alt: "Participants gathered around a hands-on demonstration", src: "/media/education/gallery-40-participants-gathered-around-hands-on-demonstration.webp" },
      { alt: "Participants practicing instrumentation", src: "/media/education/gallery-41-participants-practicing-instrumentation.webp" },
      { alt: "Participants practicing side by side", src: "/media/education/gallery-42-participants-practicing-side-by-side.webp" },
      { alt: "Participants trying a product during a session", src: "/media/education/gallery-43-participants-trying-product-session.webp" },
      { alt: "Participants practicing in a dental operatory", src: "/media/education/gallery-44-participants-practicing-dental-operatory.webp" },
    ],
  },
  {
    drift: "down",
    offset: "44px",
    tiles: [
      { alt: "A participant working on a typodont", src: "/media/education/gallery-45-participant-working-typodont.webp" },
      { alt: "A participant following along at the screen", src: "/media/education/gallery-46-participant-following-along-screen.webp" },
      { alt: "Dr. Joy teaching on a convention floor", src: "/media/education/gallery-47-dr-joy-teaching-convention-floor.webp" },
      { alt: "Participants practicing at their tables", src: "/media/education/gallery-48-participants-practicing-tables.webp" },
      { alt: "Dr. Joy demonstrating on a typodont", src: "/media/education/gallery-49-dr-joy-demonstrating-typodont.webp" },
    ],
  },
];

/**
 * Real people, real participation: the black-and-white mosaic of P3 events. A photograph turns
 * to colour under the pointer, on a tap and with the keyboard (focus, or Enter / Space). The columns drift on wide screens; "Pause photos" (an addition
 * to the design, which had no control) stops them, as do hover, focus and reduced motion.
 * The heading sits in the centred container; the mosaic runs the full width of the screen.
 */
export function EducationGallery() {
  return (
    <section className="gallery g6">
      <div className="dj-wrap">
        <div className="gallery-header">
          <div>
            <span className="dj-label">The experience in pictures</span>
            <h2>
              Real people.
              <br />
              Real participation.
            </h2>
          </div>
          <p>Moments from P3 events since 2022. Hover over or tap a photograph to see it in color.</p>
        </div>
      </div>
      {/* The mosaic runs the full width of the screen, fading out at both sides. */}
      <div className="mz-band">
        <div className="mz" role="group" aria-label="Photographs from P3 events">
          {COLUMNS.map((column, c) => (
            <div className={`mz-col ${column.drift}`} key={column.tiles[0].src} style={{ "--mz-offset": column.offset } as CSSProperties}>
              {column.tiles.map((tile, t) => (
                // A button, so a tap or a key shows the photograph in colour as hovering does (Dr. Joy,
                // December 7). The mosaic is one stop for Tab; the arrow keys move between photographs.
                <button className="mz-tile" type="button" aria-pressed="false" tabIndex={c === 0 && t === 0 ? 0 : -1} key={tile.src}>
                  <Image alt={tile.alt} src={tile.src} width={tile.size ?? 440} height={tile.size ?? 440} quality={90} sizes="(max-width: 900px) 50vw, 10vw" />
                </button>
              ))}
            </div>
          ))}
        </div>
        <button className="mz-pause" type="button" aria-pressed="false">
          Pause photos <span aria-hidden="true">❚❚</span>
        </button>
      </div>
    </section>
  );
}
