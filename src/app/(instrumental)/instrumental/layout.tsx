import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import { InstrumentalFooter } from "@/components/instrumental/InstrumentalFooter";
import { InstrumentalHeader } from "@/components/instrumental/InstrumentalHeader";
import "@/styles/instrumental.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "./" },
  // Review mode is never indexed, as for the Dr. Joy RDH pages.
  ...(site.showPlaceholders ? { robots: { index: false, follow: false } } : {}),
};

/** The browser chrome colour the Instrumental design asks for. */
export const viewport: Viewport = { themeColor: "#fafaf7" };

// Marks the document as scripted before anything paints, so entrances can start hidden
// without a flash, and the page stays fully readable when scripts never run.
const JS_FLAG = "document.documentElement.classList.add('js')";

/**
 * Instrumental is a separate brand from Dr. Joy RDH (Dr. Joy's guide, December 3):
 * its own root layout, so it gets none of the Dr. Joy RDH frame (no signature
 * opening, header, footer, fonts or styles), only its own header, footer,
 * palette and type, all scoped under .ins. Moving between the two brands is a
 * full page load.
 */
export default function InstrumentalLayout({ children }: LayoutProps<"/instrumental">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <div className="ins" id="ins-top">
          <a className="ins-skip" href="#ins-main">
            Skip to content
          </a>
          <InstrumentalHeader />
          {children}
          <InstrumentalFooter />
        </div>
      </body>
    </html>
  );
}
