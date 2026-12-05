/**
 * The lists on the Insights page: published articles, book chapters, the
 * featured podcast episode and the podcast appearances. Wording is Dr. Joy's
 * approved copy.
 *
 * Adding a link is a one-line change: give the item an `href`. The item then
 * becomes a real link (opening in a new tab) and its review note ("Link not
 * yet available", "Publication details to confirm", ...) is no longer shown.
 * Without an `href` the item is plain text and keeps its note.
 */

export type Article = {
  title: string;
  /** Publication and date, as approved. */
  meta: string;
  /** Review note added to the meta line while the item has no link. */
  metaNote?: string;
  /** Where the article is published. */
  href?: string;
};

export const articles: Article[] = [
  { title: "Silver Diamine Fluoride for Prevention of Endodontic Treatment in Adults", meta: "Dentaltown · January 2026" },
  { title: "Air Polishing and Piezo Technology", meta: "RDH Magazine · November 2025", metaNote: "Exact title to verify" },
  { title: "Perfectly Placed, Perfectly Sealed", meta: "RDH Magazine · March 2025 · Featured article" },
  { title: "Dentinal Hypersensitivity: Contemporary Solutions for an Age-Old Issue", meta: "Dental Economics · September 2024" },
  { title: "Revolutionizing Dental Care", meta: "Dimensions of Dental Hygiene · April 2024" },
  { title: "Elevating Patient Care While Delivering Customer Satisfaction", meta: "Inside Dental Hygiene · 2023" },
  { title: "Instruments for Success: Using Hand Scalers, Ultrasonics, Handpieces and Lasers in Concert", meta: "Inside Dental Hygiene · 2023" },
  { title: "Seeing It Up Close and Personal: Exploring Magnification in Dentistry", meta: "Inside Dental Hygiene · 2023" },
  { title: "Painless Progress: Innovation in Injections", meta: "Inside Dental Hygiene Master Class · 2023" },
  { title: "Principles and Practices: Navigating Local Anesthesia in Dentistry", meta: "Inside Dental Hygiene Master Class · 2023" },
  { title: "Advancing Careers Through Hands-On Education", meta: "Inside Dental Hygiene · 2023" },
  { title: "Uniting through Diversity", meta: "Journal of Dental Hygiene · April 2021" },
];

export type BookChapter = {
  title: string;
  /** The card's icon, as designed. */
  icon: string;
  /** Year, chapter and publisher, as approved. */
  detail: string;
  /** Review note added to the detail line while the chapter has no link. */
  detailNote?: string;
  /** Where the book or chapter can be found. */
  href?: string;
};

export const bookChapters: BookChapter[] = [
  { title: "Dental Exit Blueprint", icon: "▤", detail: "2026 · Chapter on hygiene and practice value", detailNote: "Publication status to confirm" },
  { title: "Raving Patients Supercharged", icon: "✧", detail: "2026 · “The Reputation Built in the Hygiene Chair”", detailNote: "Status to confirm" },
  { title: "The Full Arch Edge", icon: "◈", detail: "2026 · “The Unprotected Asset”", detailNote: "Status to confirm" },
  { title: "Infection Control in the Dental Office in the Era of COVID-19", icon: "✦", detail: "Springer Nature · 2024 · Chapter three with D. Cartee" },
];

/** The recording that plays on the page. */
export const featuredEpisode = {
  episode: "Profitable Hygiene",
  show: "Nifty Thrifty Dentists",
  date: "January 2026",
  with: "Dr. Glenn Vo",
  format: "Playable video episode",
  /** The player (privacy-enhanced YouTube) and the recording's own page. */
  embed: "https://www.youtube-nocookie.com/embed/n4wiHVzLPgg",
  watch: "https://www.youtube.com/watch?v=n4wiHVzLPgg",
  /** The episode's own cover frame, shown until the visitor presses play. */
  poster: "/media/insights/podcast-profitable-hygiene.jpg",
  playerTitle: "Profitable Hygiene with Dr. Joy Void-Holmes and Dr. Glenn Vo",
};

export type PodcastAppearance = {
  /** Month and year, shown in small capitals. */
  date: string;
  show: string;
  line: string;
  /** The episode's page. */
  href?: string;
  /** The episode that plays in the featured player above. */
  featured?: boolean;
};

export const podcastAppearances: PodcastAppearance[] = [
  { date: "July 2026", show: "The Dental Handoff", line: "With Dr. Kelly Tanner." },
  { date: "July 2026", show: "Tooth or Dare Podcast", line: "Recorded at RDH Under One Roof." },
  { date: "June 2026", show: "Dental Office Rescue Podcast", line: "With Linda Kane." },
  { date: "February 2026", show: "The Dr. Phil Klein Dental Podcast", line: "Viva Learning." },
  {
    date: "January 2026",
    show: "Nifty Thrifty Dentists",
    line: "“Profitable Hygiene,” with Dr. Glenn Vo.",
    href: featuredEpisode.watch,
    featured: true,
  },
  { date: "October 2025", show: "Brush with Britt Podcast", line: "100th episode." },
];
