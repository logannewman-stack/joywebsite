import { proposalOn } from "@/content/proposals";
import type { Scope } from "@/lib/behaviour";

/**
 * Design proposal "timeline" (src/content/proposals.ts): on the evolution timeline, a year that
 * has a photograph is a button; choosing it shows that photograph under its milestone (one at a
 * time), choosing it again puts it away. Years without a photograph have no button, so with
 * none filled in nothing changes. The look is in src/styles/proposals.css.
 */
export function timelinePhotos(root: HTMLElement, scope: Scope) {
  if (!proposalOn("timeline")) return;
  const years = [...root.querySelectorAll<HTMLButtonElement>("#evolution .pz-tl-year")];
  if (!years.length) return;

  const choose = (chosen: HTMLButtonElement | null) => {
    years.forEach((year) => {
      const open = year === chosen;
      year.setAttribute("aria-expanded", String(open));
      year.closest(".t36-stop")?.classList.toggle("pz-chosen", open);
    });
  };
  years.forEach((year) => {
    scope.on(year, "click", () => choose(year.getAttribute("aria-expanded") === "true" ? null : year));
  });
  scope.add(() => choose(null));
}
