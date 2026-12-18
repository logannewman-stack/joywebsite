/**
 * The repeated content of the Speaking page: the seven featured courses, the
 * speaker reel, the meeting planner resources, the two ribbons of stages and
 * organizations, and the wave lines of the "Your program should be, too."
 * band. Wording is Dr. Joy's approved copy.
 */

export type Course = {
  title: string;
  description: string;
  /** Course outline (PDF in /public/pdfs). Null where details are on request. */
  pdf: string | null;
};

export const courses: Course[] = [
  {
    title: "GLP-1s in Your Chair",
    description: "Oral findings linked to these medications, patient risk, and preventive care.",
    pdf: "/pdfs/glp-1s-in-your-chair.pdf",
  },
  {
    title: "Right Instrument, Right Place, Right Patient",
    description: "Instrument selection, technique, and clinical decision-making in periodontal care.",
    pdf: "/pdfs/right-instrument-right-place-right-patient.pdf",
  },
  {
    title: "Staging, Grading & Getting to Yes",
    description: "Applying periodontal classification to diagnosis, treatment recommendations, and patient communication.",
    pdf: "/pdfs/staging-grading-getting-to-yes.pdf",
  },
  {
    title: "The Biofilm Breakthrough",
    description: "How biofilm behaves and how to disrupt it.",
    pdf: "/pdfs/the-biofilm-breakthrough.pdf",
  },
  {
    title: "Sensitive Teeth, Sensible Solutions",
    description: "Assessment and management of dentinal hypersensitivity.",
    pdf: "/pdfs/sensitive-teeth-sensible-solutions.pdf",
  },
  {
    title: "AI in the Hygiene Chair",
    description: "Where artificial intelligence supports clinical assessment, documentation, and patient communication.",
    pdf: "/pdfs/ai-in-the-hygiene-chair.pdf",
  },
  {
    title: "Prep, Protect, Prevent",
    description: "Infection control principles, clinical safety, and effective protocols for dental teams.",
    pdf: null,
  },
];

/**
 * THE SPEAKER REEL: the one setting for "Watch Dr. Joy in action".
 *
 * While it is null the section shows its stage photograph and heading only:
 * no play button and no "Watch speaker reel" label. When Dr. Joy sends the
 * reel, put the files in /public/media/speaking/ and fill this in; the play
 * button and label appear, and the reel plays on the page with captions:
 *
 *   export const speakerReel: SpeakerReel | null = {
 *     src: "/media/speaking/speaker-reel.mp4",
 *     poster: "/media/speaking/speaker-reel-poster.jpg",
 *     captions: "/media/speaking/speaker-reel.en.vtt",
 *     duration: "1:45",
 *   };
 */
export type SpeakerReel = {
  /** The video (MP4, H.264 and AAC, for every browser). */
  src: string;
  /** The still shown before it plays (JPG, 16:9). */
  poster: string;
  /** English captions (WebVTT). */
  captions: string;
  /** Running time, as shown beside "Watch speaker reel", e.g. "1:45". */
  duration: string;
};

/**
 * A 2:04 highlight cut from the full session recording Dr. Joy sent
 * ("Dr. Joy Speaker Reel.mp4", 78 minutes, December 17, 2026).
 */
export const speakerReel: SpeakerReel | null = {
  src: "/media/speaking/speaker-reel.mp4",
  poster: "/media/speaking/speaker-reel-poster.jpg",
  captions: "/media/speaking/speaker-reel.en.vtt",
  duration: "2:04",
};

/** A file a meeting planner can take straight from the page. */
export type ResourceFile = {
  /** Its address under /public, e.g. "/media/speaking/resources/dr-joy-biography.pdf". */
  href: string;
  /** Shown beside the link: "PDF", "ZIP", "DOCX", "JPG". */
  type: string;
  /** Shown beside the link, e.g. "240 KB" or "18 MB". */
  size: string;
  /** In a group of files: this file's own name. */
  label?: string;
};

