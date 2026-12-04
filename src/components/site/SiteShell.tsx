import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/header.css";
import "@/styles/footer.css";

/**
 * The frame every Dr. Joy RDH page sits in: skip link, the one header, the
 * page, the one footer. Instrumental is a separate brand and does not use it.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="dj" id="top">
      <a className="dj-skip" href="#content">
        Skip to content
      </a>
      <Header />
      <div id="content">{children}</div>
      <Footer />
    </div>
  );
}
