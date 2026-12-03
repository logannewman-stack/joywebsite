import Link from "next/link";
import type { CSSProperties } from "react";

/** "A career across the profession": the heading on the left, the story on the right. */
export function Story() {
  return (
    <section className="dj-wrap intro" id="story">
      <div className="reveal">
        <span className="dj-label">A CAREER ACROSS THE PROFESSION</span>
        <h2>One perspective. Many ways to make an impact.</h2>
        <div className="accent-rule" />
        <Link className="dj-link" href="/meet-dr-joy">
          MORE ABOUT MY JOURNEY <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="reveal" style={{ "--delay": "150ms" } as CSSProperties}>
        <p>I started in dentistry at 16, at the front desk.</p>
        <p>
          From clinical practice and education to industry advisory work, each experience has shaped how I connect evidence, real-world
          practice, and people.
        </p>
        <p>
          My work has never been about staying in one lane. It has been about making what we know more useful to the people who deliver
          care.
        </p>
      </div>
    </section>
  );
}