/** The course and keynote outlines in /public/pdfs (one page each), in the order the page shows them. */
const courseOutlines: ResourceFile[] = [
  { label: "GLP-1s in Your Chair", href: "/pdfs/glp-1s-in-your-chair.pdf", type: "PDF", size: "233 KB" },
  { label: "Right Instrument, Right Place, Right Patient", href: "/pdfs/right-instrument-right-place-right-patient.pdf", type: "PDF", size: "265 KB" },
  { label: "Staging, Grading & Getting to Yes", href: "/pdfs/staging-grading-getting-to-yes.pdf", type: "PDF", size: "266 KB" },
  { label: "The Biofilm Breakthrough", href: "/pdfs/the-biofilm-breakthrough.pdf", type: "PDF", size: "261 KB" },
  { label: "Sensitive Teeth, Sensible Solutions", href: "/pdfs/sensitive-teeth-sensible-solutions.pdf", type: "PDF", size: "229 KB" },
  { label: "AI in the Hygiene Chair", href: "/pdfs/ai-in-the-hygiene-chair.pdf", type: "PDF", size: "254 KB" },
  { label: "The Business of Hygiene", href: "/pdfs/the-business-of-hygiene.pdf", type: "PDF", size: "220 KB" },
  { label: "Caregiver. Strategist. Owner.", href: "/pdfs/caregiver-strategist-owner.pdf", type: "PDF", size: "247 KB" },
  { label: "The Power of the Hygiene Hour", href: "/pdfs/the-power-of-the-hygiene-hour.pdf", type: "PDF", size: "247 KB" },
  { label: "Boundaries, Burnout, and Breakthrough", href: "/pdfs/boundaries-burnout-and-breakthrough.pdf", type: "PDF", size: "361 KB" },
];

/**
 * MEETING PLANNER DOWNLOAD LINKS: every link in the Meeting Planner Resources
 * list, in one place. The files come from Dr. Joy's "Dr. Joy RDH — Meeting
 * Planner Resources" Drive folder. The PDFs are served from /public/pdfs (a
 * "/pdfs/…" link downloads); the headshots link opens her Drive folder in a
 * new tab. To swap a file, replace the PDF in /public/pdfs under the same
 * name. A value set to null makes its label email Dr. Joy for that item.
 */
export const plannerLinks: Record<
  "bioLong" | "bioShort" | "headshots" | "speakerIntroduction" | "avRequirements" | "roomSetup" | "eventLogistics",
  string | null
> = {
  /** 01 Professional biography: the long bio. */
  bioLong: "/pdfs/dr-joy-void-holmes-biography-long.pdf",
  /** 01 Professional biography: the short bio. */
  bioShort: "/pdfs/dr-joy-void-holmes-biography-short.pdf",
  /** 02 Headshots: the folder of 10 photos (Drive: 04 — Approved Photography / Professional Headshots). */
  headshots: "https://drive.google.com/drive/folders/1QtGP_-TMmRwvm7ZPsDFZcx0tqfSA4hut",
  /** 03 Speaker introduction: one-page PDF. */
  speakerIntroduction: "/pdfs/dr-joy-void-holmes-speaker-introduction.pdf",
  /** 05 AV requirements: PDF. */
  avRequirements: "/pdfs/dr-joy-void-holmes-av-requirements.pdf",
  /** 06 Room setup information: PDF, "P3 Workshop Room Setup". */
  roomSetup: "/pdfs/dr-joy-void-holmes-p3-workshop-room-setup.pdf",
  /** 08 Event logistics: PDF. */
  eventLogistics: "/pdfs/dr-joy-void-holmes-event-logistics.pdf",
};

/** The speaker packet, sent to whoever fills in the "Get the speaker packet" form. */
export const speakerPacket = {
  href: "/pdfs/dr-joy-void-holmes-speaker-packet-2027.pdf",
  name: "Dr. Joy Void-Holmes Speaker Packet 2027",
  type: "PDF",
  size: "3.9 MB",
};

