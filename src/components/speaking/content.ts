/**
 * The repeated content of the Speaking page: the seven featured courses, the
 * two ribbons of stages and organizations, and the wave lines of the
 * "Your program should be, too." band. Wording is Dr. Joy's approved copy.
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
