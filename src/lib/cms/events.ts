import { cacheLife, cacheTag } from "next/cache";
import { CMS_TAGS, sanity } from "./client";

/**
 * Dr. Joy's upcoming speaking events, for Speaking's "Next up for Dr. Joy" box.
 *
 * Dr. Joy adds, changes and removes events herself in the Sanity Studio at
 * /studio (see src/lib/cms/README.md). Until Sanity is configured, the list
 * below is the only source, and it is empty, so the box stays hidden.
 *
 * Callers use getUpcomingEvents(): it returns only events that have not ended,
 * soonest first, so past events drop off on their own.
 */

export type SpeakingEvent = {
  /** Stable id (Sanity document _id, or a slug for the local list). */
  id: string;
  /** Event or meeting name, e.g. "ORCAA Global Full Arch Symposium". */
  name: string;
  /** First day, ISO date "YYYY-MM-DD". */
  date: string;
  /** Last day for multi-day events, ISO date "YYYY-MM-DD". Optional. */
  endDate?: string;
  /** City as it should read, e.g. "Las Vegas, NV". */
  city: string;
  /** Optional link to the event's own page. */
  url?: string;
};

/** Local fallback used while Sanity is not configured. Keep empty until Dr. Joy sends events. */
export const localEvents: SpeakingEvent[] = [];

/** True when an event has fully ended before `today` (ISO "YYYY-MM-DD", in US Eastern time). */
export function hasEnded(event: SpeakingEvent, today: string): boolean {
  return (event.endDate ?? event.date) < today;
}

/** Today's date in US Eastern time as "YYYY-MM-DD" (Dr. Joy is in Maryland). */
export function todayEastern(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
}

/** Reads the events from Sanity (only those not yet over), or null when Sanity is not connected or fails. */
async function fetchEvents(today: string): Promise<SpeakingEvent[] | null> {
  if (!sanity) return null;
  try {
    const docs = await sanity.fetch<Array<SpeakingEvent & { url?: string | null; endDate?: string | null }>>(
      `*[_type == "event" && defined(name) && defined(date) && coalesce(endDate, date) >= $today] | order(date asc) {
        "id": _id, name, date, endDate, city, url
      }`,
      { today },
    );
    // Optional fields come back as null when empty; the type says they are absent.
    return docs.map(({ endDate, url, ...rest }) => ({ ...rest, city: rest.city ?? "", ...(endDate ? { endDate } : {}), ...(url ? { url } : {}) }));
  } catch (error) {
    console.error("Sanity: could not load events, using the local list.", error);
    return null;
  }
}

/**
 * Upcoming events, soonest first: from Sanity when it is configured, from
 * `localEvents` when it is not (or if Sanity cannot be reached).
 *
 * Cached ("use cache") for up to an hour, so an event drops off within an hour
 * of its last day ending (US Eastern) and one Dr. Joy adds appears within the
 * hour, or at once when the revalidation webhook is set up
 * (src/app/api/revalidate/route.ts). Callers need no Suspense boundary for it.
 */
export async function getUpcomingEvents(): Promise<SpeakingEvent[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CMS_TAGS.event);
  const today = todayEastern();
  const events = (await fetchEvents(today)) ?? localEvents;
  return events.filter((e) => !hasEnded(e, today)).sort((a, b) => a.date.localeCompare(b.date));
}
