/**
 * Sanity settings, all from environment variables (see .env.example and
 * src/lib/cms/README.md). With none set, the site runs entirely on its local
 * posts in src/content/posts. (Speaking engagements come from a Google Sheet,
 * not Sanity: events.ts.)
 */

/** The Sanity project's id (sanity.io/manage). Public: it is in every Studio request. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";

/** The dataset, normally "production". */
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

/** The Content Lake API version this code was written against (a fixed date, never "today"). */
export const apiVersion = "2026-11-01";

/** True once a Sanity project is connected. Everything else falls back to local content until then. */
export const sanityConfigured = /^[a-z0-9-]+$/.test(projectId);

/**
 * Optional server-only read token. Only needed if the dataset is made private;
 * a public dataset is read without one.
 */
export const readToken = process.env.SANITY_API_READ_TOKEN || undefined;

/** Shared secret for the on-demand revalidation webhook (src/app/api/revalidate/route.ts). */
export const revalidateSecret = process.env.SANITY_REVALIDATE_SECRET || undefined;
