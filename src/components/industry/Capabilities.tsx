"use client";

import { useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { LineArt } from "./LineArt";

/** The five capabilities: the black bar's names, and Dr. Joy's shorter wording (December 7). */
const CAPABILITIES = [
  {
    art: "develop",
    name: "Develop",
    hint: "Clinical requirements",
    title: "Clinical Product Development & Innovation Advisory",
    text: "I help product teams identify where a proposed feature fits into clinical workflow and what needs to change before development moves forward.",
    deliverables: "Workflow mapping, prototype feedback, and prioritized clinical requirements.",
  },
  {
    art: "position",
    name: "Position",
    hint: "Market relevance",
    title: "Product Positioning & Market Strategy",
    text: "I help companies identify what clinicians value, where a product stands apart, and how to communicate its benefits accurately.",
    deliverables: "Clinician needs analysis, competitive review, and positioning recommendations.",
  },
  {
    art: "introduce",
    name: "Introduce",
    hint: "Launch support",
    title: "Product Commercialization & Launch Support",
    text: "I help companies align clinical education, sales readiness, and professional engagement for a product launch.",
    deliverables: "Clinical launch plan, educator and sales training, and conference activation plans.",
  },
  {
    art: "educate",
    name: "Educate",
    hint: "Clinical protocols",
    title: "Clinical Education & Protocol Development",
    text: "I develop training and practical protocols that show clinicians when and how to use a product appropriately.",
    deliverables: "Continuing education curricula, hands-on training, and clinical protocols.",
  },
  {
    art: "engage",
    name: "Engage",
    hint: "Professional networks",
    title: "KOL Development & Professional Engagement",
    text: "I serve as a clinical key opinion leader and help companies define, recruit for, and support their own advocate programs.",
    deliverables: "Clinical KOL engagements, advocate recruitment support, and educator onboarding.",
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");
const total = pad(CAPABILITIES.length);

/**
 * "Five ways I support innovation", in the horizontal layout (Dr. Joy, December 7: Option B of
 * "Five Capabilities Layout"). The black bar keeps the five names; under it one capability shows
 * at a time, chosen from the bar, with the arrows and the "01 / 05" counter, or on a phone by a
 * swipe. It never advances by itself. Without scripts the five capabilities stand one under the
 * other.
 */
export function Capabilities() {
  const [current, setCurrent] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const show = (index: number) => {
    if (index < 0 || index >= CAPABILITIES.length) return;
    setCurrent(index);
  };

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(t.clientY - start.y) * 1.5) return;
    show(current + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="ic-capabilities" id="capabilities">
      <div className="dj-wrap">
        <span className="dj-label ic-eyebrow reveal">01 / What I do</span>
        <div className="ic-cap-heading">
          <h2 className="reveal">
            Five ways I
            <br />
            support innovation.
          </h2>
          <p className="reveal delay1">
            From the earliest product decisions to education and market introduction, clinical insight helps companies make more informed
            choices.
          </p>
        </div>
        <div className="ic-capability-box reveal">
          <div aria-label="Five connected areas of clinical strategy expertise" className="ic-story" role="group">
            <div className="ic-story-top">
              <span className="ic-story-kicker">THE CONNECTED PERSPECTIVE</span>
              <p>Different entry points. One clinical perspective.</p>
            </div>
            <div className="ic-story-nodes" data-step={current}>
              <span aria-hidden="true" className="ic-story-rail">
                <span className="ic-story-rail-fill" />
              </span>
              {CAPABILITIES.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  className={i === current ? "ic-story-node is-active" : "ic-story-node"}
                  aria-pressed={i === current}
                  aria-controls={`expertise-${i + 1}`}
                  onClick={() => show(i)}
                >
                  <span aria-hidden="true" className="ic-story-dot" />
                  <span className="ic-story-num">{pad(i + 1)}</span>
                  <LineArt name={c.art} />
                  <strong>{c.name}</strong>
                  <small>{c.hint}</small>
                </button>
              ))}
            </div>
            <div className="ic-story-bottom">
              <span className="ic-story-hint">Select a capability to see the details</span>
            </div>
          </div>

          <div className="ic-cap-window" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="ic-cap-track" style={{ "--ic-slide": current } as CSSProperties}>
              {CAPABILITIES.map((c, i) => (
                <article
                  key={c.title}
                  className={i === current ? "ic-cap is-on" : "ic-cap"}
                  id={`expertise-${i + 1}`}
                  aria-hidden={i !== current}
                  inert={i !== current}
                >
                  <span className="ic-cap-index">
                    {pad(i + 1)} / {total}
                  </span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <p className="ic-cap-deliverables">
                      <strong>Example deliverables</strong> {c.deliverables}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="ic-cap-controls">
            <span className="ic-cap-position" role="status">
              {pad(current + 1)} / {total} · {CAPABILITIES[current].name}
            </span>
            <div className="ic-cap-arrows">
              <button type="button" aria-label="Previous capability" aria-disabled={current === 0} onClick={() => show(current - 1)}>
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                aria-label="Next capability"
                aria-disabled={current === CAPABILITIES.length - 1}
                onClick={() => show(current + 1)}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
