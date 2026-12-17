/**
 * Site-wide settings for the six Dr. Joy RDH pages.
 *
 * The page designs, copy, photography and section order are Dr. Joy's approved
 * files ("FINAL DELIVERY FOR LOGAN — DECEMBER 3, 2026"). Wording changes go to
 * her first.
 */

export const site = {
  name: "Dr. Joy RDH",
  /** Default search and share description (Home's approved meta description). */
  description: "Dr. Joy Void-Holmes: speaker, hands-on educator, clinical strategist, and industry advisor.",
  /** Production address. Canonical URLs, the sitemap and share images use it. */
  url: "https://www.drjoyrdh.com",
  /** Public contact address, as written in the approved designs. */
  email: "info@DrJoyRDH.com",
  /**
   * Review mode. While true, search engines are asked not to index the site.
   * Set to false at launch, once the open items in README.md are closed.
   */
  review: false,
};

/** Every destination that is not one of the six pages, in one place. */
export const links = {
  /**
   * The Instrumental site (practice and DSO consulting, a separate brand).
   * Until its own domain is confirmed it is served from this project at
   * /instrumental; change this one value when the domain is live.
   */
  instrumental: "/instrumental",
  /** Where "Start a Conversation" leads: Home's closing section. */
  contact: "/#contact",
  /** Public profiles, listed for search engines in the structured data. */
  profiles: [
    "https://www.facebook.com/drjoyrdh",
    "https://www.instagram.com/drjoyrdh/",
    "https://www.linkedin.com/in/dr-joy-void-holmes-5092222/",
  ],
};

/** The footer's social links, in the order and with the addresses Dr. Joy gave (December 13). */
export const social = [
  { label: "Facebook", href: "https://www.facebook.com/drjoyrdh" },
  { label: "Instagram", href: "https://www.instagram.com/drjoyrdh/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dr-joy-void-holmes-5092222/" },
];

/** A mailto link to the public address with a subject line. */
export function mailto(subject?: string): string {
  const address = site.email.toLowerCase();
  return subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`;
}

/** Main navigation, in the approved order (Home V9). */
export const nav = [
  { label: "Meet Dr. Joy", href: "/meet-dr-joy" },
  { label: "Speaking", href: "/speaking" },
  { label: "Hands-On Education", href: "/hands-on-education" },
  { label: "Industry Collaborations", href: "/industry-collaborations" },
  { label: "Insights", href: "/insights" },
] as const;

/** The six pages, for the footer and the sitemap. */
export const pages = [{ label: "Home", href: "/" }, ...nav] as const;
