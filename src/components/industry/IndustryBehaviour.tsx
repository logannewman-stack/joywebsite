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
    // A thin band below the header: the row crossing it is the current one. Where one row ends
    // and the next begins, both are in the band; the lower one counts, whichever way the page moved.
    const inBand = new Set<number>();
    const observer = scope.observe(
      (entries) => {
        for (const entry of entries) {
          const index = services.indexOf(entry.target as HTMLElement);
          if (index < 0) continue;
          if (entry.isIntersecting) inBand.add(index);
          else inBand.delete(index);
        }
        if (!inBand.size) return;
        const current = Math.max(...inBand);
        activate(current);
        if (!scope.reduced()) services.forEach((service, n) => service.classList.toggle("is-current", n === current));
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
  scope.add(() => {
    [diagram, method].forEach((element) => element?.classList.remove("is-run"));
    root.querySelectorAll(".is-lit").forEach((part) => part.classList.remove("is-lit"));
  });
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
  capabilityStepper(root, scope);
  sequences(root, scope);
  logoRibbons(root, scope);
};

export function IndustryBehaviour() {
  useBehaviour("pg-industry", init);
  return null;
}
