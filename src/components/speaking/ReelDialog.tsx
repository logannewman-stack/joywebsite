import { speakerReel } from "./content";

/**
 * The speaker reel player: the video with its poster and English captions,
 * which starts when the dialog opens and stops when it closes
 * (behaviour/dialogs.ts). Only on the page once `speakerReel` is set in
 * content.ts; until then the section shows its photograph and heading alone.
 */
export function ReelDialog() {
  if (!speakerReel) return null;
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
