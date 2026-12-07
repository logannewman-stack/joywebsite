import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

type Chapter = {
  label: string;
  title: string;
  /** The book's own subtitle, set in italics. */
  subtitle: string;
  /** Dr. Joy's chapter, when it has its own title. */
  chapter?: { title: string; subtitle: string };
  note: string;
  /** Set small and muted under the note. */
  status?: string;
  /** The publisher's press image, hosted with the site; without one the cover is drawn ("Coming soon"). */
  cover?: { src: string; width: number; height: number };
};

/** Dr. Joy's three book chapters, as her December 7 mockup sets them. */
const chapters: Chapter[] = [
  {
    label: "Book chapter · 2026",
    title: "Dental Exit Blueprint",
    subtitle: "The 13 EBITDA Levers That Drive Maximum Value",
    note: "Chapter contribution on dental hygiene and practice value.",
    cover: { src: "/media/insights/cover-dental-exit-blueprint.webp", width: 240, height: 316 },
  },
  {
    label: "Book chapter",
    title: "Raving Patients Supercharged",
    subtitle: "Be Seen, Be Trusted, Be Chosen",
    note: "Chapter contribution in Dr. Len Tau’s book on dental practice reputation.",
    cover: { src: "/media/insights/cover-raving-patients-supercharged.webp", width: 240, height: 332 },
  },
  {
    label: "Book chapter",
    title: "The Full Arch Edge",
    subtitle: "Capture, Convert, and Close",
    chapter: { title: "The Unprotected Asset", subtitle: "Hygiene and the Maintenance of the Full Arch Patient" },
    note: "",
    status: "Forthcoming · January 2027 · ORCAA Global Full Arch Symposium, Las Vegas",
  },
];

/**
 * "Ideas worth sharing": the invitation to Insights and Dr. Joy's three book chapters, each with
 * its cover on the right. The chapters are titles, not links: none has a page of its own yet.
 */
export function Insights() {
  return (
    <section className="insights" id="insights">
      <div className="dj-wrap insights-grid">
        <div className="reveal">
          <span className="dj-label">FROM DR. JOY</span>
          <h2>Ideas worth sharing.</h2>
          <p>Selected writing on clinical decisions, professional education, and practice value.</p>
          <Link className="dj-link" href="/insights">
            EXPLORE ALL INSIGHTS <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="reveal" style={{ "--delay": "150ms" } as CSSProperties}>
          {/* Each piece has its own delay: the column's 150ms would otherwise be inherited. */}
          {chapters.map((c, i) => (
            <div className="article book reveal" key={c.title} style={{ "--delay": `${i * 150}ms` } as CSSProperties}>
              <div className="book-text">
                <span>{c.label}</span>
                <h3>{c.title}</h3>
                <p className="book-sub">{c.subtitle}</p>
                {c.chapter && (
                  <p className="book-chapter">
                    <strong>{c.chapter.title}</strong>
                    {c.chapter.subtitle}
                  </p>
                )}
                {c.note && <p className="book-note">{c.note}</p>}
                {c.status && <p className="book-status">{c.status}</p>}
              </div>
              {c.cover ? (
                <Image className="book-cover" src={c.cover.src} width={c.cover.width} height={c.cover.height} sizes="84px" alt={`Cover of ${c.title}`} />
              ) : (
                <div className="book-cover book-cover-soon" role="img" aria-label={`${c.title}: cover coming soon`}>
                  <b>{c.title}</b>
                  <small>Coming soon</small>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
