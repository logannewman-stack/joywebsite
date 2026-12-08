"use client";

import { useRef, useState, type TouchEvent } from "react";

/**
 * ============================================================================
 *  THE DENTISTS' VIDEOS
 *  The files below are small copies taken from Dr. Joy's preview ("What
 *  Dentists Say Preview", December 7). When the full-size originals are
 *  uploaded, replace `video` and `poster` here (same names keep the code as it
 *  is). `captions` takes an English WebVTT file (e.g.
 *  "/media/education/dentist-tyler-brady.en.vtt"); while it is null the video
 *  plays without captions.
 * ============================================================================
 */
const DENTISTS = [
  {
    name: "Dr. Tyler Brady",
    // Dr. Joy's quote; the closing words carry the thin gold underline.
    quote: "If any dentists are thinking how can they improve their hygiene program?",
    close: "I strongly recommend you come to this course.",
    tags: ["Dentist", "Attended with his hygiene team"],
    tab: "On bringing the whole team",
    video: "/media/education/dentist-tyler-brady.mp4",
    poster: "/media/education/dentist-tyler-brady-poster.jpg",
    captions: null as string | null,
    length: "0:52",
    /** Filmed upright. */
    shape: "upright",
  },
  {
    name: "Dr. Laura Muhammad",
    quote: "This is the second P3 workshop I’ve attended …",
    close: "I look forward to many more.",
    tags: ["Dentist, Washington, DC", "More than 35 years in practice", "Second P3 workshop"],
    tab: "On coming back a second time",
    video: "/media/education/dentist-laura-muhammad.mp4",
    poster: "/media/education/dentist-laura-muhammad-poster.jpg",
    captions: null as string | null,
    length: "0:58",
    /** Filmed wide. */
    shape: "wide",
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "What dentists say." (Dr. Joy, December 7): directly under the participants' voices, on white
 * in a thin gold outline with a heavier gold line across the top (it draws in as the block comes
 * into view; EducationBehaviour). One dentist at a time, the quote on the left and the video on
 * the right in its own shape. The arrows, the "01 / 02" counter and the name tabs switch between
 * them; on a phone a swipe does too. Nothing advances by itself, and a playing video pauses when
 * the visitor switches. Without scripts both dentists are shown, one under the other.
 */
export function EducationDentists() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = (index: number, dir?: "next" | "prev") => {
    const next = (index + DENTISTS.length) % DENTISTS.length;
    if (next === current) return;
    videos.current.forEach((video) => video?.pause());
    setDirection(dir ?? (next > current ? "next" : "prev"));
    setCurrent(next);
  };

  // A horizontal swipe on a phone moves to the other dentist; not one that starts on the video's own controls.
  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    const video = (e.target as Element).closest("video");
    if (video && t.clientY > video.getBoundingClientRect().bottom - 56) {
      touch.current = null;
      return;
    }
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(t.clientY - start.y) * 1.5) return;
    if (dx < 0) go(current + 1, "next");
    else go(current - 1, "prev");
  };

  return (
    <section className="dent" id="dentists" aria-labelledby="dent-title">
      <div className="dj-wrap">
        <div className="dent-box">
          <div className="dent-head">
            <div>
              <span className="dj-label">Voices of P3</span>
              <h2 id="dent-title">What dentists say.</h2>
              <p className="dent-sub">Dentists who came to P3, in their own words.</p>
            </div>
            <div className="dent-nav">
              <button type="button" className="dent-arrow" aria-label="Previous dentist" onClick={() => go(current - 1, "prev")}>
                <span aria-hidden="true">←</span>
              </button>
              <span className="dent-count" aria-live="polite" aria-atomic="true">
                {pad(current + 1)} / {pad(DENTISTS.length)}
              </span>
              <button type="button" className="dent-arrow" aria-label="Next dentist" onClick={() => go(current + 1, "next")}>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="dent-stage" data-dir={direction} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {DENTISTS.map((d, i) => (
              <div
                key={d.name}
                className={`dent-slide dent-slide--${d.shape}${i === current ? " is-on" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${pad(i + 1)} of ${pad(DENTISTS.length)}: ${d.name}`}
              >
                <figure className="dent-quote">
                  <div aria-hidden="true" className="dent-mark">
                    “
                  </div>
                  <blockquote>
                    {d.quote} <span className="dent-close">{d.close}</span>
                  </blockquote>
                  <figcaption className="dent-who">
                    <span className="dent-name">{d.name}</span>
                    <span className="dent-tags">
                      {d.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </span>
                  </figcaption>
                </figure>
                <div className="dent-video">
                  <video
                    ref={(el) => {
                      videos.current[i] = el;
                    }}
                    aria-label={`${d.name}, video testimonial`}
                    controls
                    playsInline
                    preload="none"
                    poster={d.poster}
                  >
                    <source src={d.video} type="video/mp4" />
                    {d.captions && <track kind="captions" src={d.captions} srcLang="en" label="English" default />}
                    Your browser does not support embedded video.
                  </video>
                  <span className="dent-length" aria-hidden="true">
                    {d.length}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="dent-tabs" role="group" aria-label="Choose a dentist">
            {DENTISTS.map((d, i) => (
              <button key={d.name} type="button" className="dent-tab" aria-pressed={i === current} onClick={() => go(i)}>
                <small>{pad(i + 1)}</small>
                <b>{d.name}</b>
                <i>{d.tab}</i>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
