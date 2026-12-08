/**
 * The lists on the Insights page: published articles, book contributions, the
 * featured podcast episode and the podcast appearances. Wording and links are
 * Dr. Joy's (approved copy, and her Insights punch list of December 7, 2026).
 *
 * An item with an `href` is a real link (opening in a new tab); one without is
 * plain text.
 */

export type Article = {
  title: string;
  /** Publication and date, as approved. */
  meta: string;
  /** Where the article is published. */
  href?: string;
  /** The link's label, when it is not "Read the article" (Dr. Joy: label the CE course as one). */
  linkLabel?: string;
};

/** "Selected Articles", in Dr. Joy's order (December 7). */
export const articles: Article[] = [
  {
    title: "Silver Diamine Fluoride in Adult Dentistry",
    meta: "Dentaltown · January 2026",
    href: "https://www.dentaltown.com/magazine/article/9824/silver-diamine-fluoride-in-adult-dentistry",
  },
  {
    title: "Perfectly Placed, Perfectly Sealed: 10 Best Practices in Dental Sealant Application",
    meta: "RDH Magazine · March 2025",
    href: "https://www.rdhmag.com/patient-care/sealants/article/55260486/perfectly-placed-perfectly-sealed-10-best-practices-in-dental-sealant-application",
  },
  {
    title: "Dentinal Hypersensitivity: Contemporary Solutions for an Age-Old Issue",
    meta: "Dental Economics · September 2024",
    href: "https://www.dentaleconomics.com/practice/article/55130049/dentinal-hypersensitivity-contemporary-solutions-for-an-age-old-issue",
  },
  {
    title: "Revolutionizing Dental Care",
    meta: "Dimensions of Dental Hygiene · April 2024",
    href: "https://dimensionsofdentalhygiene.com/article/revolutionizing-dental-care/",
  },
  {
    title: "Elevating Patient Care While Delivering Customer Satisfaction",
    meta: "Inside Dental Hygiene · 2023",
    href: "https://insidedentalhygiene.com/2023/02/elevating-patient-care-while-delivering-customer-satisfaction/",
  },
  {
    title: "Instruments for Success: Using Hand Scalers, Ultrasonics, Handpieces and Lasers in Concert",
    meta: "Inside Dental Hygiene · 2023",
    href: "https://insidedentalhygiene.com/2023/02/instruments-for-success/",
  },
  {
    title: "Seeing It Up Close and Personal: Exploring Magnification in Dentistry",
    meta: "Inside Dental Hygiene · 2023",
    href: "https://insidedentalhygiene.com/2023/06/seeing-it-up-close-and-personal/",
  },
  {
    title: "Principles and Practices: Navigating Local Anesthesia in Dentistry",
    meta: "Inside Dental Hygiene Master Class · 2023",
    href: "https://cdeworld.com/courses/5412-principles-and-practices-navigating-local-anesthesia-in-dentistry",
    linkLabel: "CE course",
  },
  {
    title: "Advancing Careers Through Hands-On Education",
    meta: "Inside Dental Hygiene · 2023",
    href: "https://insidedentalhygiene.com/2023/02/advancing-careers-through-hands-on-education/",
  },
  {
    title: "Uniting through Diversity",
    meta: "Journal of Dental Hygiene · April 2021",
    href: "https://jdh.adha.org/content/jdenthyg/95/2/4.full.pdf",
  },
];

export type BookContribution = {
  /** The book's title. */
  title: string;
  /** The book's author or editor, where Dr. Joy gives one ("by Dr. Len Tau"). */
  by?: string;
  /** The card's icon, as designed. */
  icon: string;
  /** Where the book stands: released, forthcoming, publisher and year. */
  status: string;
  /** Dr. Joy's contribution to it. */
  contribution: string;
  /** The book's (or chapter's) page. */
  href?: string;
  /** The link's label. */
  linkLabel?: string;
};

