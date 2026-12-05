/**
 * Image `sizes` for the large-monitor zoom.
 *
 * From 1920px wide the whole page is zoomed in steps (base.css), so an image
 * that stops growing at, say, 539 CSS pixels is drawn 1,078 pixels wide on a
 * 3840 monitor. A px length in `sizes` knows nothing about the zoom, so the
 * browser would load a file half as wide as it needs and the photo looks soft.
 *
 *   zoomed(539, "(max-width: 720px) 384px, (max-width: 980px) 476px")
 *
 * returns the zoom steps first, then the smaller screens, then the cap.
 * vw lengths need none of this: they already follow the screen.
 *
 * Keep the steps in step with the zoom media queries in src/styles/base.css.
 */
const zoomSteps: ReadonlyArray<readonly [minWidth: number, zoom: number]> = [
  [3400, 1.75],
  [3000, 1.5],
  [2560, 1.32],
  [2240, 1.2],
  [1920, 1.1],
];

export function zoomed(cap: number, smaller?: string): string {
  const large = zoomSteps.map(([minWidth, zoom]) => `(min-width: ${minWidth}px) ${Math.ceil(cap * zoom)}px`);
  return [...large, ...(smaller ? [smaller] : []), `${cap}px`].join(", ");
}
