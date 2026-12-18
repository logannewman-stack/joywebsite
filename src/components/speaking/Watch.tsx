import { speakerReel } from "./content";

/**
 * "Watch Dr. Joy in action": the stage photograph and the heading. The play
 * button and the "Watch speaker reel" label appear only once `speakerReel` is
 * set in content.ts. Pressing play turns the section itself into the player:
 * the reel plays right here, with English captions on, and when it ends the
 * section goes back to the photograph (behaviour/watch.ts, Dr. Joy, December 18:
 * "inline playback and captions"). Without scripts the player stands under the heading.
 */
export function Watch() {
  return (
    <section aria-labelledby="watch-title" className={`watch${speakerReel ? " watch--reel" : ""}`} id="watch">
      <div className="watch-content motion-reveal">
        <div className="dj-label dj-label--on-dark">On the stage</div>
        <h2 id="watch-title">Watch Dr. Joy in action.</h2>
        {speakerReel ? (
          <>
            <button aria-controls="watch-player" aria-label={`Play speaker reel (${speakerReel.duration})`} className="play-btn" data-play-reel type="button">
              {/* The design's ▶, drawn so it looks the same on every device. */}
              <svg aria-hidden="true" viewBox="0 0 20 20">
                <path d="M5 2.5v15l13-7.5z" />
              </svg>
            </button>
            <div aria-hidden="true" className="watch-caption">
              Watch speaker reel
              <span className="watch-duration">{` · ${speakerReel.duration}`}</span>
            </div>
          </>
        ) : null}
      </div>
      {speakerReel ? (
        <div className="watch-player" id="watch-player">
          <video aria-label="Dr. Joy’s speaker reel" className="reel-video" controls playsInline poster={speakerReel.poster} preload="none">
            <source src={speakerReel.src} type="video/mp4" />
            <track default kind="captions" label="English" src={speakerReel.captions} srcLang="en" />
          </video>
        </div>
      ) : null}
    </section>
  );
}
