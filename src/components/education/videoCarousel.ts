import type { Scope } from "@/lib/behaviour";
import { frameLoop, textSetter, watchVisibility } from "./controls";

/**
 * The nine video testimonials: a row that drifts slowly from end to end while it is on
 * screen, with Pause, previous and next, and a count of the videos in view. It holds still
 * while pointed at, focused, scrolled by hand (for 3.5 seconds) or while a video plays, and it
 * does not move on its own under reduced motion. The round play buttons start their video
 * and pause any other.
 */
export function videoCarousel(root: HTMLElement, scope: Scope) {
  const carousel = root.querySelector<HTMLElement>("#p13-video-carousel");
  const prev = root.querySelector<HTMLButtonElement>("#p13-prev");
  const next = root.querySelector<HTMLButtonElement>("#p13-next");
  const pause = root.querySelector<HTMLButtonElement>(".v28-pause");
  const count = root.querySelector<HTMLElement>(".p13-count");
  if (!carousel || !prev || !next || !pause || !count) return;
  const cards = [...carousel.querySelectorAll<HTMLElement>(".p12-video")];
  const videos = cards.map((card) => card.querySelector("video")).filter((video): video is HTMLVideoElement => Boolean(video));
  const reduced = scope.reduced();

  const setCount = textSetter(count, scope);
  const setPause = textSetter(pause, scope);
  let stopped = reduced;
  let hover = false;
  let focus = false;
  let until = 0;
  let direction = 1;
  let last = 0;
  let pos = 0;

  const update = () => {
    const box = carousel.getBoundingClientRect();
    const shown = cards
      .map((card, i) => [card.getBoundingClientRect(), i] as const)
      .filter(([rect]) => rect.right > box.left + 20 && rect.left < box.right - 20);
    if (shown.length) setCount(`${shown[0][1] + 1}–${shown[shown.length - 1][1] + 1} of ${cards.length}`);
    prev.disabled = carousel.scrollLeft <= 2;
    next.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2;
  };
  const toggle = () => {
    setPause(stopped ? "Resume" : "Pause");
    pause.setAttribute("aria-pressed", String(stopped));
    pause.setAttribute("aria-label", stopped ? "Resume mosaic scrolling" : "Pause mosaic scrolling");
  };
  const hold = () => {
    until = performance.now() + 3500;
    pos = carousel.scrollLeft;
  };
  const move = (step: number) => {
    hold();
    direction = step;
    carousel.scrollBy({ left: step * Math.max(130, carousel.clientWidth * 0.72), behavior: reduced ? "instant" : "smooth" });
  };

  scope.on(prev, "click", () => move(-1));
  scope.on(next, "click", () => move(1));
  scope.on(pause, "click", () => {
    stopped = !stopped;
    pos = carousel.scrollLeft;
    until = 0;
    toggle();
  });
  scope.on(carousel, "pointerenter", () => {
    hover = true;
  });
  scope.on(carousel, "pointerleave", () => {
    hover = false;
    hold();
  });
  scope.on(carousel, "focusin", () => {
    focus = true;
  });
  scope.on(carousel, "focusout", (event: FocusEvent) => {
    if (!carousel.contains(event.relatedTarget as Node | null)) {
      focus = false;
      hold();
    }
  });
  scope.on(carousel, "pointerdown", hold);
  scope.on(carousel, "wheel", hold, { passive: true });
  scope.on(carousel, "touchmove", hold, { passive: true });
  scope.on(carousel, "scroll", update, { passive: true });
  scope.on(window, "resize", () => {
    pos = carousel.scrollLeft;
    update();
  });

  videos.forEach((video) => {
    const button = video.parentElement?.querySelector<HTMLButtonElement>(".p14-play");
    if (!button) return;
    scope.on(button, "click", () => {
      video
        .play()
        .then(() => {
          button.hidden = true;
        })
        .catch(() => {
          button.hidden = false;
        });
    });
    scope.on(video, "play", () => {
      button.hidden = true;
      videos.forEach((other) => {
        if (other !== video) other.pause();
      });
      hold();
    });
    scope.on(video, "ended", () => {
      button.hidden = false;
      hold();
    });
    scope.on(video, "pause", hold);
    scope.add(() => {
      button.hidden = false;
    });
  });

  const loop = frameLoop(scope, (time) => {
    const dt = Math.min(50, time - (last || time));
    last = time;
    const max = carousel.scrollWidth - carousel.clientWidth;
    const playing = videos.some((video) => !video.paused && !video.ended);
    if (!stopped && !hover && !focus && !document.hidden && time > until && max > 2 && !playing) {
      if (Math.abs(pos - carousel.scrollLeft) > 3) pos = carousel.scrollLeft;
      pos += direction * dt * 0.02;
      if (pos >= max) {
        pos = max;
        direction = -1;
        until = time + 900;
      }
      if (pos <= 0) {
        pos = 0;
        direction = 1;
        until = time + 900;
      }
      carousel.scrollLeft = pos;
    } else {
      pos = carousel.scrollLeft;
    }
  });
  // The design's loop only moves the row while 15% of it is on screen.
  watchVisibility(scope, carousel, 0.15, (visible) => {
    pos = carousel.scrollLeft;
    last = 0;
    if (visible) loop.start();
    else loop.stop();
  });

  toggle();
  update();
  scope.add(() => {
    prev.disabled = false;
    next.disabled = false;
    pause.setAttribute("aria-pressed", "false");
    pause.setAttribute("aria-label", "Pause mosaic scrolling");
  });
}
