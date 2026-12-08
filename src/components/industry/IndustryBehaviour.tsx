"use client";

import { useBehaviour, type Init, type Scope } from "@/lib/behaviour";

/**
 * Sections come into view once; the gold rule under the pull quote draws as the page opens.
 * The question and commitment grids also start once, as their top edge appears: the rule along
 * their top draws across and their cards follow it in reading order (the timing is in CSS).
 */
function entrances(root: HTMLElement, scope: Scope) {
  scope.reveal(root.querySelectorAll(".reveal, .img-reveal"), "is-visible", { threshold: 0.08 });
  scope.reveal(root.querySelectorAll(".ic-question-grid, .ic-principles-grid"), "is-run", {
    threshold: 0,
    rootMargin: "0px 0px -12% 0px",
  });
  root.querySelectorAll(".v11-draw").forEach((rule) => rule.classList.add("is-visible"));
}

/**
 * The four method steps light one by one as their line passes, once, when they come into view
 * (CSS times it to the steps here: the first at 150 ms, then every 360 ms). Not for visitors who
 * asked for reduced motion. The grid is marked as armed first: only then are its steps held dim
 * until they light.
 */
function sequences(root: HTMLElement, scope: Scope) {
  if (scope.reduced() || !("IntersectionObserver" in window)) return;
  const method = root.querySelector(".ic-method-grid");
  if (!method) return;
  method.classList.add("is-armed");
  const observer = scope.observe(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      method.classList.add("is-run");
      method.querySelectorAll(".ic-method-step").forEach((step, i) => {
        scope.timeout(() => step.classList.add("is-lit"), 150 + i * 360);
      });
      observer.unobserve(method);
    },
    { threshold: 0.18 },
  );
  observer.observe(method);
  scope.add(() => {
    method.classList.remove("is-run", "is-armed");
    root.querySelectorAll(".is-lit").forEach((part) => part.classList.remove("is-lit"));
  });
}

/**
 * The clinical insight graphic's Pause animation / Resume animation control (Dr. Joy's own
 * wording, December 7). Like the logo ribbons' button, its name says what it will do.
 */
function insightMotion(root: HTMLElement, scope: Scope) {
  const figure = root.querySelector(".ci-figure");
  const button = root.querySelector<HTMLButtonElement>(".ci-motion");
  if (!figure || !button) return;
  const pause = (paused: boolean) => {
    figure.classList.toggle("is-paused", paused);
    button.textContent = paused ? "Resume animation" : "Pause animation";
  };
  scope.on(button, "click", () => pause(!figure.classList.contains("is-paused")));
  scope.add(() => pause(false));
}

/**
 * The pause / resume button of the logo ribbons (the design's own control and wording).
 * Hover and keyboard focus hold the ribbons in CSS. The button's name says what it will do,
 * so it carries no pressed state as well.
 */
function logoRibbons(root: HTMLElement, scope: Scope) {
  const ribbons = root.querySelector(".v18-logo-marquee");
  const button = root.querySelector<HTMLButtonElement>(".v18-logo-pause");
  if (!ribbons || !button) return;
  const icon = button.firstElementChild;
  const label = button.querySelector(".v18-pause-label");
  const pause = (paused: boolean) => {
    ribbons.classList.toggle("is-paused", paused);
    if (label) label.textContent = paused ? "Resume motion" : "Pause motion";
    if (icon) icon.textContent = paused ? "▶" : "Ⅱ";
  };
  scope.on(button, "click", () => pause(!ribbons.classList.contains("is-paused")));
  scope.add(() => pause(false));
}

/**
 * Next's Link does not move to a hash that is already in the address bar (after Back, or on a
 * second click of the same link), so the page's own anchors scroll to their target themselves then.
 */
function sameHashLinks(root: HTMLElement, scope: Scope) {
  scope.on(root, "click", (event: MouseEvent) => {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (event.defaultPrevented || event.button !== 0 || modified) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.hash.length < 2 || link.hash !== location.hash) return;
    document.getElementById(decodeURIComponent(link.hash.slice(1)))?.scrollIntoView();
  });
}

const init: Init = (root, scope) => {
  entrances(root, scope);
  sameHashLinks(root, scope);
  sequences(root, scope);
  insightMotion(root, scope);
  logoRibbons(root, scope);
};

export function IndustryBehaviour() {
  useBehaviour("pg-industry", init);
  return null;
}
