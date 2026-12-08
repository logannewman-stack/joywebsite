import { speakerReel } from "./content";

/**
 * "Watch Dr. Joy in action": the stage photograph and the heading. The play
 * button and the "Watch speaker reel" label appear only once `speakerReel` is
 * set in content.ts; the button then plays the reel, with captions, in the
 * reel dialog on the page (ReelDialog).
 */
export function Watch() {
  return (
    <section aria-labelledby="watch-title" className="watch" id="watch">
      <div className="watch-content motion-reveal">
        <div className="dj-label dj-label--on-dark">On the stage</div>
        <h2 id="watch-title">Watch Dr. Joy in action.</h2>
        {speakerReel ? (
          <>
            <button aria-haspopup="dialog" aria-label={`Play speaker reel (${speakerReel.duration})`} className="play-btn" data-open-reel type="button">
              {/* The design's ▶, drawn so it looks the same on every device. */}
              <svg aria-hidden="true" viewBox="0 0 20 20">
                <path d="M5 2.5v15l13-7.5z" />
              </svg>
            </button>
            <div className="watch-caption">
              Watch speaker reel
              <span className="watch-duration">{` · ${speakerReel.duration}`}</span>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
