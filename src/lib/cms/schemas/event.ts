import { defineField, defineType } from "sanity";

/**
 * An upcoming speaking event, for "Next up for Dr. Joy" on the Speaking page.
 * Events drop off the site by themselves the day after they end, so there is
 * no need to delete old ones.
 */
export const eventType = defineType({
  name: "event",
  title: "Speaking event",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Event name",
      type: "string",
      description: 'The event or meeting, as it should read on the site, e.g. "ORCAA Global Full Arch Symposium".',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      description: "The day you speak, or the first day of a multi-day event.",
      options: { dateFormat: "MMMM D, YYYY" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "Last day (optional)",
      type: "date",
      description: "Only for events that run over several days. Leave empty for a one-day event.",
      options: { dateFormat: "MMMM D, YYYY" },
      validation: (rule) =>
        rule.custom((endDate, context) => {
          const start = (context.document as { date?: string } | undefined)?.date;
          if (!endDate || !start) return true;
          return endDate >= start ? true : "The last day can't be before the first day.";
        }),
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
      description: 'As it should read, e.g. "Las Vegas, NV".',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "url",
      title: "Event web page (optional)",
      type: "url",
      description: "A link to the event's own page, if there is one. It opens in a new tab.",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
  ],
  orderings: [{ title: "Date, soonest first", name: "dateAsc", by: [{ field: "date", direction: "asc" }] }],
  preview: {
    select: { title: "name", date: "date", city: "city" },
    prepare: ({ title, date, city }) => ({ title, subtitle: [date, city].filter(Boolean).join(" · ") }),
  },
});
