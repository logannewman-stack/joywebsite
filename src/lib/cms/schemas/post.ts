import { defineArrayMember, defineField, defineType } from "sanity";
import { POST_CATEGORIES } from "../categories";

/**
 * A blog post ("Perspectives" on Insights). Each post gets its own page at
 * drjoyrdh.com/insights/<web address>. The descriptions are written for
 * Dr. Joy: they are what she reads under each field in the Studio.
 */
export const postType = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "The post's title, as it should read on the card and at the top of the post.",
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description:
        'The end of the post\'s address: drjoyrdh.com/insights/… Press "Generate" to make it from the title. Do not change it once the post is published, or old links to it will stop working.',
      options: { source: "title", maxLength: 80 },
      // drjoyrdh.com/insights/all is the page with every post.
      validation: (rule) =>
        rule.required().custom((slug) => (slug?.current === "all" ? 'Please choose another address: "all" is taken by the page with every post.' : true)),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
      description: "The line under the title at the top of the post. Search engines show it too.",
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: "excerpt",
      title: "Text on the card",
      type: "text",
      rows: 2,
      description: "One or two short sentences for the post's card on the Insights page.",
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Tick one or more. A post can sit in more than one category.",
      options: { list: POST_CATEGORIES.map((c) => ({ title: c, value: c })), layout: "grid" },
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: "body",
      title: "Post text",
      type: "array",
      description:
        'The post itself. Use "Section heading" from the style menu for the headings inside the post. Select words and use the link button to add a link. Put the sources in "Sources" below, not here.',
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Section heading", value: "h2" },
            { title: "Smaller heading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet list", value: "bullet" },
            { title: "Numbered list", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "Address",
                    type: "url",
                    description: "The full address, starting with https://",
                    validation: (rule) => rule.required().uri({ scheme: ["http", "https", "mailto"] }),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sources",
      title: "Sources",
      type: "array",
      description: "Shown in small type at the bottom of the post. Add one item per source, in order.",
      of: [
        defineArrayMember({
          name: "source",
          title: "Source",
          type: "object",
          fields: [
            defineField({
              name: "text",
              title: "Citation",
              type: "text",
              rows: 3,
              description: 'The citation as it should read, with its number if you number them (for example "1. Forsetlund L, …"). Leave the web address out of this box.',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "Web address (optional)",
              type: "url",
              description: "Where the source can be read. It is shown after the citation as a link.",
              validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
            }),
          ],
          preview: { select: { title: "text", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "sortDate",
      title: "Sort date",
      type: "datetime",
      description:
        "Never shown on the site. It only sets the order: the newest post comes first, and the Insights page shows the three newest. It fills in by itself; change it only to move a post up or down.",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [{ title: "Newest first", name: "sortDateDesc", by: [{ field: "sortDate", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "subtitle" } },
});
