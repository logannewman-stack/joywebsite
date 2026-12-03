import type { Scope } from "@/lib/behaviour";

/**
 * "Education, leadership, and service": three tabs over three panels of
 * credentials. Arrow keys, Home and End move between the tabs; the cards of a
 * newly opened panel rise in one after another.
 */
export function initPortfolio(root: HTMLElement, scope: Scope) {
  const portfolio = root.querySelector<HTMLElement>("#education .ep-portfolio");
  if (!portfolio) return;
  const tabs = [...portfolio.querySelectorAll<HTMLButtonElement>(".ep-tab")];
  const panels = [...portfolio.querySelectorAll<HTMLElement>(".ep-panel")];
  let current = 0;

  const animate = (panel: HTMLElement) => {
    if (scope.reduced()) return;
    panel.classList.remove("ep-enter");
    void panel.offsetWidth;
    panel.classList.add("ep-enter");
  };

  const select = (i: number, run = true) => {
    current = i;
    tabs.forEach((tab, j) => {
      tab.setAttribute("aria-selected", String(i === j));
      tab.tabIndex = i === j ? 0 : -1;
    });
    panels.forEach((panel, j) => {
      panel.hidden = i !== j;
      panel.classList.toggle("is-current", i === j);
      panel.classList.remove("ep-enter");
    });
    if (run) animate(panels[i]);
  };

  tabs.forEach((tab, i) => {
    scope.on(tab, "click", () => select(i));
    scope.on(tab, "keydown", (event: KeyboardEvent) => {
      let next = i;
      if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (i + tabs.length - 1) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
  });

  select(0, false);

  // The first panel's cards rise in when the portfolio first comes into view.
  if (!scope.reduced() && "IntersectionObserver" in window) {
    const seen = scope.observe(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        animate(panels[current]);
      },
      { threshold: 0.2 },
    );
    seen.observe(portfolio);
  }

  // Leave the panels as the page rendered them.
  scope.add(() => {
    select(0, false);
    panels.forEach((panel) => (panel.hidden = false));
  });
}
