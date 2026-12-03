"use client";

import { useBehaviour, type Init } from "@/lib/behaviour";
import { initPerspectives } from "./perspectives";
import { initPortfolio } from "./portfolio";
import { initStory } from "./story";

/** The page's three moving pieces: the four perspectives, the portfolio tabs and the community story. */
const init: Init = (root, scope) => {
  initPerspectives(root, scope);
  initPortfolio(root, scope);
  initStory(root, scope);
};

export function MeetBehaviour() {
  useBehaviour("pg-meet", init);
  return null;
}
