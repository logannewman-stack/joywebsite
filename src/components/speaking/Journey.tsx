import { cacheLife } from "next/cache";
import { CMS_CACHE_LIFE } from "@/lib/cms/client";
import { getUpcomingEvents, type SpeakingEvent } from "@/lib/cms/events";

/** What the cards, the hub, the globe and the two dialogs need for one engagement (read by behaviour/journey.ts). */
export type JourneyItem = {
  id: string;
  /** "Chicago Midwinter Meeting" */
  name: string;
  /** "Chicago, IL" */
  city: string;
  /** "Chicago": the part before the first comma, set large. */
  place: string;
  /** "Feb 26" or "Feb 26–28" or "Jun 30 – Jul 2" */
  when: string;
  /** "2027" */
  year: string;
  /** "February 26 to 28, 2027", for the event details. */
  dates: string;
  format?: string;
  session?: string;
  url?: string;
  photo?: string;
  latLon?: [number, number];
};

/** "2027-03-12" read as a calendar day (no time zone shift). */
const day = (iso: string) => new Date(`${iso}T12:00:00Z`);
const fmt = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" });
const monthDay = fmt({ month: "long", day: "numeric" });
const full = fmt({ month: "long", day: "numeric", year: "numeric" });
const short = fmt({ month: "short", day: "numeric" });

/** "March 12, 2027", "July 8 to 10, 2027", "June 30 to July 2, 2027", "December 30, 2026 to January 2, 2027". */
export function eventDates({ date, endDate }: Pick<SpeakingEvent, "date" | "endDate">): string {
  const start = day(date);
  if (!endDate || endDate === date) return full.format(start);
  const end = day(endDate);
  if (start.getUTCFullYear() !== end.getUTCFullYear()) return `${full.format(start)} to ${full.format(end)}`;
  if (start.getUTCMonth() !== end.getUTCMonth()) return `${monthDay.format(start)} to ${full.format(end)}`;
  return `${monthDay.format(start)} to ${end.getUTCDate()}, ${end.getUTCFullYear()}`;
}

/** "Feb 26", "Feb 26–28", "Jun 30 – Jul 2". */
function shortDates({ date, endDate }: Pick<SpeakingEvent, "date" | "endDate">): string {
  const start = day(date);
  if (!endDate || endDate === date) return short.format(start);
  const end = day(endDate);
  if (start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear()) {
    return `${short.format(start)}–${end.getUTCDate()}`;
  }
  return `${short.format(start)} – ${short.format(end)}`;
}

function toItem(e: SpeakingEvent): JourneyItem {
  const item: JourneyItem = {
    id: e.id,
    name: e.name,
    city: e.city,
    place: e.city.split(",")[0].trim() || e.city,
    when: shortDates(e),
    year: e.date.slice(0, 4),
    dates: eventDates(e),
  };
  if (e.format) item.format = e.format;
  if (e.session) item.session = e.session;
  if (e.url) item.url = e.url;
  if (e.photo) item.photo = e.photo;
  if (e.latLon) item.latLon = e.latLon;
  return item;
}

/** The hub's two sides for one engagement (the behaviour rewrites them as the selection moves). */
function HubText({ item }: { item: JourneyItem }) {
  return (
    <>
      <div className="sj-place">
        <small>
          {item.when} · {item.year}
        </small>
        <p className="sj-place-name">{item.place}</p>
      </div>
    </>
  );
}

function HubEvent({ item }: { item: JourneyItem }) {
  return (
    <div className="sj-event">
      {item.format ? <small>{item.format}</small> : null}
      <p className="sj-event-name">{item.name}</p>
      {item.session ? <p className="sj-event-session">{item.session}</p> : null}
    </div>
  );
}

/**
 * "Next up for Dr. Joy" (Dr. Joy's "Speaking Journey" preview, December 18), between the hero
 * and "The difference": her upcoming engagements as a row of destination cards that drifts
 * slowly past the centre, a gold route line, and under it the chosen city, a globe that turns
 * to it, and the event. Arrows, Pause, a click, a swipe or the keyboard choose a destination;
 * "View event details" and "View full speaking calendar" open them in a dialog
 * (behaviour/journey.ts).
 *
 * The engagements come from her Google Sheet (src/lib/cms/events.ts): upcoming only, soonest
 * first, refreshed about every ten minutes. With none, the section is not on the page. Without
 * scripts the cards are a row that scrolls sideways and the first engagement stands in the hub.
 */
