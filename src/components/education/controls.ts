import type { Scope } from "@/lib/behaviour";

/**
 * Helpers shared by the page's scripts.
 *
 * Control labels are changed in place (the existing text nodes get new text) so the nodes
 * React rendered stay where they are; every change is put back when the page's behaviour is
 * disposed.
 */

/** The first text node directly inside an element. */
function textNode(el: Element): Text | null {
  return ([...el.childNodes].find((node) => node.nodeType === Node.TEXT_NODE) as Text | undefined) ?? null;
}

/** Sets an element's own text (its first text node), restoring the original on dispose. */
export function textSetter(el: Element, scope: Scope): (text: string) => void {
  const node = textNode(el);
  if (!node) return () => {};
  const original = node.nodeValue;
  scope.add(() => {
    node.nodeValue = original;
  });
  return (text) => {
    node.nodeValue = text;
  };
}

/**
 * For a control written as `Label <span aria-hidden="true">icon</span>`: sets the label and the
 * icon, restoring both on dispose.
 */
export function labelSetter(button: HTMLElement, scope: Scope): (label: string, icon: string) => void {
  const setLabel = textSetter(button, scope);
  const icon = button.querySelector("span[aria-hidden]");
  const setIcon = icon ? textSetter(icon, scope) : () => {};
  return (label, icon) => {
    setLabel(label);
    setIcon(icon);
  };
}

/**
 * A requestAnimationFrame loop that can be started and stopped, for motion that runs for as
 * long as its section is on screen. (scope.frame keeps one disposer per frame, which would
 * pile up over minutes; here the one pending frame is cancelled on dispose.)
 */
export function frameLoop(scope: Scope, tick: (time: number) => void): { start(): void; stop(): void } {
  let id = 0;
  const run = (time: number) => {
    id = window.requestAnimationFrame(run);
    tick(time);
  };
  const stop = () => {
    window.cancelAnimationFrame(id);
    id = 0;
  };
  scope.add(stop);
  return {
    start() {
      if (!id) id = window.requestAnimationFrame(run);
    },
    stop,
  };
}

/** Calls `fn(true/false)` as the element enters and leaves the viewport (at `threshold`). */
export function watchVisibility(scope: Scope, el: Element, threshold: number, fn: (visible: boolean) => void) {
  if (!("IntersectionObserver" in window)) {
    fn(true);
    return;
  }
  scope.observe((entries) => fn(entries[entries.length - 1].isIntersecting), { threshold }).observe(el);
}
