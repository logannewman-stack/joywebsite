import { cacheLife } from "next/cache";
import { getUpcomingEvents, type SpeakingEvent } from "@/lib/cms/events";

const two = (n: number) => String(n).padStart(2, "0");

/** "2027-03-12" read as a calendar day (no time zone shift). */
const day = (iso: string) => new Date(`${iso}T12:00:00Z`);
const fmt = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" });
const monthDay = fmt({ month: "long", day: "numeric" });
const full = fmt({ month: "long", day: "numeric", year: "numeric" });

/** "March 12, 2027", "July 8 to 10, 2027", "June 30 to July 2, 2027", "December 30, 2026 to January 2, 2027". */
export function eventDates({ date, endDate }: SpeakingEvent): string {
  const start = day(date);
  if (!endDate || endDate === date) return full.format(start);
  const end = day(endDate);
  if (start.getUTCFullYear() !== end.getUTCFullYear()) return `${full.format(start)} to ${full.format(end)}`;
  if (start.getUTCMonth() !== end.getUTCMonth()) return `${monthDay.format(start)} to ${full.format(end)}`;
  return `${monthDay.format(start)} to ${end.getUTCDate()}, ${end.getUTCFullYear()}`;
}

/**
 * "Next up for Dr. Joy": a slim white ticket under the hero, a gold edge and a
 * dotted stub, after Dr. Joy's "Ticket, All White" mockup. The right side
 * shows her upcoming events one at a time, each moving up as the next
 * arrives (behaviour/nextup.ts): it holds while hovered or focused, has a
 * Pause control, and stands still as a list with reduced motion or without
 * scripts. On a phone the stub sits on top and name, date and city stack.
 *
 * Events come from getUpcomingEvents() (src/lib/cms/events.ts: upcoming only,
 * soonest first). The result is cached for an hour, so events Dr. Joy adds or
 * that have passed show or drop off within the hour, without a deploy. With no
 * upcoming events the section is not rendered at all.
 */
export async function NextUp() {
  "use cache";
  cacheLife("hours");
  const events = await getUpcomingEvents();
  if (!events.length) return null;
  const moving = events.length > 1;
  return (
    <section aria-labelledby="nextup-title" className="nextup" id="next-up">
      <div className="container">
        <div className={moving ? "nextup-ticket is-moving" : "nextup-ticket"}>
          <h2 className="nextup-stub" id="nextup-title">
            <small>Next up for</small> <span>Dr. Joy</span>
          </h2>
          <ol className="nextup-list" role="list">
            {events.map((event, i) => (
              <li className={i === 0 ? "nextup-event is-on" : "nextup-event"} key={event.id}>
                <span className="nextup-name">
                  {event.url ? (
                    <a href={event.url} rel="noopener noreferrer" target="_blank">
                      {event.name}
                      <span className="dj-visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    event.name
                  )}
                </span>
                <span className="nextup-field">
                  <small>Date</small>
                  <time dateTime={event.date}>{eventDates(event)}</time>
                </span>
                <span className="nextup-field">
                  <small>City</small>
                  <span>{event.city}</span>
                </span>
                <span aria-hidden="true" className="nextup-no">
                  <small>No.</small>
                  <b>{two(i + 1)}</b>
                </span>
              </li>
            ))}
          </ol>
        </div>
        {moving ? (
          <div className="nextup-pause">
            <button aria-pressed="false" type="button">
              Pause movement
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
