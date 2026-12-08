import type { MetadataRoute } from "next";
import { pages, site } from "@/content/site";
import { getPosts } from "@/lib/cms/posts";

/** The six public pages, then every blog post (/insights/<slug>). The Studio is never listed. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...pages.map((page) => ({ url: page.href === "/" ? site.url : `${site.url}${page.href}` })),
    ...posts.map((post) => ({ url: `${site.url}/insights/${post.slug}` })),
  ];
}
