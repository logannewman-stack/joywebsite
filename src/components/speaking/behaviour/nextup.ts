import type { Scope } from "@/lib/behaviour";
import { setText } from "./text";

/** How long each event shows before the next moves up. */
const HOLD_MS = 4000;

/**
 * "Next up for Dr. Joy" (NextUp.tsx): with more than one event, each event
 * shows in turn, the current one moving up and out as the next rises in. It
 * holds while the pointer is over the ticket or focus is inside it, and the
 * Pause control stops it until pressed again. The one-at-a-time layout is CSS
 * (html.js, motion welcome); with reduced motion or without scripts every
 * event shows as a still list and this never starts.
 */
export function initNextUp(root: HTMLElement, scope: Scope) {
  const ticket = root.querySelector<HTMLElement>(".nextup-ticket.is-moving");
  if (!ticket || scope.reduced()) return;
  const events = [...ticket.querySelectorAll<HTMLElement>(".nextup-event")];
  const button = root.querySelector<HTMLButtonElement>(".nextup-pause button");
  let current = 0;
  let hovered = false;
  let focused = false;
  let paused = false;

  const show = (i: number) => {
    const previous = current;
    current = (i + events.length) % events.length;
    // The arriving event first waits below the window, so it always rises in (even one that just left at the top).
    events[current].classList.remove("is-out");
    void events[current].offsetWidth;
    events.forEach((event, j) => {
      event.classList.toggle("is-on", j === current);
      event.classList.toggle("is-out", j === previous && j !== current);
    });
  };

  scope.interval(() => {
    if (!hovered && !focused && !paused && !document.hidden) show(current + 1);
  }, HOLD_MS);

  scope.on(ticket, "pointerenter", () => (hovered = true));
  scope.on(ticket, "pointerleave", () => (hovered = false));
  // A keyboard visitor tabbing to an event's link sees that event, held.
  scope.on(ticket, "focusin", (event: FocusEvent) => {
    focused = true;
    const i = events.findIndex((item) => item.contains(event.target as Node));
    if (i >= 0 && i !== current) show(i);
  });
  scope.on(ticket, "focusout", () => (focused = false));

  if (button) {
    const set = (value: boolean) => {
      paused = value;
      ticket.classList.toggle("is-paused", value);
      button.setAttribute("aria-pressed", String(value));
      setText(button, value ? "Resume movement" : "Pause movement");
    };
    scope.on(button, "click", () => set(!paused));
    scope.add(() => set(false));
  }

  scope.add(() => {
    ticket.classList.remove("is-paused");
    events.forEach((event, j) => {
      event.classList.toggle("is-on", j === 0);
      event.classList.remove("is-out");
    });
  });
}