/** "Book contributions", in Dr. Joy's order (December 7). */
export const bookContributions: BookContribution[] = [
  {
    title: "The Dental Exit Blueprint: The 13 EBITDA Levers That Drive Maximum Value",
    icon: "▤",
    status: "Released July 2026",
    contribution: "Chapter on hygiene and practice value",
    href: "https://michaelnjodds.com/resources/dental-exit-blueprint",
    linkLabel: "Book page",
  },
  {
    title: "Raving Patients Supercharged: Be Seen, Be Trusted, Be Chosen",
    by: "by Dr. Len Tau",
    icon: "✧",
    status: "2026",
    contribution: "“The Reputation Built in the Hygiene Chair”",
    href: "https://drlentau.com/books/",
    linkLabel: "Book page",
  },
  {
    title: "The Full Arch Edge: Capture, Convert, and Close",
    by: "by Greg Essenmacher",
    icon: "◈",
    status: "Forthcoming, January 2027",
    contribution: "“The Unprotected Asset: Hygiene and the Maintenance of the Full Arch Patient”",
  },
  {
    title: "Infection Control in the Dental Office in the Era of COVID-19",
    icon: "✦",
    status: "Springer, 2024",
    contribution:
      "Chapter 3, “Overview of Infectious Diseases of Concern to Dental Practitioners: Blood-Borne and Related Pathogens,” with Deborah Cartee",
    href: "https://link.springer.com/chapter/10.1007/978-3-031-64611-9_3",
    linkLabel: "Chapter page",
  },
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

/** The quote under "Stay for the conversation.", from the featured episode, with its moment in the recording. */
export const podcastQuote = {
  text: "Sometimes compensation to a hygienist doesn’t always have to be a dollar amount. Sometimes it’s investing in education.",
  by: "Dr. Joy Void-Holmes",
  source: "Profitable Hygiene, 14:14",
  href: "https://www.youtube.com/watch?v=n4wiHVzLPgg&t=854s",
};

export type PodcastAppearance = {
  /** Month and year, shown in small capitals. */
  date: string;
  show: string;
  /** The episode's title. */
  episode: string;
  /** The episode's page. */
  href: string;
};

/**
 * The nine appearances, in Dr. Joy's order: close to newest first, with two
 * moved so the three Dr. Phil Klein episodes never sit side by side (three
 * rows of three). The featured episode (Nifty Thrifty Dentists) plays above
 * and is not repeated here.
 */
export const podcastAppearances: PodcastAppearance[] = [
  {
    date: "August 2026",
    show: "The Dental Handoff, with Dr. Kelly Tanner",
    episode: "AI, Biofilm, and the Business of Dental Hygiene",
    href: "https://www.iheart.com/podcast/269-the-dental-handoff-93453228/episode/episode-215-ai-biofilm-and-340290414/",
  },
  {
    date: "June 2026",
    show: "Dental Office Rescue Podcast, with Linda Kane",
    episode: "Turning Dental Hygiene Into a Practice Growth Engine",
    href: "https://www.dentalofficerescue.com/podcasts/dr-joy-void-holmes-on-turning-dental-hygiene-into-a-practice-growth-engine",
  },
  {
    date: "February 2026",
    show: "The Dr. Phil Klein Dental Podcast, Viva Learning",
    episode: "The Prevention Paradigm: Why Dentistry’s Future Starts Before Disease Begins",
    href: "https://vivalearning.com/dental-podcasts/prevention-paradigm",
  },
  {
    date: "March 2026",
    show: "10 Dent Micro Podcast, with Michael McCarthy and Matthew Petchel",
    episode: "How Humility and Authenticity Boost Confidence & Professional Growth",
    href: "https://podcasts.apple.com/us/podcast/how-humility-and-authenticity-boost-confidence/id1826650021?i=1000754853491",
  },
  {
    date: "January 2026",
    show: "Don’t Sleep With the Enemy, with Ashley Snow and Jason Gerasimovich",
    episode: "Podcast #6, with guest Dr. Joy Void-Holmes",
    href: "https://podcasts.apple.com/gb/podcast/dont-sleep-with-the-enemy-podcast-with-our-hosts/id1855636483?i=1000743430088",
  },
  {
    date: "October 2025",
    show: "Brush with Britt Podcast",
    episode: "A Celebration of 100 Episodes and the Hygienists Who Inspire Me",
    href: "https://podcasts.apple.com/us/podcast/100-a-celebration-of-100-episodes-and/id1533784610?i=1000734497249",
  },
  {
    date: "May 2023",
    show: "The Dr. Phil Klein Dental Podcast, Viva Learning",
    episode: "Caries and Nutrition: Chairside Conversations",
    href: "https://vivalearning.com/dental-podcasts/caries-and-nutrition-chairside-conversations",
  },
  {
    date: "May 2024",
    show: "Henry Schein ScheinChats, with Stanley Bergman",
    episode: "Video interview with Stanley Bergman",
    href: "https://www.linkedin.com/posts/stanbergman_scheinchats-activity-7198673527137280001-zwuh",
  },
  {
    date: "August 2021",
    show: "The Dr. Phil Klein Dental Podcast, Viva Learning",
    episode: "The Joy of Placing Sealants: A Tried-and-true Preventive Treatment",
    href: "https://www.vivalearning.com/dental-podcasts/the-joy-of-placing-sealants-a-tried-and-true-preventive-treatment",
  },
];
