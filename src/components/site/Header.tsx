"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { links, nav } from "@/content/site";
import { InquiryButton } from "@/components/inquiry/InquiryProvider";
import logo from "@/assets/dr-joy-rdh-logo.png";
import { zoomed } from "@/lib/image-sizes";

/**
 * The one header for all six pages (Home V9, as approved): the script logo,
 * the five page links, Consulting (which leaves for Instrumental) and the
 * black "Start a Conversation" pill. On small screens the links fold into a
 * panel under the bar. "Start a Conversation" opens the inquiry panel.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // A new page closes the menu.
  const [seen, setSeen] = useState(pathname);
  if (seen !== pathname) {
    setSeen(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    // Wider than the menu's breakpoint, the panel is the ordinary row again.
    const wide = window.matchMedia("(min-width: 961px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="dj-header" ref={headerRef}>
      <div className="dj-wrap dj-header-inner">
        <Link className="dj-brand" href="/" aria-label="Dr. Joy RDH Home" onClick={close}>
          <Image src={logo} alt="Dr. Joy RDH" width={304} height={98} sizes={zoomed(152)} loading="eager" fetchPriority="high" />
        </Link>
        <nav aria-label="Main" className={open ? "dj-nav is-open" : "dj-nav"} id="site-nav">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={close}>
              {item.label}
            </Link>
          ))}
          <a href={links.instrumental} onClick={close}>
            Consulting <span aria-hidden="true">↗</span>
          </a>
          {/* Opens the inquiry panel; without scripts it leads to Home's closing section. */}
          <InquiryButton variant="plain" className="dj-pill" href={links.contact} onClick={close}>
            Start a Conversation <span aria-hidden="true">↗</span>
          </InquiryButton>
        </nav>
        <button
          ref={toggleRef}
          aria-controls="site-nav"
          aria-expanded={open}
          className="dj-menu-toggle"
          type="button"
          onClick={() => setOpen((o) => !o)}
        >
          MENU <span aria-hidden="true">{open ? "−" : "＋"}</span>
        </button>
      </div>
    </header>
  );
}
