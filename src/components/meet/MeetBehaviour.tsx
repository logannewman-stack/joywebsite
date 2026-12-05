"use client";

import { proposalOn } from "@/content/proposals";
import { useBehaviour, type Init } from "@/lib/behaviour";
import { initPerspectives } from "./perspectives";
import { initPortfolio } from "./portfolio";
import { initStory } from "./story";

/** The page's three moving pieces: the four perspectives, the portfolio tabs and the community story. */
const init: Init = (root, scope) => {
  initPerspectives(root, scope);
  initPortfolio(root, scope);
  initStory(root, scope);
  drawArch(root, scope);
};

export function MeetBehaviour() {
  useBehaviour("pg-meet", init);
  return null;
}

/**
 * Design proposal "arch" (src/content/proposals.ts): the gold arch around the opening portrait
 * draws itself in once, as the page opens (this runs as the opening curtain lifts). The stylesheet
 * (src/styles/proposals.css) holds the line undrawn until .pz-drawn, only with scripts and motion.
 */
const drawArch: Init = (root, scope) => {
  if (!proposalOn("arch") || scope.reduced()) return;
  const arch = root.querySelector(".hero-gold-arch");
  const pen = arch?.querySelector(".pz-arch-mask path");
  if (!arch || !pen) return;
  // Once the line is whole the mask goes, leaving the arch exactly as designed.
  const done = () => arch.classList.add("pz-done");
  scope.on(pen, "transitionend", done);
  // One frame so the undrawn line has been painted, then the drawing starts (1.4s).
  scope.frame(() =>
    scope.frame(() => {
      arch.classList.add("pz-drawn");
      scope.timeout(done, 1700);
    }),
  );
};
