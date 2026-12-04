"use client";

import { useEffect } from "react";

type RouterState = { __NA?: boolean; __PRIVATE_NEXTJS_INTERNALS_TREE?: unknown };

/**
 * Keeps Back working after an in-page link.
 *
 * A plain link to "#section" (the skip link, "View speaking topics", a jump to
 * a page's own section) makes the browser add a history entry with no state.
 * Next.js only restores pages from entries it wrote, so after such a link, a
 * visit to another page and Back, the address changed but the other page
 * stayed on screen.
 *
 * When the hash changes and the new entry has no state, this copies the
 * router's state from the entry the visitor was just on (the same page), so
 * Back and Forward restore it as usual. If a future Next.js changes how it
 * marks its entries, this does nothing and the browser behaves as before.
 */
export function HashHistory() {
  useEffect(() => {
    const own = (state: unknown): state is RouterState => Boolean(state && (state as RouterState).__NA === true);
    let last: RouterState | null = own(window.history.state) ? window.history.state : null;
    const remember = () => {
      if (own(window.history.state)) last = window.history.state;
    };
    const onHashChange = () => {
      if (window.history.state == null && last) {
        window.history.replaceState(
          { __NA: true, __PRIVATE_NEXTJS_INTERNALS_TREE: last.__PRIVATE_NEXTJS_INTERNALS_TREE },
          "",
          window.location.href,
        );
      }
      remember();
    };
    // Clicks run before the browser follows the link: note the current entry's state.
    document.addEventListener("click", remember, true);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", remember);
    return () => {
      document.removeEventListener("click", remember, true);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", remember);
    };
  }, []);
  return null;
}
