import Image from "next/image";
import { zoomed } from "@/lib/image-sizes";

/** 03 / A wider perspective: the large quotation on marble, beside the seated portrait in its gold frame. */
export function MeetBeyond() {
  return (
    <section className="section beyond" id="beyond">
      <div className="dj-wrap dj-wrap--split beyond-grid">
        <div className="beyond-copy">
          <span className="dj-label">03 / A wider perspective</span>
          <h2>Beyond the operatory.</h2>
          <span aria-hidden="true" className="quote-mark">
            “
          </span>
          <blockquote className="quote-lines">
            {
              "I've always been drawn to the bigger picture: helping clinicians grow, strengthening their practices, and creating a career in dental hygiene they can sustain and be proud of."
            }
          </blockquote>
        </div>
        <div className="seated portrait-frame">
          <Image
            alt="Dr. Joy seated and smiling"
            src="/media/meet/dr-joy-seated.png"
            width={1122}
            height={1402}
            quality={90}
            sizes={zoomed(290, "(max-width: 620px) 205px, (max-width: 1115px) 26vw")}
          />
        </div>
      </div>
    </section>
  );
}
