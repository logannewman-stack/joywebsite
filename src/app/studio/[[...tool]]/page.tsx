import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { NextStudio, metadata as studioMetadata, viewport as studioViewport } from "next-sanity/studio";
import { Suspense } from "react";
import config from "@/lib/cms/sanity.config";
import { sanityConfigured } from "@/lib/cms/env";

/**
 * The Sanity Studio, where Dr. Joy writes blog posts and adds speaking events
 * (src/lib/cms/README.md). Never indexed (also sent as a header, next.config.ts)
 * and not in the sitemap. Until a Sanity project is connected it says so instead.
 */
export const metadata: Metadata = {
  ...studioMetadata,
  title: "Studio",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export const viewport: Viewport = studioViewport;

/**
 * The Studio's addresses (/studio/structure/post/…) are only known on request,
 * and the shared metadata resolves against the address, so the page says
 * plainly that it is rendered on request. Nothing here is worth prerendering.
 */
async function OnRequest() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <Suspense>
        <OnRequest />
      </Suspense>
      {sanityConfigured ? (
        <NextStudio config={config} />
      ) : (
        <main className="studio-off">
          <h1>The content studio isn’t connected yet.</h1>
          <p>
            Blog posts and speaking events are edited here once the Sanity project is set up. Until then the site shows its built-in
            content. Setup steps: src/lib/cms/README.md.
          </p>
        </main>
      )}
    </>
  );
}
