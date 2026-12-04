import type { CSSProperties } from "react";
import { waveLines } from "./content";

/**
 * "Your program should be, too.": the full-width stone band with nine crossing
 * lines. A lighter stroke travels along each line while the band is on screen
 * (each one starts 0.35s into the one before it); the button pauses it.
 */
export function CustomProgram() {
  return (
    <section className="speaker-interlude custom-program" id="custom-program">
      <div className="custom-inner motion-reveal">
        <div className="dj-label dj-label--plain interlude-kicker">EVERY AUDIENCE IS DIFFERENT.</div>
        <h2>Your program should be, too.</h2>
        <svg aria-hidden="true" className="v3-wave" preserveAspectRatio="none" viewBox="0 0 1200 108">
          <g className="wave-base">
            {waveLines.map((d) => (
              <path d={d} key={d} pathLength={1} />
            ))}
          </g>
          <g className="wave-flow">
            {waveLines.map((d, i) => (
              <path d={d} key={d} pathLength={1} style={{ "--d": `${i * -0.35}s` } as CSSProperties} />
            ))}
          </g>
        </svg>
        <div className="custom-phrases">
          <span style={{ "--d": ".3s" } as CSSProperties}>Your audience.</span>
          <span style={{ "--d": ".6s" } as CSSProperties}>Your objectives.</span>
          <span style={{ "--d": ".9s" } as CSSProperties}>Your experience.</span>
        </div>
        <button aria-pressed="false" className="wave-toggle" type="button">
          Pause line animation
        </button>
      </div>
    </section>
  );
}
