"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Plays the Signature Finale: once, when the footer first comes into view on
 * each page. Also gives the back-to-top arrow its slight pull toward a mouse.
 * With reduced motion (or no IntersectionObserver) nothing is hidden and
 * nothing plays; the footer is simply there.
 */
export function FooterFinale() {
  const pathname = usePathname();

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;

    footer.classList.remove("sf-played");
    footer.classList.add("sf-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        footer.classList.add("sf-played");
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(footer);
    return () => {
      observer.disconnect();
      footer.classList.remove("sf-ready", "sf-played");
    };
  }, [pathname]);

  useEffect(() => {
    const up = document.querySelector<HTMLElement>("#site-footer .sf-up");
    const circle = up?.querySelector<HTMLElement>(".sf-up-circle");
    if (!up || !circle) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (n: number) => Math.max(-7, Math.min(7, n));
    const onMove = (e: PointerEvent) => {
      if (reduced.matches || e.pointerType === "touch") return;
      const r = up.getBoundingClientRect();
      const x = clamp((e.clientX - r.right + r.width / 4) * 0.12);
      const y = clamp((e.clientY - r.top - r.height / 2) * 0.16);
      circle.style.transform = `translate(${x}px, ${y}px)`;
    };
    const onLeave = () => {
      circle.style.transform = "";
    };
    up.addEventListener("pointermove", onMove);
    up.addEventListener("pointerleave", onLeave);
    return () => {
      up.removeEventListener("pointermove", onMove);
      up.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
