import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { site } from "@/content/site";
import { HashHistory } from "@/components/site/HashHistory";
import { OneVideoAtATime } from "@/components/site/OneVideoAtATime";
import { Curtain } from "@/components/chrome/Curtain";
import { CHROME_HEAD_SCRIPT } from "@/components/chrome/script";
import { enabledProposals, PROPOSALS_HEAD_SCRIPT } from "@/content/proposals";
import "@/styles/curtain.css";

// One family for the whole Dr. Joy RDH site: Inter, with its optical-size axis so large
// headings draw with the display cut and small text with the text cut.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Speaking, Hands-On Education, and Industry Collaborations`, template: `%s | ${site.name}` },
  description: site.description,
  // "./" resolves to each page's own address, so every page gets its own canonical and og:url.
  alternates: { canonical: "./" },
  openGraph: { siteName: site.name, type: "website", locale: "en_US", url: "./" },
  twitter: { card: "summary_large_image" },
  // Review mode is never indexed. Launch (site.review false) lifts this.
  ...(site.review ? { robots: { index: false, follow: false } } : {}),
};

// No themeColor in the viewport export: the theme-color tag is created and kept up to date by the
// opening's scripts (black under the curtain, then the header's white).

export default function RootLayout({ children }: LayoutProps<"/">) {
  // data-scroll-behavior: in-page links glide (base.css), while moving between pages still
  // lands at the top at once. data-proposals: the design proposals that are on
  // (src/content/proposals.ts); absent while none is.
  return (
    <html
      lang="en"
      className={inter.variable}
      data-scroll-behavior="smooth"
      data-proposals={enabledProposals || undefined}
      suppressHydrationWarning
    >
      <head>
        {/* Before anything paints: marks the document as scripted (html.js), so entrances can start
            hidden without a flash and pages stay readable when scripts never run, decides
            whether this load opens with the signature curtain (html.intro), and starts or ends a
            preview of the design proposals (?proposals=on / off). */}
        <script dangerouslySetInnerHTML={{ __html: `${CHROME_HEAD_SCRIPT};${PROPOSALS_HEAD_SCRIPT}` }} />
      </head>
      <body>
        {/* The opening: the signature, written, then the curtain lifts (live site's opening). */}
        <Curtain />
        {children}
        <HashHistory />
        <OneVideoAtATime />
      </body>
    </html>
  );
}
