/**
 * The blog's four categories, as Dr. Joy set them (Insights punch list,
 * December 7, 2026). A post can sit in more than one. Shared by the Studio
 * schema and the site.
 */
export const POST_CATEGORIES = ["Clinical Care", "Education", "The Profession", "Mindset"] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];

/** "Mindset", "Clinical Care and Education", "A, B and C": how a post's categories read on the site. */
export function categoryLine(categories: readonly string[]): string {
  if (categories.length <= 1) return categories[0] ?? "";
  return `${categories.slice(0, -1).join(", ")} and ${categories[categories.length - 1]}`;
}
