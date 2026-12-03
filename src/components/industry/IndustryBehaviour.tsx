"use client";

import { useBehaviour, type Init, type Scope } from "@/lib/behaviour";

/** What the stepper's status line reads for each capability (the design's own short labels). */
const CAPABILITY_LABELS = [
  "Clinical Product Development",
  "Product Positioning & Market Strategy",
  "Product Commercialization & Launch",
  "Clinical Education & Protocols",
  "KOL & Professional Engagement",
];

/** Sections come into view once; the gold rule under the pull quote draws as the page opens. */
function entrances(root: HTMLElement, scope: Scope) {
  scope.reveal(root.querySelectorAll(".reveal, .img-reveal"), "is-visible", { threshold: 0.08 });
  root.querySelectorAll(".v11-draw").forEach((rule) => rule.classList.add("is-visible"));
}

/**
 * The capability stepper: the five nodes in the black panel follow the capability row that is
 * passing the upper part of the window, and a node jumps to its row when chosen.
 */
function capabilityStepper(root: HTMLElement, scope: Scope) {
  const services = [...root.querySelectorAll<HTMLElement>(".ic-service")];
  const nodes = [...root.querySelectorAll<HTMLElement>(".ic-story-node")];
  const rail = root.querySelector<HTMLElement>(".ic-story-nodes");
  const status = root.querySelector<HTMLElement>(".ic-story-status");
  if (!services.length || !nodes.length) return;

  /** Marks one node as the place the visitor is: node, status line and the rail up to it. */
  const activate = (index: number) => {
    if (index < 0 || index >= nodes.length) return;
    nodes.forEach((node, n) => {
      node.classList.toggle("is-active", n === index);
      if (n === index) node.setAttribute("aria-current", "location");
      else node.removeAttribute("aria-current");
    });
    if (status) {
      const count = status.firstChild;
      const label = status.querySelector("b");
      if (count?.nodeType === Node.TEXT_NODE) count.nodeValue = `${String(index + 1).padStart(2, "0")} / 05 `;
      if (label) label.textContent = CAPABILITY_LABELS[index];
    }
    // The rail's fill reads this in CSS, so it follows the layout (across, or down on phones).
    rail?.setAttribute("data-step", String(index));
  };

  /** Hovering a row, or choosing its node, brings that row and node forward. */
  const focus = (index: number) => {
    services.forEach((service, n) => service.classList.toggle("is-focus", n === index));
    nodes.forEach((node, n) => node.classList.toggle("is-active", n === index));
  };

  if ("IntersectionObserver" in window) {
    // A thin band below the header: the row crossing it is the current one.
    const observer = scope.observe(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = services.indexOf(entry.target as HTMLElement);
          if (index < 0) continue;
          activate(index);
          if (!scope.reduced()) services.forEach((service) => service.classList.toggle("is-current", service === entry.target));
        }
      },
      { rootMargin: "-19% 0px -77% 0px", threshold: 0 },
    );
    services.forEach((service) => observer.observe(service));
  }

  nodes.forEach((node, index) =>
    scope.on(node, "click", () => {
      activate(index);
      focus(index);
    }),
  );
  services.forEach((service, index) => scope.on(service, "mouseenter", () => focus(index)));
  activate(0);

  scope.add(() => services.forEach((service) => service.classList.remove("is-focus", "is-current")));
}

/**
 * Two drawings play once when they come into view: the "clinical insight" diagram draws its
 * connectors and lights its four paths in turn; the four method steps light along their line.
 * Neither plays for visitors who asked for reduced motion.
 */
function sequences(root: HTMLElement, scope: Scope) {
  if (scope.reduced() || !("IntersectionObserver" in window)) return;
  const diagram = root.querySelector(".v10-diagram");
  const method = root.querySelector(".ic-method-grid");
  const observer = scope.observe(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const inDiagram = element === diagram;
        element.classList.add("is-run");
        element.querySelectorAll(inDiagram ? ".v10-path" : ".ic-method-step").forEach((part, i) => {
          scope.timeout(() => part.classList.add("is-lit"), (inDiagram ? 450 : 150) + i * 360);
        });
        observer.unobserve(element);
      });
    },
    { threshold: 0.18 },
  );
  [diagram, method].forEach((element) => element && observer.observe(element));
}

/** The pause / resume control of the logo ribbons. Hover and keyboard focus pause them in CSS. */
function logoRibbons(root: HTMLElement, scope: Scope) {
  const ribbons = root.querySelector(".v18-logo-marquee");
  const button = root.querySelector<HTMLButtonElement>(".v18-logo-pause");
  if (!ribbons || !button) return;
  const icon = button.firstElementChild;
  const label = button.querySelector(".v18-pause-label");
  scope.on(button, "click", () => {
    const paused = ribbons.classList.toggle("is-paused");
    if (label) label.textContent = paused ? "Resume motion" : "Pause motion";
    if (icon) icon.textContent = paused ? "▶" : "Ⅱ";
  });
}

const init: Init = (root, scope) => {
  entrances(root, scope);
  capabilityStepper(root, scope);
  sequences(root, scope);
  logoRibbons(root, scope);
};

export function IndustryBehaviour() {
  useBehaviour("pg-industry", init);
  return null;
}
