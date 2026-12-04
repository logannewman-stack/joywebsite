"use client";

import { useBehaviour, type Init, type Scope } from "@/lib/behaviour";

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

/**
 * Entrances: each marked block rises into place the first time it is seen.
 * (The hero's own entrance is pure CSS, so it starts with the first paint.)
 */
function entrances(root: HTMLElement, scope: Scope) {
  const blocks = root.querySelectorAll(".reveal");
  scope.reveal(blocks);
  scope.add(() => blocks.forEach((el) => el.classList.remove("is-visible")));
}

/**
 * Career: as the section travels up the window the line fills, the chapters
 * light up one after another and the counter follows ("01 / 04" to "04 / 04").
 */
function career(root: HTMLElement, scope: Scope) {
  const section = root.querySelector<HTMLElement>(".career");
  const label = section?.querySelector<HTMLElement>(".career-scroll-label");
  if (!section || !label) return;
  const chapters = [...section.querySelectorAll(".career-track > li")];

  const show = (progress: number) => {
    const chapter = Math.min(3, Math.floor(progress * 4));
    chapters.forEach((el, i) => el.classList.toggle("is-current", i <= chapter));
    label.textContent = `${String(chapter + 1).padStart(2, "0")} / 04`;
  };

  scope.onScroll(() => {
    const box = section.getBoundingClientRect();
    const h = window.innerHeight;
    const progress = scope.reduced() ? 1 : clamp01((h * 0.83 - box.top) / (box.height + h * 0.45));
    section.style.setProperty("--career-progress", String(progress));
    show(progress);
  });
  scope.add(() => {
    section.style.removeProperty("--career-progress");
    show(0);
  });
}

/**
 * Explore My Work: selecting a stage lights its path in the diagram and shows
 * its message. On screens at least 851px wide and 730px tall the block is
 * pinned under the header and the scroll steps through the four stages; a
 * manual choice holds for a moment before the scroll takes over again.
 */
function work(root: HTMLElement, scope: Scope) {
  const story = root.querySelector<HTMLElement>(".work-story");
  const sticky = root.querySelector<HTMLElement>(".work-sticky");
  const visual = root.querySelector<HTMLElement>(".work-visual");
  const index = root.querySelector<HTMLElement>(".work-index");
  if (!story || !sticky || !visual || !index) return;
  const stages = [...root.querySelectorAll<HTMLElement>(".work-stage")];
  const paths = [...root.querySelectorAll(".net-lines path")];
  const nodes = [...root.querySelectorAll(".net-nodes > g")];
  const dots = [...root.querySelectorAll(".work-progress i")];
  const panels = [...root.querySelectorAll<HTMLElement>(".work-panel")];
  const pinned = window.matchMedia("(min-width: 851px) and (min-height: 730px)");

  let current = -1;
  let manual = 0;

  const select = (n: number, force = false) => {
    if (n === current && !force) return;
    current = n;
    stages.forEach((stage, i) => {
      stage.classList.toggle("is-active", i === n);
      stage.querySelector("button")?.setAttribute("aria-pressed", String(i === n));
    });
    paths.forEach((path, i) => path.classList.toggle("is-active", i === n));
    nodes.forEach((node, i) => node.classList.toggle("is-active", i === n));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i <= n));
    index.textContent = `0${n + 1} / 04`;
    panels.forEach((panel, i) => {
      panel.classList.remove("is-playing");
      panel.hidden = i !== n;
    });
    // Restart the message's short rise.
    void panels[n]?.offsetWidth;
    panels[n]?.classList.add("is-playing");
  };

  stages.forEach((stage, i) => {
    scope.on(stage.querySelector("button"), "click", () => {
      manual = Date.now();
      select(i, true);
      // Stacked layout: the diagram sits above the list, so bring it back into view.
      if (window.innerWidth <= 850) visual.scrollIntoView({ behavior: scope.reduced() ? "auto" : "smooth", block: "start" });
    });
  });

  select(0);

  scope.onScroll(() => {
    if (!pinned.matches || Date.now() - manual < 1800) return;
    const pin = parseFloat(getComputedStyle(sticky).top) || 0;
    const travel = parseFloat(getComputedStyle(story).getPropertyValue("--work-travel")) || 560;
    const box = story.getBoundingClientRect();
    if (box.bottom < pin || box.top > window.innerHeight * 0.8) return;
    select(Math.min(3, Math.floor(clamp01((pin - box.top) / travel) * 4)));
  });

  scope.add(() => {
    select(0, true);
    panels.forEach((panel) => panel.classList.remove("is-playing"));
  });
}

/**
 * Body of work: when the section comes into view the figures count up (30+,
 * 10+, 40+) while the diagram draws itself. "Replay this animation" plays it
 * again. With reduced motion the final figures are simply there.
 */
function purpose(root: HTMLElement, scope: Scope) {
  const section = root.querySelector<HTMLElement>(".cred");
  if (!section) return;
  const counts = [...section.querySelectorAll<HTMLElement>("[data-count]")];
  const target = (el: HTMLElement) => Number(el.dataset.count);

  let run = 0;
  let played = false;

  const play = () => {
    const id = ++run;
    played = true;
    section.classList.remove("is-played");
    void section.offsetWidth;
    section.classList.add("is-played");
    counts.forEach((el, i) => {
      const to = target(el);
      if (scope.reduced()) {
        el.textContent = String(to);
        return;
      }
      el.textContent = "0";
      const start = performance.now() + i * 240;
      const tick = (time: number) => {
        if (id !== run) return;
        const f = clamp01((time - start) / 950);
        el.textContent = String(Math.round(to * (1 - (1 - f) ** 3)));
        if (f < 1) scope.frame(tick);
      };
      scope.frame(tick);
    });
  };

  scope
    .observe(
      (entries) => {
        if (!played && entries.some((entry) => entry.isIntersecting)) play();
      },
      { threshold: 0.22 },
    )
    .observe(section);
  scope.on(section.querySelector(".purpose-replay"), "click", play);
  if (scope.reduced()) play();

  scope.add(() => {
    run++;
    section.classList.remove("is-played");
    counts.forEach((el) => {
      el.textContent = String(target(el));
    });
  });
}

const init: Init = (root, scope) => {
  entrances(root, scope);
  career(root, scope);
  work(root, scope);
  purpose(root, scope);
};

/** Home's interactions: entrances, the career line, Explore My Work and the body-of-work figures. */
export function HomeBehaviour() {
  useBehaviour("pg-home", init);
  return null;
}
