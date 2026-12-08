import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

type Chapter = {
  label: string;
  title: string;
  /** The book's own subtitle, set in italics. */
  subtitle: string;
  /** Dr. Joy's chapter, when it has its own title (and subtitle). */
  chapter?: { title: string; subtitle?: string };
  note?: string;
  /** Set small and muted under the note. */
  status?: string;
  /** Where the book is sold; the title and the cover open it in a new tab. None until release. */
  href?: string;
  /** The cover Dr. Joy supplied, hosted with the site; without one the cover is drawn ("Coming soon"). */
  cover?: { src: string; width: number; height: number };
};

/** Dr. Joy's three books, as her December 6 list sets them (entry, label, words under the title, cover, link). */
const chapters: Chapter[] = [
  {
    label: "Book chapter · 2026",
    title: "Dental Exit Blueprint",
    subtitle: "The 13 EBITDA Levers That Drive Maximum Value",
    note: "Chapter contribution on dental hygiene and practice value.",
    href: "https://www.amazon.com/dp/B0H8WL3F6H",
    cover: { src: "/media/home/cover-dental-exit-blueprint.webp", width: 572, height: 848 },
  },
  {
    label: "Book contribution",
    title: "Raving Patients Supercharged",
    subtitle: "Be Seen, Be Trusted, Be Chosen",
    chapter: { title: "The Reputation Built in the Hygiene Chair" },
    note: "Contribution to Dr. Len Tau’s book on dental practice reputation.",
    href: "https://www.amazon.com/dp/B0HJH36J6D",
    cover: { src: "/media/home/cover-raving-patients-supercharged.webp", width: 219, height: 350 },
  },
  {
    label: "Book chapter",
    title: "The Full Arch Edge",
    subtitle: "Capture, Convert, and Close",
    chapter: { title: "The Unprotected Asset", subtitle: "Hygiene and the Maintenance of the Full Arch Patient" },
    status: "Forthcoming · January 2027 · ORCAA Global Full Arch Symposium, Las Vegas",
  },
];

/** Opens a book's page in a new tab; the arrow is diagonal because it leaves the site. */
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * "Ideas worth sharing": the invitation to Insights and Dr. Joy's three books, each with its words
 * under the title and a small cover on the right. The first two titles and covers open the book's
 * page in a new tab; The Full Arch Edge has no link until its release.
 */
export function Insights() {
  return (
    <section className="insights" id="insights">
      <div className="dj-wrap insights-grid">
        <div className="reveal">
          <span className="dj-label">FROM DR. JOY</span>
          <h2>Ideas worth sharing.</h2>
          <p>Book chapters on how hygiene builds practice value, reputation, and growth.</p>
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
                <h3>
                  {c.href ? (
                    <a className="book-title-link" href={c.href} {...external}>
                      {c.title} <span aria-hidden="true">↗</span>
                      <span className="dj-visually-hidden"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    c.title
                  )}
                </h3>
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
                // The cover repeats the title's link, so it is left out of the tab order and of what a screen reader announces.
                <a className="book-cover-link" href={c.href} tabIndex={-1} aria-hidden="true" {...external}>
                  <Image className="book-cover" src={c.cover.src} width={c.cover.width} height={c.cover.height} sizes="84px" alt="" />
                </a>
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
