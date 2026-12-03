"use client";

import { useBehaviour, type Init } from "@/lib/behaviour";
import { initCalculator } from "./behaviour/calculator";
import { initOffers } from "./behaviour/offers";
import { initStory } from "./behaviour/story";

/** The Instrumental page's scripting: a port of the approved design's script, section by section. */
const init: Init = (root, scope) => {
  // Blocks marked data-reveal rise into place the first time they come into view.
  scope.reveal(root.querySelectorAll("[data-reveal]"), "revealed", { threshold: 0.08, rootMargin: "0px 0px -16px 0px" });
  initStory(root, scope);
  initCalculator(root, scope);
  initOffers(root, scope);
};

export function InstrumentalBehaviour() {
  useBehaviour("ins-main", init);
  return null;
}
