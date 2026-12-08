import type { Scope } from "@/lib/behaviour";
import { keyboardFocus, mouseMoved } from "./engaged";

/** The four perspectives in list order: the name and the line under it (Dr. Joy's wording). */
const PERSPECTIVES = [
  ["Clinical Care", "Understanding the decisions made chairside and what patients need from the care we provide."],
  ["Education", "Helping professionals build their skills and carry evidence into everyday practice."],
  ["Practice Operations", "Seeing how clinical standards, team development, and the business of dentistry intersect."],
  ["Industry", "Connecting new products and clinical education to what actually happens in patient care."],
] as const;

/** How long each perspective stays up while the four play in turn. */
const DWELL = 2600;

/**
 * The four-perspectives diagram: the list and the ring show one perspective at
 * a time. The four play through once when the diagram first comes into view
 * and again on "Replay the four perspectives"; choosing one, or "Pause", stops
 * the run.
 */
export function initPerspectives(root: HTMLElement, scope: Scope) {
  const grid = root.querySelector<HTMLElement>("#pers-grid");
  const index = grid?.querySelector<HTMLElement>("#pers-index");
  const title = grid?.querySelector<HTMLElement>("#pers-title");
  const copy = grid?.querySelector<HTMLElement>("#pers-copy");
  const detail = grid?.querySelector<HTMLElement>(".pers-detail");
  const replay = grid?.querySelector<HTMLButtonElement>("#replay-path");
  const pause = grid?.querySelector<HTMLButtonElement>("#pause-path");
  if (!grid || !index || !title || !copy || !detail || !replay || !pause) return;

  const buttons = [...grid.querySelectorAll<HTMLButtonElement>(".pers-btn")];
  const art = grid.querySelector(".lines-art");
  const lines = [...grid.querySelectorAll(".lines-ink path")];
  const dots = [...grid.querySelectorAll(".lines-dots circle")];
  const last = PERSPECTIVES.length - 1;

  let current = 0;
  let timer = 0;
  let playing = false; // the four are advancing by themselves
  let automatic = false; // ...because the diagram scrolled into view, not because Replay was pressed
  let held = false; // a mouse is on the diagram during an automatic run

  const select = (i: number) => {
    current = i;
    buttons.forEach((button, j) => button.setAttribute("aria-pressed", String(i === j)));
    lines.forEach((line, j) => line.classList.toggle("active", i === j));
    dots.forEach((dot, j) => dot.classList.toggle("active", i === j));
    index.textContent = `0${i + 1} / 04`;
    title.textContent = PERSPECTIVES[i][0];
    copy.textContent = PERSPECTIVES[i][1];
    // Restart the panel's short fade for the new text.
    detail.style.animation = "none";
    void detail.offsetWidth;
    detail.style.animation = "";
  };

  const stop = () => {
    playing = false;
    automatic = false;
    held = false;
    window.clearTimeout(timer);
    pause.hidden = true;
    art?.classList.remove("is-flowing");
  };

  const queue = () => {
    timer = scope.timeout(() => {
      select(current + 1);
      if (current < last) queue();
      else stop();
    }, DWELL);
  };

  const play = (byItself: boolean) => {
    stop();
    select(0);
    if (scope.reduced()) return;
    playing = true;
    automatic = byItself;
    pause.hidden = false;
    art?.classList.add("is-flowing");
    queue();
  };

  buttons.forEach((button, i) =>
    scope.on(button, "click", () => {
      stop();
      select(i);
    }),
  );
  scope.on(replay, "click", () => play(false));
  scope.on(pause, "click", () => {
    stop();
    replay.focus();
  });

  // An automatic run waits while a mouse is on the diagram and stops when the keyboard arrives.
  scope.on(grid, "pointermove", (event: PointerEvent) => {
    if (!playing || !automatic || held || !mouseMoved(event)) return;
    held = true;
    window.clearTimeout(timer);
    art?.classList.remove("is-flowing");
  });
  scope.on(grid, "pointerleave", () => {
    if (!held) return;
    held = false;
    if (!playing) return;
    art?.classList.add("is-flowing");
    queue();
  });
  scope.on(grid, "focusin", (event: FocusEvent) => {
    if (playing && automatic && keyboardFocus(event.target)) stop();
  });

  // Play the four once, the first time the diagram is on screen.
  if (!scope.reduced() && "IntersectionObserver" in window) {
    const seen = scope.observe(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        seen.disconnect();
        if (!keyboardFocus(grid.querySelector(":focus"))) play(true);
      },
      { threshold: 0.4 },
    );
    seen.observe(grid);
  }

  scope.on(document, "visibilitychange", () => {
    if (document.hidden) stop();
  });
  // Leave the diagram as the page rendered it (the page can be shown again without reloading).
  scope.add(() => {
    stop();
    select(0);
  });
}
