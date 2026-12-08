"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./env";
import { schemaTypes } from "./schemas";

/**
 * The Studio Dr. Joy edits in, served by the site at /studio
 * (src/app/studio/[[...tool]]/page.tsx). Two lists: blog posts and speaking events.
 */
export default defineConfig({
  name: "dr-joy-rdh",
  title: "Dr. Joy RDH",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            S.listItem()
              .title("Blog posts")
              .schemaType("post")
              .child(S.documentTypeList("post").title("Blog posts").defaultOrdering([{ field: "sortDate", direction: "desc" }])),
            S.listItem()
              .title("Speaking events")
              .schemaType("event")
              .child(S.documentTypeList("event").title("Speaking events").defaultOrdering([{ field: "date", direction: "desc" }])),
          ]),
    }),
  ],
  // Joy creates posts and events only; nothing else should appear under "Create".
  document: {
    newDocumentOptions: (prev) => prev.filter((item) => ["post", "event"].includes(item.templateId)),
  },
});
