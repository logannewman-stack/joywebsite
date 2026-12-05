import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { zoomed } from "@/lib/image-sizes";

/**
 * "Experience with purpose": four figures roll in, lines draw them toward the
 * P3 Growth System at the centre, and the one purpose lands underneath.
 * It plays once when the section comes into view; "Replay this animation"
 * plays it again (HomeBehaviour).
 */
export function BodyOfWork() {
  return (
    <section className="cred" id="body-of-work">
      <div className="dj-wrap">
        <div className="cred-head reveal">
          <div>
            <span className="dj-label dj-label--on-dark">A BODY OF WORK</span>
            <h2>Experience with purpose.</h2>
          </div>
          <Link className="dj-link" href="/meet-dr-joy">
            DISCOVER THE EXPERIENCE BEHIND THE WORK <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="purpose-shell">
          <div aria-hidden="true" className="purpose-converge">
            <svg preserveAspectRatio="none" viewBox="0 0 1000 170">
              <g fill="none" strokeLinecap="round" strokeWidth="1.4">
                <path d="M105 34 C185 34 250 58 390 84" pathLength="1" style={{ "--n": "0" } as CSSProperties} />
                <path d="M300 148 C350 128 370 115 390 97" pathLength="1" style={{ "--n": "1" } as CSSProperties} />
                <path d="M895 34 C815 34 750 58 610 84" pathLength="1" style={{ "--n": "2" } as CSSProperties} />
                <path d="M700 148 C650 128 630 115 610 97" pathLength="1" style={{ "--n": "3" } as CSSProperties} />
              </g>
            </svg>
          </div>
          <div className="purpose-stats">
            <div className="purpose-stat" style={{ "--n": "0" } as CSSProperties}>
              <strong>
                <span data-count="30">30</span>
                <span className="plus">+</span>
              </strong>
              <p>Years of chairside experience</p>
            </div>
            <div className="purpose-stat" style={{ "--n": "1" } as CSSProperties}>
              <strong>
                <span data-count="10">10</span>
                <span className="plus">+</span>
              </strong>
              <p>Years in dental hygiene education</p>
            </div>
            <div className="purpose-center">
              <div className="purpose-center-badge">
                <Image alt="P3 Growth System logo" src="/media/home/p3-growth-system-logo.png" width={199} height={99} sizes={zoomed(112)} />
              </div>
              <small>Creator of the P3 Growth System</small>
            </div>
            <div className="purpose-stat" style={{ "--n": "2" } as CSSProperties}>
              <strong>
                <span data-count="40">40</span>
                <span className="plus">+</span>
              </strong>
              <p>Published articles and chapters</p>
            </div>
            <div className="purpose-stat" style={{ "--n": "3" } as CSSProperties}>
              <strong>P3</strong>
              <p>Clinical and financial growth system for hygiene</p>
            </div>
          </div>
        </div>
        <div className="purpose-result">
          <span>ONE PURPOSE</span>
          <strong>Better care. Bigger impact.</strong>
        </div>
        <button className="purpose-replay" type="button">
          <span aria-hidden="true">↻</span> Replay this animation
        </button>
      </div>
    </section>
  );
}
