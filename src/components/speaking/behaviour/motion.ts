import type { Scope } from "@/lib/behaviour";
import { setText } from "./text";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** A button that switches a class on `target` and says what its next press will do. */
function toggleButton(scope: Scope, button: HTMLButtonElement | null, target: Element | null, className: string, on: string, off: string) {
  if (!button || !target) return;
  const set = (active: boolean) => {
    target.classList.toggle(className, active);
    button.setAttribute("aria-pressed", String(active));
    setText(button, active ? on : off);
  };
  scope.on(button, "click", () => set(!target.classList.contains(className)));
  scope.add(() => set(false));
}

/** Holds `className` on `target` for as long as `watched` is on screen. */
function whileOnScreen(scope: Scope, watched: Element | null, target: Element | null, className: string, threshold: number) {
  if (!watched || !target || !("IntersectionObserver" in window)) return;
  const observer = scope.observe((entries) => entries.forEach((entry) => target.classList.toggle(className, entry.isIntersecting)), { threshold });
  observer.observe(watched);
  scope.add(() => target.classList.remove(className));
}

/**
 * The page's motion: entrances, the ribbons' pause button, the wave, the
 * pulse on the play button, and the line across the delivery formats.
 *
 * Returns the formats' scroll pass for the caller to run once per frame.
 */
export function initMotion(root: HTMLElement, scope: Scope): () => void {
  // Entrances: each block rises in the first time 12% of it is on screen.
  scope.reveal(root.querySelectorAll(".motion-reveal"), "in-view", { threshold: 0.12 });

  // The ribbons of stages: Pause stops them and turns them into a list that scrolls sideways.
  toggleButton(
    scope,
    root.querySelector<HTMLButtonElement>(".stage-pause button"),
    root.querySelector(".stage-motion"),
    "paused",
    "Resume movement",
    "Pause movement",
  );

  // The wave: its strokes travel only while the band is on screen, and Pause holds them.
  const band = root.querySelector("#custom-program");
  whileOnScreen(scope, band, band, "wave-visible", 0.15);
  toggleButton(scope, root.querySelector<HTMLButtonElement>(".wave-toggle"), band, "wave-paused", "Resume line animation", "Pause line animation");

  // The play button's ring pulses twice each time the stage photograph comes on screen.
  const watch = root.querySelector("#watch");
  whileOnScreen(scope, watch, watch, "on-screen", 0.3);

  // Delivery formats: a gold line runs across the row as it scrolls up the window,
  // and each format lights when the line reaches it.
  const grid = root.querySelector<HTMLElement>(".format-grid");
  const cards = [...root.querySelectorAll<HTMLElement>(".format-card")];
  scope.add(() => {
    grid?.style.removeProperty("--format-progress");
    cards.forEach((card) => card.classList.remove("seen", "current"));
  });

  return () => {
    if (!grid) return;
    if (scope.reduced()) {
      // Reduced motion: the row is simply complete.
      cards.forEach((card) => card.classList.add("seen"));
      return;
    }
    const height = window.innerHeight;
    const narrow = window.innerWidth <= 900; // two columns: each card answers for itself
    const f = grid.getBoundingClientRect();
    const progress = clamp((height * 0.88 - f.top) / Math.min(height * 0.6, f.height + 80));
    grid.style.setProperty("--format-progress", String(progress));
    cards.forEach((card, i) => {
      const seen = narrow ? clamp((height * 0.9 - card.getBoundingClientRect().top) / 180) > 0.12 : progress >= i * 0.25;
      card.classList.toggle("seen", seen);
      card.classList.toggle("current", !narrow && i === Math.min(3, Math.floor(progress * 4)) && f.top < height * 0.88 && f.bottom > 0);
    });
  };
}
