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
  topics.forEach((topic) => {
    scope.on(topic, "click", () => select(topic));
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
