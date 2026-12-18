import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { CMS_TAGS } from "@/lib/cms/client";
import { revalidateSecret } from "@/lib/cms/env";

/**
 * Sanity's webhook calls this when Dr. Joy publishes, changes or deletes a
 * blog post, so the site shows it at once instead of within about ten minutes (src/lib/cms/README.md, "Optional: instant updates").
 *
 * The request must be signed with SANITY_REVALIDATE_SECRET (the webhook's
 * secret in Sanity); anything else is refused. Without the secret set, the
 * route does nothing and the site refreshes on its timer alone.
 */
export async function POST(request: NextRequest) {
  if (!revalidateSecret) return Response.json({ error: "not_configured" }, { status: 503 });
  try {
    // true: wait briefly so the CDN has the new content before the page is rebuilt.
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, revalidateSecret, true);
    if (!isValidSignature) return Response.json({ error: "invalid_signature" }, { status: 401 });
    const type = body?._type;
    // Speaking engagements live in a Google Sheet now (src/lib/cms/events.ts), not in Sanity.
    if (type !== "post") return Response.json({ error: "unknown_type" }, { status: 400 });
    // expire 0: the next visitor gets the new content, not one last stale copy.
    revalidateTag(CMS_TAGS.post, { expire: 0 });
    return Response.json({ revalidated: CMS_TAGS.post });
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
}
