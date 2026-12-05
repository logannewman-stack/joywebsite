import { speakerReel } from "./content";

/**
 * "Watch Dr. Joy in action": the stage photograph with the play button. The
 * button opens the reel dialog (ReelDialog): the player once `speakerReel` is
 * set in content.ts, the placeholder note until then. The design stays the
 * same either way; with a reel, its running time joins the caption.
 */
export function Watch() {
  return (
    <section aria-labelledby="watch-title" className="watch" id="watch">
      <div className="watch-content motion-reveal">
        <div className="dj-label dj-label--on-dark">On the stage</div>
        <h2 id="watch-title">Watch Dr. Joy in action.</h2>
        <button
          aria-haspopup="dialog"
          aria-label={speakerReel ? `Play speaker reel (${speakerReel.duration})` : "Open speaker reel preview"}
          className="play-btn"
          data-open-reel
          type="button"
        >
          {/* The design's ▶, drawn so it looks the same on every device. */}
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path d="M5 2.5v15l13-7.5z" />
          </svg>
        </button>
        <div className="watch-caption">
          Watch speaker reel
          {speakerReel ? <span className="watch-duration">{` · ${speakerReel.duration}`}</span> : null}
        </div>
      </div>
    </section>
  );
}
