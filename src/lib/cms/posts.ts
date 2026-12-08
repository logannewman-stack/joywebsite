import { cacheLife, cacheTag } from "next/cache";
import type { PortableTextBlock } from "next-sanity";
import { CMS_CACHE_LIFE, CMS_TAGS, sanity } from "./client";
import { POST_CATEGORIES } from "./categories";
import pivot from "@/content/posts/the-pivot-generation.json";
import handsOn from "@/content/posts/why-hygienists-need-hands-on-training.json";
import profession from "@/content/posts/if-you-do-what-i-do-train-the-way-i-did.json";

/**
 * Dr. Joy's blog posts ("Perspectives" on Insights, and /insights/<slug>).
 *
 * She writes them in the Sanity Studio at /studio (src/lib/cms/README.md).
 * Until a Sanity project is connected, the three launch posts in
 * src/content/posts (the same shape as a Sanity `post`, and what
 * `npm run cms:seed` loads into Sanity) are the only source.
 *
 * Posts carry no date on the site: `sortDate` only orders them, newest first.
 */

/** One entry in a post's sources: the citation as written, and the address it links to. */
export type PostSource = { _key: string; text: string; url?: string };

export type Post = {
  slug: string;
  title: string;
  /** The line under the title on the post page. */
  subtitle: string;
  /** The text on the post's card on Insights. */
  excerpt: string;
  categories: string[];
  /** Orders the posts (newest first). Never shown. */
  sortDate: string;
  body: PortableTextBlock[];
  sources: PostSource[];
};

/** What a card on Insights needs. */
export type PostSummary = Pick<Post, "slug" | "title" | "excerpt" | "categories">;

/** A post as stored (Sanity's document shape, which the local JSON files share). */
type StoredPost = Omit<Post, "slug" | "sources"> & { slug: { current: string }; sources?: PostSource[] | null };

const fromStored = (doc: StoredPost): Post => ({
  ...doc,
  slug: doc.slug.current,
  categories: (doc.categories ?? []).filter((c) => (POST_CATEGORIES as readonly string[]).includes(c)),
  body: doc.body ?? [],
  sources: (doc.sources ?? []).filter((s) => s?.text),
});

const newestFirst = (a: Post, b: Post) => b.sortDate.localeCompare(a.sortDate);

/** The launch posts, kept in the repository. */
export const localPosts: Post[] = ([pivot, handsOn, profession] as unknown as StoredPost[]).map(fromStored).sort(newestFirst);

const POST_FIELDS = `title, slug, subtitle, excerpt, categories, sortDate, body, sources`;
const PUBLISHED = `_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))`;

async function fetchPosts(): Promise<Post[] | null> {
  if (!sanity) return null;
  try {
    const docs = await sanity.fetch<StoredPost[]>(`*[${PUBLISHED}] | order(sortDate desc) { ${POST_FIELDS} }`);
    return docs.map(fromStored).sort(newestFirst);
  } catch (error) {
    // A Sanity outage should never take the blog down: show the launch posts instead.
    console.error("Sanity: could not load posts, using the local posts.", error);
    return null;
  }
}

/** Every published post, newest first. */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife(CMS_CACHE_LIFE);
  cacheTag(CMS_TAGS.post);
  return (await fetchPosts()) ?? localPosts;
}

/** The newest posts for the cards on Insights (three at launch). */
export async function getLatestPosts(count = 3): Promise<PostSummary[]> {
  const posts = await getPosts();
  return posts.slice(0, count).map(({ slug, title, excerpt, categories }) => ({ slug, title, excerpt, categories }));
}

/** One post by its address, or null. */
export async function getPost(slug: string): Promise<Post | null> {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}
