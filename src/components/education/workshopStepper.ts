import type { Scope } from "@/lib/behaviour";
import { frameLoop, labelSetter, watchVisibility } from "./controls";

/** How long each stage stays before the next one, as designed. */
const DURATION = 8500;

/**
 * Inside a P3 workshop: Try it / Refine it / Take it back advance on their own while the
 * section is on screen, with a progress line. Hovering or focusing the stage holds it, Pause
 * stops it, and choosing a stage stops it on that stage. Starts paused under reduced motion.
 */
export function workshopStepper(root: HTMLElement, scope: Scope) {
  const section = root.querySelector<HTMLElement>("#in-the-room");
  const feature = section?.querySelector<HTMLElement>(".v22-feature");
  const toggle = section?.querySelector<HTMLButtonElement>(".v22-toggle");
  const progress = section?.querySelector<HTMLElement>(".v22-progress span");
  if (!section || !feature || !toggle || !progress) return;
  const steps = [...section.querySelectorAll<HTMLButtonElement>(".v22-step")];
  const photos = [...section.querySelectorAll<HTMLElement>(".v22-photo")];
  const descriptions = [...section.querySelectorAll<HTMLElement>(".v22-description")];
  if (!steps.length || photos.length !== steps.length || descriptions.length !== steps.length) return;

  const setLabel = labelSetter(toggle, scope);
  let active = 0;
  let elapsed = 0;
  let last = 0;
  let paused = scope.reduced();
  let hover = false;
  let focus = false;

  const update = () => {
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.setAttribute("aria-label", paused ? "Resume automatic transitions" : "Pause automatic transitions");
    setLabel(paused ? "Play " : "Pause ", paused ? "▶" : "❚❚");
  };
  const paint = () => progress.style.setProperty("--fill", String(Math.min(1, elapsed / DURATION)));
  const select = (index: number) => {
    active = index;
    elapsed = 0;
    steps.forEach((step, i) => {
      const on = i === index;
      step.classList.toggle("active", on);
      step.setAttribute("aria-pressed", String(on));
      photos[i].classList.toggle("active", on);
      photos[i].setAttribute("aria-hidden", String(!on));
      descriptions[i].classList.toggle("active", on);
      descriptions[i].setAttribute("aria-hidden", String(!on));
    });
    paint();
  };

  steps.forEach((step, i) =>
    scope.on(step, "click", () => {
      paused = true;
      select(i);
      update();
    }),
  );
  scope.on(toggle, "click", () => {
    paused = !paused;
    update();
  });
  scope.on(feature, "pointerenter", (event: PointerEvent) => {
    if (event.pointerType === "mouse") hover = true;
  });
  scope.on(feature, "pointerleave", () => {
    hover = false;
  });
  scope.on(feature, "focusin", (event: FocusEvent) => {
    if (event.target !== toggle) focus = true;
  });
  scope.on(feature, "focusout", (event: FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (!feature.contains(next) || next === toggle) focus = false;
  });

  const loop = frameLoop(scope, (time) => {
    if (last && !paused && !hover && !focus && !document.hidden) {
      elapsed += Math.min(100, time - last);
      if (elapsed >= DURATION) select((active + 1) % steps.length);
      paint();
    }
    last = time;
  });
  // The design's loop only counts while at least a quarter of the stage is on screen.
  watchVisibility(scope, feature, 0.25, (visible) => {
    last = 0;
    if (visible) loop.start();
    else loop.stop();
  });

  update();
  paint();
  scope.add(() => {
    select(0);
    progress.style.removeProperty("--fill");
    toggle.setAttribute("aria-pressed", "false");
    toggle.setAttribute("aria-label", "Pause automatic transitions");
  });
}
