/**
 * The speaker reel dialog. The reel has not been supplied yet, so this is the
 * design's placeholder, kept word for word (data-review-note) until Dr. Joy
 * sends the video; the player then goes where the note is.
 */
export function ReelDialog() {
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
