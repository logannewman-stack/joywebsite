/**
 * Dr. Joy's upcoming speaking events, for Speaking's "Next up for Dr. Joy" box.
 *
 * Dr. Joy adds, changes and removes events herself in the Sanity Studio
 * (see src/lib/cms/README.md once the CMS is connected). Until Sanity is
 * configured, the list below is the only source, and it is empty, so the box
 * stays hidden.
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

/**
 * Upcoming events, soonest first. The CMS layer replaces the body of this
 * function to read from Sanity when it is configured, falling back to
 * `localEvents` when it is not.
 */
export async function getUpcomingEvents(): Promise<SpeakingEvent[]> {
  const today = todayEastern();
  return localEvents.filter((e) => !hasEnded(e, today)).sort((a, b) => a.date.localeCompare(b.date));
}
