import { speakerReel } from "./content";

/**
 * The speaker reel dialog.
 *
 * With `speakerReel` set in content.ts it holds the player: the video with its
 * poster and English captions, which starts when the dialog opens and stops
 * when it closes (behaviour/dialogs.ts). Until then it is the design's
 * placeholder, kept word for word (data-review-note).
 */
export function ReelDialog() {
  if (speakerReel) {
    return (
      <dialog aria-labelledby="sp-reel-title" className="modal modal--video" id="sp-reel">
        <div className="modal-content">
          <button aria-label="Close video" className="close-modal" data-close-dialog type="button">
            <span aria-hidden="true">×</span>
          </button>
          <h2 className="dj-label" id="sp-reel-title">
            Watch Dr. Joy in action
          </h2>
          <video className="reel-video" controls playsInline poster={speakerReel.poster} preload="none">
            <source src={speakerReel.src} type="video/mp4" />
            <track default kind="captions" label="English" src={speakerReel.captions} srcLang="en" />
          </video>
        </div>
      </dialog>
    );
  }
  return (
    <dialog aria-labelledby="sp-reel-title" className="modal" id="sp-reel">
      <div className="modal-content">
        <button aria-label="Close video preview" className="close-modal" data-close-dialog type="button">
          <span aria-hidden="true">×</span>
        </button>
        <div className="dj-label">Watch Dr. Joy in action</div>
        <h2 data-review-note id="sp-reel-title">
          Speaker reel placeholder
        </h2>
        <p data-review-note>The design uses an original stage photograph. When you supply the video, Logan can place the actual reel here.</p>
        <button className="dj-btn dj-btn--dark" data-close-dialog type="button">
          Close preview
        </button>
      </div>
    </dialog>
  );
}
