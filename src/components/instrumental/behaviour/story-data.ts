/**
 * The four states of the demo dashboard beside the story steps, word for word
 * from the approved design's script. All figures are illustrations.
 */
export type StoryStage = {
  label: string;
  title: string;
  dek: string;
  big: string;
  unit: string;
  /** Three bars: label, value, fill width in percent. */
  rows: [string, string, number][];
  footer: string;
};

export const story: StoryStage[] = [
  {
    label: "01 / HYGIENE VOLUME",
    title: "A full schedule can hide the gap.",
    dek: "The activity numbers most owners already know.",
    big: "120 visits",
    unit: "completed per week / illustration",
    rows: [
      ["Appointments completed", "120", 84],
      ["Open appointment capacity", "18", 26],
      ["Operating costs", "Not shown", 35],
    ],
    footer: "High volume alone cannot establish a strong operating margin.",
  },
  {
    label: "02 / WHAT IS ACTUALLY COLLECTED",
    title: "Production is not collections.",
    dek: "The top-line story changes once adjustments are considered.",
    big: "$1.15M",
    unit: "illustrative annual collections",
    rows: [
      ["Gross production", "$1.32M", 94],
      ["Collection/adjustment effects", "Varies", 60],
      ["Realized collections", "$1.15M", 79],
    ],
    footer: "Collection patterns and payer mix change the value of the same production.",
  },
  {
    label: "03 / THE EXPENSE STORY",
    title: "Responsible spending matters.",
    dek: "The lowest expense is not always the best clinical or business decision.",
    big: "86%",
    unit: "hypothetical operating expense ratio",
    rows: [
      ["Clinical labor and benefits", "Support", 74],
      ["Appropriate instruments and supplies", "Invest", 52],
      ["Department contribution", "14%", 14],
    ],
    footer: "Efficiency means using resources well, not compromising safety, care, or provider effectiveness.",
  },
  {
    label: "04 / WHAT REMAINS",
    title: "More value from the work.",
    dek: "Sustainable collections and necessary expenses must be assessed together.",
    big: "EBITDA",
    unit: "a practice-wide financial lens",
    rows: [
      ["Appropriate care", "Non-negotiable", 80],
      ["Incremental collections", "Analyze", 63],
      ["Incremental operating costs", "Analyze", 58],
    ],
    footer: "Department contribution is not practice EBITDA. Enterprise value also depends on risk, sustainability, and buyer terms.",
  },
];
