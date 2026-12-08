import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, projectId, readToken, sanityConfigured } from "./env";

/**
 * The read client, or null while no Sanity project is connected. Reads go
 * through Sanity's CDN (published content only); Next's own cache
 * ("use cache" + cacheLife in posts.ts and events.ts) decides how often it is asked.
 */
export const sanity: SanityClient | null = sanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: !readToken,
      token: readToken,
      perspective: "published",
    })
  : null;

/** Cache tags, shared by the fetchers and the revalidation webhook. */
export const CMS_TAGS = { post: "cms-posts", event: "cms-events" } as const;

/**
 * How long a page can show what it last read from Sanity before checking
 * again: new or edited posts and events appear within about ten minutes, or at
 * once when the revalidation webhook is set up.
 */
export const CMS_CACHE_LIFE = { stale: 300, revalidate: 600, expire: 86400 } as const;
