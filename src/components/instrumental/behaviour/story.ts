import type { Scope } from "@/lib/behaviour";
import { story } from "./story-data";

/**
 * "Read the whole story": four steps drive the demo dashboard beside them.
 * A step becomes active when it is clicked, activated by keyboard (Enter or
 * Space), or, on wide screens, scrolled into the middle of the window.
 */
export function initStory(root: HTMLElement, scope: Scope) {
  const stages = [...root.querySelectorAll<HTMLElement>(".story-step")];
  const dots = [...root.querySelectorAll<HTMLElement>(".dash-steps i")];
  const byId = (id: string) => root.querySelector<HTMLElement>(`#${id}`);
  const dash = ["dashLabel", "dashTitle", "dashDek", "dashBig", "dashUnit", "dashFooter"].map(byId);
  if (!stages.length || dash.some((el) => !el)) return;

  // Only touch text that changes, so the live region announces real changes and nothing else.
  const setText = (el: HTMLElement | null, value: string) => {
    if (el && el.textContent !== value) el.textContent = value;
  };

  let activeStage = 0;
  let lastManualStageAt = 0;

  function updateStage(n: number, force = false) {
    if (n === activeStage && !force) return;
    const o = story[n];
    if (!o) return;
    activeStage = n;
    [o.label, o.title, o.dek, o.big, o.unit, o.footer].forEach((value, k) => setText(dash[k], value));
    o.rows.forEach((r, i) => {
      setText(byId("barLabel" + i), r[0]);
      setText(byId("barValue" + i), r[1]);
      const fill = byId("barFill" + i);
      if (fill) fill.style.width = r[2] + "%";
    });
    stages.forEach((el, i) => el.classList.toggle("is-active", i === n));
    dots.forEach((el, i) => el.classList.toggle("on", i === n));
  }

  updateStage(0, true);

  stages.forEach((s, i) => {
    scope.on(s, "click", () => {
      lastManualStageAt = Date.now();
      updateStage(i);
    });
    scope.on(s, "keydown", (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        lastManualStageAt = Date.now();
        updateStage(i);
      }
    });
  });

  if ("IntersectionObserver" in window) {
    const stepObserver = scope.observe(
      (entries) => {
        // Below 850px the dashboard sits above the steps, so scrolling does not drive it;
        // a step chosen by hand holds for 1.2 seconds.
        if (window.innerWidth < 850 || Date.now() - lastManualStageAt < 1200) return;
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          updateStage(Number((visible[0].target as HTMLElement).dataset.stage));
        }
      },
      { threshold: [0.35, 0.5, 0.65], rootMargin: "-14% 0px -30% 0px" },
    );
    stages.forEach((el) => stepObserver.observe(el));
  }
}
