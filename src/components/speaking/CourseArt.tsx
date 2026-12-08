import type { ReactNode } from "react";

/**
 * The course explorer's picture: one icon per course inside a thin circle, as
 * in Dr. Joy's "Course Box Icons" reference. The icons are her seven gold line
 * drawings (64 x 64, in course order), drawn inline so they share the page's
 * gold. All seven are in the page; the behaviour shows the chosen course's.
 */
const icons: ReactNode[] = [
  // 01 GLP-1s in Your Chair: peptide chain
  <g key="1">
    <line x1="10.01" y1="29.26" x2="10.84" y2="28.14" />
    <line x1="14.54" y1="24.26" x2="16.10" y2="23.00" />
    <line x1="20.79" y1="22.06" x2="21.78" y2="22.35" />
    <line x1="27.25" y1="25.89" x2="28.09" y2="26.88" />
    <line x1="31.39" y1="31.14" x2="32.61" y2="32.86" />
    <line x1="35.91" y1="37.12" x2="36.75" y2="38.11" />
    <line x1="42.22" y1="41.65" x2="43.21" y2="41.94" />
    <line x1="47.90" y1="41.00" x2="49.46" y2="39.74" />
    <line x1="53.16" y1="35.86" x2="53.99" y2="34.74" />
    <circle cx="8.00" cy="32.00" r="3.4" />
    <circle cx="12.44" cy="25.96" r="2.7" />
    <circle cx="18.20" cy="21.30" r="2.7" />
    <circle cx="25.04" cy="23.31" r="3.4" />
    <circle cx="29.84" cy="28.93" r="2.7" />
    <circle cx="34.16" cy="35.07" r="2.7" />
    <circle cx="38.96" cy="40.69" r="3.4" />
    <circle cx="45.80" cy="42.70" r="2.7" />
    <circle cx="51.56" cy="38.04" r="2.7" />
    <circle cx="56.00" cy="32.00" r="3.4" />
  </g>,
  // 02 Right Instrument, Right Place, Right Patient: hand instrument
  <g key="2" transform="rotate(45 32 32)">
    <rect x="30" y="20" width="4" height="24" rx="2" />
    <line x1="30" y1="26" x2="34" y2="26" />
    <line x1="30" y1="30" x2="34" y2="30" />
    <line x1="30" y1="34" x2="34" y2="34" />
    <line x1="30" y1="38" x2="34" y2="38" />
    <path d="M32 20 V12 Q32 5 38.5 5.5" />
    <path d="M32 44 V52 Q32 59 25.5 58.5" />
  </g>,
  // 03 Staging, Grading & Getting to Yes: steps
  <g key="3">
    <polyline points="6,56 19,56 19,44 32,44 32,32 45,32 45,20 58,20" />
    <line x1="6" y1="56" x2="58" y2="56" strokeDasharray="1.5 3.5" />
    <circle cx="51.5" cy="12" r="2.4" />
  </g>,
  // 04 The Biofilm Breakthrough: biofilm cluster with a line through it
  <g key="4">
    <circle cx="23" cy="26" r="7.5" />
    <circle cx="38" cy="21" r="5.5" />
    <circle cx="35" cy="39" r="8.5" />
    <circle cx="49" cy="35" r="4.5" />
    <circle cx="19" cy="43" r="4" />
    <circle cx="47" cy="48" r="3" />
    <line x1="8" y1="57" x2="56" y2="8" strokeDasharray="2.5 3.5" />
  </g>,
  // 05 Sensitive Teeth, Sensible Solutions: tooth with a signal
  <g key="5">
    <path
      d="M19 15 C23 11 27 14.5 32 14.5 C37 14.5 41 11 45 15 C50.5 21 47.5 31 45.5 39 C44.5 45 42 53 39.5 46 C38.3 42 36 38.5 32 38.5 C28 38.5 25.7 42 24.5 46 C22 53 19.5 45 18.5 39 C16.5 31 13.5 21 19 15 Z"
      transform="translate(-6 5)"
    />
    <path d="M46 12 a7 7 0 0 1 7 7" />
    <path d="M46 6 a13 13 0 0 1 13 13" />
  </g>,
  // 06 AI in the Hygiene Chair: spark
  <g key="6">
    <path d="M28 16 Q31.04 31.96 47 35 Q31.04 38.04 28 54 Q24.96 38.04 9 35 Q24.96 31.96 28 16 Z" />
    <path d="M49 7 Q50.28 13.72 57 15 Q50.28 16.28 49 23 Q47.72 16.28 41 15 Q47.72 13.72 49 7 Z" />
    <path d="M50 45.5 Q50.72 49.28 54.5 50 Q50.72 50.72 50 54.5 Q49.28 50.72 45.5 50 Q49.28 49.28 50 45.5 Z" />
  </g>,
  // 07 Prep, Protect, Prevent: shield
  <g key="7">
    <path d="M32 7 L51 14 V29 C51 43 42 51.5 32 57 C22 51.5 13 43 13 29 V14 Z" />
    <path d="M23 31 l6.5 6.5 l12.5 -14" />
  </g>,
];

export function CourseArt() {
  return (
    <div aria-hidden="true" className="course-art">
      <svg className="art-ring" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="99" />
        <circle cx="100" cy="100" r="92" />
      </svg>
      {icons.map((icon, course) => (
        <svg className={course === 0 ? "art-icon active" : "art-icon"} key={course} viewBox="0 0 64 64">
          {icon}
        </svg>
      ))}
    </div>
  );
}
