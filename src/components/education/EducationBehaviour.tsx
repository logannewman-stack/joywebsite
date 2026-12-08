"use client";

import { useBehaviour, type Init, type Scope } from "@/lib/behaviour";
import { labelSetter, textSetter } from "./controls";
import { timelinePhotos } from "./timelinePhotos";
import { videoCarousel } from "./videoCarousel";
import { workshopStepper } from "./workshopStepper";

/**
 * Hands-On Education's scripts, ported from the design: the entrances, the hero ribbon's
 * pause, the journey and timeline drawings, the curriculum explorer, the workshop stepper,
 * the mosaic's and the pathway's pause controls, the video carousel and the branching paths.
 * Thresholds and timings are the design's.
 */
const init: Init = (root, scope) => {
  entrances(root, scope);
  ribbon(root, scope);
  curriculum(root, scope);
  workshopStepper(root, scope);
  pauseControl(scope, root.querySelector(".gallery .mz"), root.querySelector(".mz-pause"), "photos");
  mosaicColour(root, scope);
  pauseControl(scope, root.querySelector(".v34-pathway"), root.querySelector(".v34-pause"), "motion");
  videoCarousel(root, scope);
  timelinePhotos(root, scope);
};

export function EducationBehaviour() {
  useBehaviour("pg-education", init);
  return null;
}

/**
 * Content that rises into place (.reveal) and the drawings that play once in view: the
 * journey line under "Why", the evolution timeline and the two paths. The stylesheet keeps
 * them hidden or undrawn only under html.js and without reduced motion.
 */
function entrances(root: HTMLElement, scope: Scope) {
  scope.reveal(root.querySelectorAll(".reveal"), "on", { rootMargin: "0px 0px 36px 0px", threshold: 0.08 });
  scope.reveal(root.querySelectorAll("#why .v19-journey"), "v19-in", { threshold: 0.18 });
  scope.reveal(root.querySelectorAll(".t36-rail"), "go", { threshold: 0.01 });
  scope.reveal(root.querySelectorAll(".v30-branch"), "v30-start", { threshold: 0.2 });
  // "What dentists say.": the gold line draws across the top of the block.
  scope.reveal(root.querySelectorAll(".dent-box"), "dent-in", { threshold: 0.15 });
}

/**
 * The hero ribbon drifts and sways; hovering holds it and the button pauses it. Under reduced
 * motion it starts still, and "Play photos" lets the visitor choose to run it.
 */
function ribbon(root: HTMLElement, scope: Scope) {
  const strip = root.querySelector<HTMLElement>(".v17-ribbon");
  const button = strip?.querySelector<HTMLButtonElement>(".v17-pause");
  if (!strip || !button) return;
  const setLabel = labelSetter(button, scope);
  let paused = scope.reduced();
  const update = () => {
    strip.classList.toggle("v17-paused", paused);
    button.setAttribute("aria-pressed", String(paused));
    setLabel(paused ? "Play photos " : "Pause photos ", paused ? "▶" : "❚❚");
  };
  scope.on(button, "click", () => {
    paused = !paused;
    if (!paused) strip.classList.add("v17-user-play");
    update();
  });
  update();
  scope.add(() => {
    strip.classList.remove("v17-paused", "v17-user-play");
    button.setAttribute("aria-pressed", "false");
  });
}

/**
 * The nine curriculum topics: choosing one (click, or pointing with a mouse) shows its
 * description in the panel below. The tiles rise in one after another when the grid comes
 * into view.
 */
