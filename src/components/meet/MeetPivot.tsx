import Image from "next/image";
import { zoomed } from "@/lib/image-sizes";

/** The pivot quote: a black band that fades out at both ends, the staircase portrait on its left. */
export function MeetPivot() {
  return (
    <section className="pivot" id="pivot" aria-labelledby="pivot-heading">
      <div className="pivot-stage">
        <div className="pivot-inner">
          <figure className="pivot-portrait">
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
              <span>There is power in the pivot – stay loyal to the purpose, not the plan.</span>
              <span className="pivot-quote-line" aria-hidden="true" />
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
