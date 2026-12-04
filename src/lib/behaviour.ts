"use client";

import { useEffect } from "react";
import { INTRO_LIFT_EVENT } from "@/components/chrome/events";

/**
 * Page behaviour: the small scripts that drive each page's interactions
 * (steppers, tabs, ribbons, counters, scroll-linked drawings).
 *
 * A page keeps its behaviour in one `init(root, scope)` function. Everything it
 * starts goes through the scope, so leaving the page (or React re-running the
 * effect in development) stops every listener, observer, timer and frame.
 */
export type Scope = {
  /** addEventListener that is removed on dispose. */
  on<T extends EventTarget>(target: T | null | undefined, type: string, handler: (event: never) => void, options?: AddEventListenerOptions | boolean): void;
  /** IntersectionObserver that is disconnected on dispose. */
  observe(callback: IntersectionObserverCallback, options?: IntersectionObserverInit): IntersectionObserver;
  /** setTimeout that is cleared on dispose. Returns the timer id. */
  timeout(fn: () => void, ms: number): number;
  /** setInterval that is cleared on dispose. Returns the timer id. */
  interval(fn: () => void, ms: number): number;
  /** requestAnimationFrame that is cancelled on dispose. Returns the frame id. */
  frame(fn: FrameRequestCallback): number;
  /**
   * Calls `fn` on scroll and resize, at most once per frame, and once now.
   * Use it for anything that follows the scroll position.
   */
  onScroll(fn: () => void): void;
  /** Adds `className` to each element the first time it comes into view. */
  reveal(elements: Iterable<Element>, className?: string, options?: IntersectionObserverInit): void;
  /** Anything else to undo on dispose. */
  add(dispose: () => void): void;
  /** True when the visitor asked for reduced motion. */
  reduced(): boolean;
};

export function createScope(): Scope & { dispose(): void } {
  const disposers: Array<() => void> = [];
  let disposed = false;
  const query = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  const scope: Scope & { dispose(): void } = {
    on(target, type, handler, options) {
      if (!target) return;
      const listener = handler as unknown as EventListener;
      target.addEventListener(type, listener, options);
      disposers.push(() => target.removeEventListener(type, listener, options));
    },
    observe(callback, options) {
      const observer = new IntersectionObserver(callback, options);
      disposers.push(() => observer.disconnect());
      return observer;
    },
    timeout(fn, ms) {
      const id = window.setTimeout(() => {
        if (!disposed) fn();
      }, ms);
      disposers.push(() => window.clearTimeout(id));
      return id;
    },
    interval(fn, ms) {
      const id = window.setInterval(() => {
        if (!disposed) fn();
      }, ms);
      disposers.push(() => window.clearInterval(id));
      return id;
    },
    frame(fn) {
      const id = window.requestAnimationFrame((time) => {
        if (!disposed) fn(time);
      });
      disposers.push(() => window.cancelAnimationFrame(id));
      return id;
    },
    onScroll(fn) {
      let pending = false;
      const run = () => {
        pending = false;
        if (!disposed) fn();
      };
      const request = () => {
        if (pending) return;
        pending = true;
        window.requestAnimationFrame(run);
      };
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);
      disposers.push(() => {
        window.removeEventListener("scroll", request);
        window.removeEventListener("resize", request);
      });
      fn();
    },
    reveal(elements, className = "is-visible", options = { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }) {
      const list = [...elements];
      if (!("IntersectionObserver" in window)) {
        list.forEach((el) => el.classList.add(className));
        return;
      }
      const observer = scope.observe((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(className);
          observer.unobserve(entry.target);
        });
      }, options);
      list.forEach((el) => observer.observe(el));
    },
    add(dispose) {
      disposers.push(dispose);
    },
    reduced() {
      return Boolean(query?.matches);
    },
    dispose() {
      disposed = true;
      while (disposers.length) {
        try {
          disposers.pop()!();
        } catch {
          // A failed cleanup must not stop the rest.
        }
      }
    },
  };
  return scope;
}

export type Init = (root: HTMLElement, scope: Scope) => void;

/**
 * Runs `fn` once the opening curtain has begun to lift, or at once when there
 * is no curtain (moving between pages, reduced motion, Back/Forward, or the
 * curtain is already up and away). Returns a function that cancels the wait.
 */
export function afterIntro(fn: () => void): () => void {
  if (!document.documentElement.classList.contains("intro-hold")) {
    fn();
    return () => {};
  }
  let waiting = true;
  const run = () => {
    if (!waiting) return;
    waiting = false;
    document.removeEventListener(INTRO_LIFT_EVENT, run);
    fn();
  };
  document.addEventListener(INTRO_LIFT_EVENT, run);
  return () => {
    waiting = false;
    document.removeEventListener(INTRO_LIFT_EVENT, run);
  };
}

/**
 * Runs a page's behaviour on its root element (by id) once the page is on
 * screen, and undoes it when the page goes away. On a full page load the
 * opening curtain is up first: the behaviour starts as it lifts, so the
 * page's entrances play in the open rather than unseen under the curtain.
 */
export function useBehaviour(rootId: string, init: Init) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const scope = createScope();
    const cancel = afterIntro(() => init(root, scope));
    return () => {
      cancel();
      scope.dispose();
    };
  }, [rootId, init]);
}