export async function Journey() {
  "use cache";
  cacheLife(CMS_CACHE_LIFE);
  const events = await getUpcomingEvents();
  if (!events.length) return null;
  const items = events.map(toItem);
  const years = [...new Set(items.map((i) => i.year))];
  const first = items[0];
  const many = items.length > 1;
  return (
    <section aria-labelledby="sj-title" className="sj" data-count={items.length} id="next-up">
      <div className="container sj-head motion-reveal">
        <div>
          <div className="dj-label">
            On the calendar <span className="sj-years">/ {years.length > 1 ? `${years[0]}–${years[years.length - 1]}` : years[0]}</span>
          </div>
          <h2 className="section-title" id="sj-title">
            Next up for Dr. Joy.
          </h2>
        </div>
        {many ? (
          <div aria-label="Choose a destination" className="sj-controls" role="group">
            <button aria-label="Previous destination" className="sj-ctrl" data-sj-prev type="button">
              <span aria-hidden="true">←</span>
            </button>
            {items.length >= 3 ? (
              <button aria-label="Pause the moving destinations" className="sj-ctrl sj-play" data-sj-play type="button">
                <svg aria-hidden="true" className="sj-icon-pause" viewBox="0 0 12 12">
                  <path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" />
                </svg>
                <svg aria-hidden="true" className="sj-icon-play" viewBox="0 0 12 12">
                  <path d="M3 1.2v9.6L10.6 6z" />
                </svg>
              </button>
            ) : null}
            <button aria-label="Next destination" className="sj-ctrl" data-sj-next type="button">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : null}
      </div>

      <div className="sj-rail">
        <ul className="sj-track" role="list">
          {items.map((item, i) => (
            <li key={item.id}>
              <button aria-pressed={i === 0} className="sj-card" data-i={i} type="button">
                {item.photo ? (
                  // Photos may come from her sheet (any address), so a plain img, not next/image.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" className="sj-pic" decoding="async" loading="lazy" src={item.photo} />
                ) : (
                  <span aria-hidden="true" className="sj-pic sj-pic--none" />
                )}
                <small className="sj-when">
                  {item.when} <span aria-hidden="true">/</span> {item.year}
                </small>
                <span className="sj-copy">
                  <span className="sj-city">{item.place}</span>
                  <span className="sj-name">{item.name}</span>
                  {item.format || item.session ? (
                    <span className="sj-more">{[item.format, item.session].filter(Boolean).join(" · ")}</span>
                  ) : null}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden="true" className="sj-line">
        <svg className="sj-route" preserveAspectRatio="none" viewBox="0 0 1200 52">
          <path d="M0 22 C260 -12 408 51 600 39 S960 -4 1200 22" />
        </svg>
        <span className="sj-bead" />
      </div>

      <div className="container sj-hub">
        <div className="sj-left">
          <div className="sj-swap" data-sj-place>
            <HubText item={first} />
          </div>
          <button className="dj-link sj-open" data-sj-calendar type="button">
            View full speaking calendar <span aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="sj-globe">
          <canvas aria-hidden="true" />
        </div>
        <div className="sj-right">
          <div className="sj-swap" data-sj-event>
            <HubEvent item={first} />
          </div>
          <button className="dj-link sj-open" data-sj-details type="button">
            View event details <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      <dialog aria-labelledby="sj-dialog-title" className="modal sj-dialog" id="sj-dialog">
        <div className="modal-content">
          <button aria-label="Close" className="close-modal" data-sj-close type="button">
            <span aria-hidden="true">×</span>
          </button>
          <div className="sj-dialog-body" />
        </div>
      </dialog>

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ items, years }).replace(/</g, "\\u003c") }}
        id="sj-data"
        type="application/json"
      />
    </section>
  );
}
