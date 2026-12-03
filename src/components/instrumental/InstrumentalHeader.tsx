"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { booking } from "./content";

/**
 * Instrumental's own header (not the Dr. Joy RDH one): wordmark, six section
 * links and the emerald booking button. At 850px and below the links fold into
 * a panel under the bar, opened by the toggle, as in the approved design.
 */
export function InstrumentalHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the panel and hands focus back to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Next keeps this page in the document, hidden, after the visitor moves on (React Activity).
  // Close the panel as it hides, so it is not still open when they come back.
  useLayoutEffect(() => () => setOpen(false), []);

  // Choosing any link closes the panel.
  const closeOnLink = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  };

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="wordmark" href="#home" aria-label="Instrumental home">
          INSTRUMENTAL
          <i aria-hidden="true" />
        </a>
        <button
          ref={toggleRef}
          className="nav-toggle"
          id="navToggle"
          type="button"
          aria-expanded={open}
          aria-controls="navLinks"
          aria-label={open ? "Close site navigation" : "Open site navigation"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"} id="navLinks" aria-label="Site navigation" onClick={closeOnLink}>
          <a href="#offers" className="nav-how">
            How We Work
          </a>
          <a href="#opportunity">Opportunity</a>
          <a href="#p3">P3 System</a>
          <a href="#business">Business Value</a>
          <a href="#expertise">Expertise</a>
          <a href="#faq">FAQs</a>
          <a className="btn" href={booking} target="_blank" rel="noopener noreferrer">
            Schedule a Strategy Call <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
