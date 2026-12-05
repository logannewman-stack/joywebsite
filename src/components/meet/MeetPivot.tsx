import Image from "next/image";
import { zoomed } from "@/lib/image-sizes";

/**
 * The pivot quote: a black band from edge to edge, the staircase portrait melting into the
 * black beside the quotation, the pair centred in the band.
 */
export function MeetPivot() {
  return (
    <section className="pivot" id="pivot" aria-labelledby="pivot-heading">
      <div className="dj-wrap dj-wrap--split pivot-inner">
        <figure className="pivot-portrait dj-feather">
          <Image
            src="/media/meet/pivot-dr-joy-staircase.jpg"
            alt="Dr. Joy seated on a staircase, looking directly ahead."
            width={1366}
            height={2048}
            quality={90}
            sizes={zoomed(340, "(max-width: 700px) 36vw")}
          />
        </figure>
        <div className="pivot-copy">
          <h2 id="pivot-heading">
            <span className="pivot-quote-mark" aria-hidden="true">
              “
            </span>
            {/* The short rule trails the last words, so the pair stays centred whatever the line breaks. */}
            <span className="pivot-quote-text">
              {/* A no-break space keeps the dash with "pivot" on small screens. */}
              {"There is power in the pivot – stay loyal to the purpose, not the plan."}
              <span className="pivot-quote-line" aria-hidden="true" />
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