function curriculum(root: HTMLElement, scope: Scope) {
  const box = root.querySelector<HTMLElement>("#what-we-explore .v20-curriculum");
  const detail = box?.querySelector<HTMLElement>(".v20-detail");
  const kicker = detail?.querySelector(".v20-detail-kicker");
  const heading = detail?.querySelector("h3");
  const copy = detail?.querySelector("p");
  if (!box || !detail || !kicker || !heading || !copy) return;
  const topics = [...box.querySelectorAll<HTMLButtonElement>(".v20-topic")];
  const setKicker = textSetter(kicker, scope);
  const setHeading = textSetter(heading, scope);
  const setCopy = textSetter(copy, scope);
  const pressed = topics.map((topic) => topic.getAttribute("aria-pressed") ?? "false");

  const select = (button: HTMLButtonElement) => {
    if (button.getAttribute("aria-pressed") === "true") return;
    topics.forEach((topic) => topic.setAttribute("aria-pressed", String(topic === button)));
    setKicker(`${button.dataset.number} / EXPLORE THE CURRICULUM`);
    setHeading(button.querySelector(".v20-topic-name")?.textContent ?? "");
    setCopy(button.querySelector(".v20-topic-desc")?.textContent ?? "");
    // Restart the panel's short fade for the new topic.
    detail.classList.remove("v20-change");
    void detail.offsetWidth;
    detail.classList.add("v20-change");
  };
  // On a phone the description sits under all nine topics: after a tap, bring it into view if it
  // is not already (Dr. Joy, December 7).
  const reveal = () => {
    if (!window.matchMedia("(max-width: 760px)").matches) return;
    const rect = detail.getBoundingClientRect();
    if (rect.top >= 0 && rect.bottom <= window.innerHeight) return;
    detail.scrollIntoView({ block: "nearest", behavior: scope.reduced() ? "auto" : "smooth" });
  };
  topics.forEach((topic) => {
    scope.on(topic, "click", () => {
      select(topic);
      reveal();
    });
    scope.on(topic, "pointerenter", (event: PointerEvent) => {
      if (event.pointerType === "mouse") select(topic);
    });
  });
  scope.reveal([box], "v20-in", { threshold: 0.12 });

  scope.add(() => {
    topics.forEach((topic, i) => topic.setAttribute("aria-pressed", pressed[i]));
    detail.classList.remove("v20-change");
  });
}

/**
 * A pause button for motion that runs on its own (the mosaic's drifting columns, the
 * pathway's dots): it toggles .is-paused on the moving piece. Hover and focus also hold
 * them, in the stylesheet.
 */
function pauseControl(scope: Scope, target: Element | null, button: HTMLButtonElement | null, what: string) {
  if (!target || !button) return;
  const setLabel = labelSetter(button, scope);
  let paused = false;
  scope.on(button, "click", () => {
    paused = !paused;
    target.classList.toggle("is-paused", paused);
    button.setAttribute("aria-pressed", String(paused));
    setLabel(paused ? `Play ${what} ` : `Pause ${what} `, paused ? "▶" : "❚❚");
  });
  scope.add(() => {
    target.classList.remove("is-paused");
    button.setAttribute("aria-pressed", "false");
  });
}

/**
 * The mosaic's photographs turn to colour on a tap and with the keyboard, as they do under the
 * pointer (Dr. Joy, December 7). Each photograph is a button: choosing it keeps it in colour
 * (aria-pressed) until another is chosen or it is chosen again. The mosaic is a single Tab stop;
 * the arrow keys, Home and End move between the photographs, and focus shows each in colour.
 */
function mosaicColour(root: HTMLElement, scope: Scope) {
  const tiles = [...root.querySelectorAll<HTMLButtonElement>(".gallery .mz-tile")];
  if (!tiles.length) return;
  const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  const press = (chosen: HTMLButtonElement | null) => tiles.forEach((tile) => tile.setAttribute("aria-pressed", String(tile === chosen)));
  const rove = (current: HTMLButtonElement) => tiles.forEach((tile) => (tile.tabIndex = tile === current ? 0 : -1));
  const moveTo = (index: number) => {
    const next = tiles[(index + tiles.length) % tiles.length];
    rove(next);
    next.focus();
  };
  tiles.forEach((tile, index) => {
    scope.on(tile, "click", () => press(tile.getAttribute("aria-pressed") === "true" ? null : tile));
    scope.on(tile, "focus", () => rove(tile));
    scope.on(tile, "keydown", (event: KeyboardEvent) => {
      if (event.key in keys) moveTo(index + keys[event.key]);
      else if (event.key === "Home") moveTo(0);
      else if (event.key === "End") moveTo(tiles.length - 1);
      else return;
      event.preventDefault();
    });
  });
  scope.add(() => {
    press(null);
    rove(tiles[0]);
  });
}
