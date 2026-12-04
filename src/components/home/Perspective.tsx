import Image from "next/image";
import type { CSSProperties } from "react";

/** "Why my experience matters": the soft-edged portrait beside the argument. */
export function Perspective() {
  return (
    <section className="perspective" id="perspective">
      <div className="dj-wrap perspective-grid">
        <div className="portrait-aside reveal">
          <div className="perspective-image">
            <Image
              alt="Dr. Joy in a white jacket"
              src="/media/home/dr-joy-white-jacket.jpg"
              width={1850}
              height={1235}
              quality={90}
              sizes="(max-width: 720px) 470px, 570px"
            />
          </div>
        </div>
        <div className="perspective-text reveal" style={{ "--delay": "150ms" } as CSSProperties}>
          <span className="dj-label">WHY MY EXPERIENCE MATTERS</span>
          <h2>Good ideas must work in the real world.</h2>
          <p>
            A clinical recommendation only matters when someone can translate it into excellent care. A new product needs more than a claim.
            A team needs more than a manual.
          </p>
          <p>
            After decades working across the dental profession, I bring a connected perspective to education, industry partnerships, and
            practice systems.
          </p>
          <div className="mini-grid">
            <div className="mini">
              <strong>Patients</strong>
              <span>Care informed by clinical evidence.</span>
            </div>
            <div className="mini">
              <strong>Professionals</strong>
              <span>Practical knowledge and confidence.</span>
            </div>
            <div className="mini">
              <strong>Practices</strong>
              <span>Systems that support consistent care.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
