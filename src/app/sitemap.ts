import type { MetadataRoute } from "next";
import { pages, site } from "@/content/site";

/** The six public pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ url: page.href === "/" ? site.url : `${site.url}${page.href}` }));
}
