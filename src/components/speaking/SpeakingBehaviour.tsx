"use client";

import { useBehaviour, type Init } from "@/lib/behaviour";
import { initDialogs } from "./behaviour/dialogs";
import { initExplorers } from "./behaviour/explorers";
import { initMotion } from "./behaviour/motion";

/**
 * Everything on the Speaking page that responds: the entrances, the outcomes
 * diagram and the course explorer (and how both follow the scroll), the line
 * across the delivery formats, the two ribbons, the wave, and the two dialogs.
 * A port of the scripts in Dr. Joy's approved design, without its review bar.
 */
const init: Init = (root, scope) => {
  const follow = initExplorers(root, scope);
  const formats = initMotion(root, scope);
  initDialogs(root, scope);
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
