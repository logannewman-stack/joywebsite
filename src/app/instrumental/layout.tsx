import type { Viewport } from "next";
import { InstrumentalFooter } from "@/components/instrumental/InstrumentalFooter";
import { InstrumentalHeader } from "@/components/instrumental/InstrumentalHeader";
import "@/styles/instrumental.css";

/** The browser chrome colour the Instrumental design asks for. */
export const viewport: Viewport = { themeColor: "#fafaf7" };

/**
 * Instrumental is a separate brand from Dr. Joy RDH. It sits outside the (site)
 * group, so it gets none of the Dr. Joy shell: its own header, footer, palette
 * and type, all scoped under .ins.
 */
export default function InstrumentalLayout({ children }: LayoutProps<"/instrumental">) {
  return (
    <div className="ins" id="ins-top">
      <a className="ins-skip" href="#ins-main">
        Skip to content
      </a>
      <InstrumentalHeader />
      {children}
      <InstrumentalFooter />
    </div>
  );
}
