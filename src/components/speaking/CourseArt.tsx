import { createElement, type CSSProperties } from "react";

/**
 * The line drawings of the course explorer, one per course, as the design
 * draws them (viewBox 0 0 360 220, centred on 180,110). All seven are in the
 * page; the behaviour shows the one for the chosen course, which then draws
 * itself in.
 */
type Shape = [tag: "ellipse" | "path" | "rect" | "circle", attributes: Record<string, string | number>];

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const drawings: Array<() => Shape[]> = [
  // 01 Orbiting ellipses
  () => range(7).map((i) => ["ellipse", { cx: 180, cy: 110, rx: 25 + i * 9, ry: 12 + i * 5, transform: `rotate(${i * 25} 180 110)` }]),
  // 02 Angled strokes
  () => range(7).map((i) => ["path", { d: `M${77 + i * 13} 175 L${133 + i * 12} ${47 + i * 8} L${190 + i * 12} 67` }]),
  // 03 Turning squares
  () =>
    range(4).map((i) => [
      "rect",
      { x: 107 + i * 12, y: 37 + i * 12, width: 146 - i * 24, height: 146 - i * 24, transform: `rotate(${i * 15} 180 110)` },
    ]),
  // 04 A spiral of cells
  () =>
    range(18).map((i) => {
      const a = i * 2.39996;
      const r = 18 + Math.sqrt(i) * 16;
      return ["circle", { cx: 180 + Math.cos(a) * r, cy: 110 + Math.sin(a) * r, r: 8 + (i % 4) * 2 }];
    }),
  // 05 Arches
  () => range(7).map((i) => ["path", { d: `M${75 + i * 10} 166 Q180 ${-14 + i * 25} ${285 - i * 10} 166` }]),
  // 06 A hub and eight nodes
  () =>
    range(8).flatMap((i): Shape[] => {
      const a = (i * Math.PI) / 4;
      const x = 180 + Math.cos(a) * 77;
      const y = 110 + Math.sin(a) * 77;
      return [
        ["path", { d: `M180 110 L${x} ${y}` }],
        ["circle", { cx: x, cy: y, r: 9 }],
      ];
    }),
  // 07 Nested shields
  () =>
    range(5).map((i) => [
      "path",
      {
        d: `M180 ${27 + i * 12} L${265 - i * 13} ${59 + i * 9} V117 Q${265 - i * 13} 163 180 ${194 - i * 12} Q${95 + i * 13} 163 ${95 + i * 13} 117 V${59 + i * 9} Z`,
      },
    ]),
];

export function CourseArt() {
  return (
    <svg aria-hidden="true" className="course-art" viewBox="0 0 360 220">
      <g className="art-grid">
        <path d="M40 110H320M180 20V200" />
        <circle cx="180" cy="110" r="87" />
        <circle cx="180" cy="110" r="65" />
      </g>
      <g className="art-lines">
        {drawings.map((draw, course) => (
          <g className={course === 0 ? "art-shape active" : "art-shape"} key={course}>
            {draw().map(([tag, attributes], index) =>
              createElement(tag, {
                ...attributes,
                key: index,
                className: "art-draw",
                pathLength: 1,
                // Each stroke starts a little after the one before it (the design's 35ms steps, capped at twelve).
                style: { "--delay": `${Math.min(index, 12) * 0.035}s` } as CSSProperties,
              }),
            )}
          </g>
        ))}
      </g>
      <circle className="art-focus" cx="180" cy="110" r="5" />
    </svg>
  );
}
