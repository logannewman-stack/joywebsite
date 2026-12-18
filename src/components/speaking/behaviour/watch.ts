import type { Scope } from "@/lib/behaviour";

/** The site's strong ease-out, for the section opening to the player's height. */
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

/**
 * "Watch Dr. Joy in action" plays the speaker reel inline (Watch.tsx).
 *
 * Play: the heading gives way to the player inside the same section, which
 * opens to the video's height, comes fully into view and starts the reel with
 * its captions on. Keyboard focus moves to the player so its controls are the
 * next keys. When the reel ends, the section returns to the photograph and the
 * play button, ready to watch again. Under reduced motion it changes at once.
 */
export function initWatch(root: HTMLElement, scope: Scope) {
  const watch = root.querySelector<HTMLElement>("#watch.watch--reel");
  const button = watch?.querySelector<HTMLButtonElement>("[data-play-reel]");
  const video = watch?.querySelector<HTMLVideoElement>(".watch-player video");
  if (!watch || !button || !video) return;

  let resize: Animation | null = null;

  /** Switches the section between the photograph and the player, easing its height. */
  const show = (playing: boolean) => {
    resize?.cancel();
    const from = watch.getBoundingClientRect().height;
    watch.classList.toggle("is-playing", playing);
    const to = watch.getBoundingClientRect().height;
    if (!scope.reduced() && Math.abs(to - from) > 1) {
      resize = watch.animate({ height: [`${from}px`, `${to}px`] }, { duration: 480, easing: EASE_OUT });
    }
    return to;
  };

  scope.on(button, "click", () => {
    const height = show(true);
    // Bring the whole player on screen (centred), measured at its final height.
    const top = watch.getBoundingClientRect().top + window.scrollY;
    const header = document.querySelector<HTMLElement>(".dj-header")?.getBoundingClientRect().height ?? 0;
    const room = window.innerHeight - header;
    const target = height < room ? top - header - (room - height) / 2 : top - header;
    if (Math.abs(target - window.scrollY) > 8) {
      window.scrollTo({ top: Math.max(0, target), behavior: scope.reduced() ? "instant" : "smooth" });
    }
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      // Refused: the player and its own controls are already showing, so one more press starts it.
    });
  });

  scope.on(video, "ended", () => {
    show(false);
    button.focus({ preventScroll: true });
  });

  scope.add(() => {
    resize?.cancel();
    video.pause();
    watch.classList.remove("is-playing");
  });
}
