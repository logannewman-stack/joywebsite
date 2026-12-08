import type { NextConfig } from "next";
import { links } from "./src/content/site";

type Redirect = { source: string; destination: string; permanent: boolean };

/**
 * The old drjoyrdh.com (WordPress) addresses, each sent to the closest new
 * page. Source: the live site's wp-sitemap.xml (46 URLs, November 2026).
 * Old URLs end in "/": Next first drops the trailing slash, then applies these.
 */
function oldSiteRedirects(): Redirect[] {
  const to = (destination: string, sources: string[]) => sources.map((source) => ({ source, destination, permanent: true }));
  // Consulting moved to Instrumental. Temporary until Instrumental has its own domain.
  const consulting = (source: string): Redirect => ({ source, destination: links.instrumental, permanent: false });
  return [
    ...to("/meet-dr-joy", ["/about"]),
    // Topic and presentation pages, the speaking catalog, inquiry, schedule and meeting-planner pages.
    ...to("/speaking", [
      "/speaking-topics",
      "/speaking-educational-presentations",
      "/speaking-new",
      "/presentation/:slug*",
      "/presentation-type/:slug*",
      "/speaking-inquiry",
      "/speaking/speaking-schedule",
      "/speaking/resources-for-meeting-planners",
      "/download-my-speaking-kit",
      // Files the old meeting-planner page linked (bios, logistics, headshots, the old speaker kit).
      "/wp-content/uploads/2026/04/Dr-Joy-Short-Form-Bio.pdf",
      "/wp-content/uploads/2026/04/Dr-Joy-Long-Form-Bio.pdf",
      "/wp-content/uploads/2026/04/Dr-Joy-Last-Minute-Logistics.docx",
      "/wp-content/uploads/2026/05/Final-Web-Version-J-Void-Holmes-SP.pdf",
      ...["111", "117", "124", "132", "138", "145", "155"].map((n) => `/wp-content/uploads/2026/05/JVH-${n}.jpg`),
    ]),
    // Clinical training for hygienists (P3 certification and workshops, 1:1 instrumentation coaching).
    ...to("/hands-on-education", [
      "/workshops",
      "/workshop-inquiry",
      "/p3-certification",
      "/p3-clinical-methodology",
      "/1-on-1-coaching",
      "/coaching-application",
      "/consulting/for-hygienists-clinical-teams",
      "/p3-waitlist",
    ]),
    // Media, articles and the old blog.
    ...to("/insights", ["/media-events", "/clinical-board-tips"]),
    // Practice and DSO consulting, and the P3 Growth System call.
    consulting("/consulting"),
    consulting("/consulting/:path+"),
    consulting("/p3-hygiene-growth-call"),
    // WordPress leftovers.
    ...to("/", [
      "/homepage",
      "/temp-home",
      "/sample-page",
      "/hello-world",
      "/thank-you",
      "/contact",
      "/privacy-policy-2",
      "/terms-of-service",
      "/category/:slug*",
      "/author/:slug*",
    ]),
  ];
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Photographs are served at 90: at 75 skin goes smooth and lashes and hair lose their edge.
    // Logos and anything else stay at the default 75.
    qualities: [75, 90],
    // 31 days. Replaced photos always get a new filename, so a long cache is safe.
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return oldSiteRedirects();
  },
  async headers() {
    return [
      // The course PDFs still carry the old logo and the speaker packet's page counters ("01 of 15").
      // Keep them out of search results until the final versions are in, then remove this rule.
      { source: "/pdfs/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // The Sanity Studio, where Dr. Joy edits posts and events (src/lib/cms/README.md), is never indexed.
      { source: "/studio/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },    ];
  },
};

export default nextConfig;
