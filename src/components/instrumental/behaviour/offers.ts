import type { Scope } from "@/lib/behaviour";

/**
 * How We Work: the three engagement cards are tabs (arrow keys, Home and End move
 * between them) and each shows its panel. Links elsewhere on the page that carry
 * data-offer-jump open the matching engagement on their way to #offers.
 */
export function initOffers(root: HTMLElement, scope: Scope) {
  const tabs = [...root.querySelectorAll<HTMLElement>("[data-offer]")];
  const engagementPanels = [...root.querySelectorAll<HTMLElement>(".engagement-panel")];
  if (!tabs.length) return;

  function chooseOffer(i: number) {
    if (!(i >= 0 && i < tabs.length)) return;
    tabs.forEach((t, j) => {
      const active = j === i;
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
    });
    engagementPanels.forEach((p, j) => {
      p.hidden = j !== i;
    });
  }

  tabs.forEach((t, i) => {
    scope.on(t, "click", () => chooseOffer(i));
    scope.on(t, "keydown", (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const j = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
        chooseOffer(j);
        tabs[j].focus();
      }
    });
  });

  root.querySelectorAll<HTMLElement>("[data-offer-jump]").forEach((link) =>
    scope.on(link, "click", () => {
      chooseOffer(Number(link.dataset.offerJump));
    }),
  );

  chooseOffer(0);
}
