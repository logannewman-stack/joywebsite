"use client";

import { useBehaviour, type Init } from "@/lib/behaviour";

/**
 * The Insights page's scripts, ported from the approved design:
 * entrances as blocks scroll into view, and the Published Work filter.
 * The waveform's pause button is the one addition.
 */
const init: Init = (root, scope) => {
  // Entrances: each block fades up once, when 7% of it is on screen (the design's threshold).
  scope.reveal(root.querySelectorAll(".reveal"), "on", { threshold: 0.07 });

  // The podcast portrait wipes in from the top. While it waits it is clipped away
  // entirely, which hides it from the observer in Chromium, so its row is watched instead.
  const portrait = root.querySelector<HTMLElement>(".img-reveal");
  const row = portrait?.parentElement;
  if (portrait && row) {
    if ("IntersectionObserver" in window) {
      const observer = scope.observe(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          portrait.classList.add("on");
          observer.disconnect();
        },
        { threshold: 0.07 },
      );
      observer.observe(row);
    } else {
      portrait.classList.add("on");
    }
  }

  // Published Work filter: All / Articles / Book Chapters.
  const filters = [...root.querySelectorAll<HTMLButtonElement>(".is-filter")];
  const works = [...root.querySelectorAll<HTMLElement>(".is-work")];
  const chapters = [...root.querySelectorAll<HTMLElement>(".ins-book-feature")];
  const show = (selected: string) => {
    filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter.dataset.show === selected)));
    works.forEach((work) => {
      work.hidden = selected === "chapter" || (selected !== "all" && work.dataset.type !== selected);
    });
    chapters.forEach((block) => {
      block.hidden = selected === "article";
    });
  };
  filters.forEach((filter) => scope.on(filter, "click", () => show(filter.dataset.show ?? "all")));
  scope.add(() => show("all"));

  // Waveform pause button (pressed = paused).
  const wave = root.querySelector<HTMLElement>(".ins-wave-row");
  const toggle = wave?.querySelector<HTMLButtonElement>(".ins-wave-toggle");
  if (wave && toggle) {
    const pause = (paused: boolean) => {
      wave.classList.toggle("is-paused", paused);
      toggle.setAttribute("aria-pressed", String(paused));
    };
    scope.on(toggle, "click", () => pause(toggle.getAttribute("aria-pressed") !== "true"));
    scope.add(() => pause(false));
  }
};

export function InsightsBehaviour() {
  useBehaviour("pg-insights", init);
  return null;
}
