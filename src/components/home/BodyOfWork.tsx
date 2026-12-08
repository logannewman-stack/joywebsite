import Image from "next/image";
import type { CSSProperties } from "react";
import { links } from "@/content/site";

/**
 * "Experience with purpose": four figures roll in, lines draw them toward the
 * P3 Growth System at the centre, and the one purpose lands underneath.
 * It plays once when the section comes into view (HomeBehaviour). The lines
 * run above the figures, so they never cross a label at any width.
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
          <a className="dj-link" href={links.instrumental}>
            EXPLORE CONSULTING <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="purpose-shell">
          <div aria-hidden="true" className="purpose-converge">
            <svg preserveAspectRatio="none" viewBox="0 0 1000 170">
              <g fill="none" strokeLinecap="round" strokeWidth="1.4">
                <path d="M96 24 C190 -6 340 -8 445 52" pathLength="1" style={{ "--n": "0" } as CSSProperties} />
                <path d="M288 28 C350 18 400 30 445 70" pathLength="1" style={{ "--n": "1" } as CSSProperties} />
                <path d="M904 24 C810 -6 660 -8 555 52" pathLength="1" style={{ "--n": "2" } as CSSProperties} />
                <path d="M712 28 C650 18 600 30 555 70" pathLength="1" style={{ "--n": "3" } as CSSProperties} />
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
                <Image alt="P3 Growth System logo" src="/media/shared/p3/p3-mark-white.svg" width={200} height={124} unoptimized />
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
      </div>
    </section>
  );
}
