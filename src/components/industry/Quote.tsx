import Image from "next/image";
import { zoomed } from "@/lib/image-sizes";

/** The pull quote beside the typodont photograph, a photo-and-text pair on the shared split width. */
export function Quote() {
  return (
    <section className="ic-marble v11-quote">
      <div className="dj-wrap dj-wrap--split v11-quote-grid">
        <figure className="v11-quote-photo dj-feather img-reveal">
          <Image
            alt="Dr. Joy guiding a clinician through instrument technique on a typodont"
            src="/media/industry/dr-joy-guiding-clinician-typodont.jpg"
            width={1270}
            height={1160}
            sizes={zoomed(520, "(max-width: 820px) 100vw, (max-width: 1300px) 41vw")}
            quality={90}
          />
        </figure>
        <div className="v11-quote-copy">
          <span className="dj-label ic-eyebrow reveal">From insight to application</span>
          <blockquote className="reveal delay1">
            The strongest product strategy starts by understanding the people who will use it.
          </blockquote>
          <span className="v11-rule v11-draw" />
        </div>
      </div>
    </section>
  );
}
