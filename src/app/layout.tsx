import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { site } from "@/content/site";
import { HashHistory } from "@/components/site/HashHistory";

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

// Marks the document as scripted before anything paints, so entrances can start hidden
// without a flash, and pages stay fully readable when scripts never run.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: LayoutProps<"/">) {
  // data-scroll-behavior: in-page links glide (base.css), while moving between pages still
  // lands at the top at once.
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        {children}
        <HashHistory />
      </body>
    </html>
  );
}