/** One link on a resource row: its label, and where it goes (null until the file arrives: the label then emails Dr. Joy for it). */
export type ResourceLink = { label: string; href: string | null; /** Read after the label, e.g. "long biography". */ name?: string };

/**
 * Meeting Planner Resources, in the order the page lists them. A row has
 * `links` (shown as links once their address is set), `files` (the course
 * descriptions, a group of downloads) or `request` (the speaker packet form).
 */
export type PlannerResource = {
  title: string;
  /** A line under the title. */
  note?: string;
  links?: ResourceLink[];
  /** Several files under one title (the course descriptions). */
  files?: ResourceFile[];
  /** Opens the speaker packet form. */
  request?: boolean;
};

export const plannerResources: PlannerResource[] = [
  {
    title: "Professional biography",
    links: [
      { label: "Long", href: plannerLinks.bioLong, name: "long biography" },
      { label: "Short", href: plannerLinks.bioShort, name: "short biography" },
    ],
  },
  { title: "Headshots", links: [{ label: "10 photos", href: plannerLinks.headshots, name: "headshots folder" }] },
  { title: "Speaker introduction", links: [{ label: "Download", href: plannerLinks.speakerIntroduction, name: "speaker introduction" }] },
  { title: "Course descriptions", files: courseOutlines },
  { title: "AV requirements", links: [{ label: "Download", href: plannerLinks.avRequirements, name: "AV requirements" }] },
  { title: "Room setup information", links: [{ label: "Download", href: plannerLinks.roomSetup, name: "room setup information" }] },
  { title: "Speaker packet", request: true },
  {
    title: "Event logistics",
    note: "For confirmed events. Name spelling, introduction, timing, handouts, and recording policy.",
    links: [{ label: "Download", href: plannerLinks.eventLogistics, name: "event logistics" }],
  },
];

/** Where Dr. Joy has spoken: the upper ribbon and the lower ribbon. */
export const stageRibbons: string[][] = [
  [
    "Greater New York Dental Meeting",
    "RDH Under One Roof",
    "Canadian Dental Hygienists’ Association",
    "Pacific Dental Conference",
    "Star of the North",
    "Colgate Oral Health Network",
    "American Association of Dental Consultants",
    "California Dental Association",
    "Henry Schein Thrive Live",
    "Rocky Mountain Dental Convention",
    "Virginia Dental Hygienists’ Association",
    "Wisconsin Dental Hygienists’ Association",
  ],
  [
    "Chicago Midwinter",
    "American Dental Hygienists’ Association",
    "National Dental Hygienists’ Association",
    "Mid Continent Dental Congress",
    "Dentsply Sirona World",
    "Viva Learning",
    "Association for Dental Safety (formerly OSAP)",
    "Connecticut State Dental Association",
    "Ontario Dental Association",
    "Victoria and District Dental Society",
    "Western Society of Periodontology",
  ],
];

/** The nine crossing lines of the wave (SVG path data, viewBox 0 0 1200 108). */
export const waveLines: string[] = [
  "M-12 14 C220 14 380 35.4 600 48.4 S980 94 1212 94",
  "M-12 24 C220 24 380 36.8 600 49.8 S980 84 1212 84",
  "M-12 34 C220 34 380 38.2 600 51.2 S980 74 1212 74",
  "M-12 44 C220 44 380 39.6 600 52.6 S980 64 1212 64",
  "M-12 54 C220 54 380 41.0 600 54.0 S980 54 1212 54",
  "M-12 64 C220 64 380 42.4 600 55.4 S980 44 1212 44",
  "M-12 74 C220 74 380 43.8 600 56.8 S980 34 1212 34",
  "M-12 84 C220 84 380 45.2 600 58.2 S980 24 1212 24",
  "M-12 94 C220 94 380 46.6 600 59.6 S980 14 1212 14",
];
