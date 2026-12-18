import type { MetadataRoute } from "next";
import { pages, site } from "@/content/site";
import { getPosts } from "@/lib/cms/posts";

/** The six public pages, the page with every post once there are more than three, then every post. The Studio is never listed. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...pages.map((page) => ({ url: page.href === "/" ? site.url : `${site.url}${page.href}` })),
    ...(posts.length > 3 ? [{ url: `${site.url}/insights/all` }] : []),
    ...posts.map((post) => ({ url: `${site.url}/insights/${post.slug}` })),
  ];
}
