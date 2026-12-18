"use client";

import { useBehaviour, type Init, type Scope } from "@/lib/behaviour";
import { initDialogs } from "./behaviour/dialogs";
import { initExplorers } from "./behaviour/explorers";
import { initMotion } from "./behaviour/motion";
import { initJourney } from "./behaviour/journey";
import { initWatch } from "./behaviour/watch";

/**
 * The hero's "Meeting Planner Resources" link moves through the router (so Back
 * keeps working), which scrolls to the section but leaves keyboard focus in the
 * hero. Focus follows to the section's heading, so the next Tab is in the resources.
 */
function followToPlanner(root: HTMLElement, scope: Scope) {
  const heading = root.querySelector<HTMLElement>("#planner-title");
  if (!heading) return;
  scope.on(root.querySelector(".hero-planner-link"), "click", () => {
    heading.tabIndex = -1;
    scope.timeout(() => heading.focus({ preventScroll: true }), 0);
  });
  scope.add(() => heading.removeAttribute("tabindex"));
}

/**
 * Everything on the Speaking page that responds: the "Next up" destinations and globe, the entrances, the outcomes
 * diagram and the course explorer (and how both follow the scroll), the line
 * across the delivery formats, the two ribbons, the wave, the speaker reel
 * playing inline, the two dialogs, and the hero link that takes meeting planners to their resources.
 * A port of the scripts in Dr. Joy's approved design, without its review bar.
 */
const init: Init = (root, scope) => {
  const follow = initExplorers(root, scope);
  const formats = initMotion(root, scope);
  initDialogs(root, scope);
  initWatch(root, scope);
  initJourney(root, scope);
  followToPlanner(root, scope);
  // One pass per frame while scrolling or resizing, and one now.
  scope.onScroll(() => {
    follow();
    formats();
  });
};

export function SpeakingBehaviour() {
  useBehaviour("pg-speaking", init);
  return null;
}
