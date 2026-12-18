import { cacheLife, cacheTag } from "next/cache";
import { CMS_CACHE_LIFE, CMS_TAGS } from "./client";
import { cityPhoto, locate, parseLatLon, type LatLon } from "./places";

/**
 * Dr. Joy's upcoming speaking engagements, for "Next up for Dr. Joy" on the
 * Speaking page (the destination cards, the globe and the full calendar).
 *
 * She keeps them in a Google Sheet, "Dr. Joy Speaking Calendar", one row per
 * engagement (its "How to use" tab explains each column). The site reads the
 * sheet's first tab as CSV, so the sheet must be shared as "Anyone with the
 * link can view". Until it can be read, or if it ever can't, `localEvents`
 * below is used instead; it is empty, so the section stays hidden.
 *
 * Callers use getUpcomingEvents(): engagements that have not ended, soonest
 * first, so past ones drop off on their own.
 */

/** The sheet (docs.google.com/spreadsheets/d/<id>). SPEAKING_CALENDAR_SHEET_ID overrides it. */
export const SPEAKING_CALENDAR_SHEET_ID = process.env.SPEAKING_CALENDAR_SHEET_ID || "19n1NOstA0XIzeski0g2eh3SV5e8SQMbiG59VbP7His4";

/**
 * Optional: a CSV address to read instead, such as the sheet's File → Share → Publish to web →
 * CSV link (then the sheet itself can stay private), or a local file server when testing.
 */
const CSV_URL = process.env.SPEAKING_CALENDAR_CSV_URL || "";

export type SpeakingEvent = {
  /** Stable id for React keys and the page's own links. */
  id: string;
  /** The conference or meeting, e.g. "Chicago Midwinter Meeting". */
  name: string;
  /** First day, ISO date "YYYY-MM-DD". */
  date: string;
  /** Last day for multi-day events, ISO date "YYYY-MM-DD". */
  endDate?: string;
  /** City as it should read, e.g. "Chicago, IL". */
  city: string;
  /** "Lecture", "Hands-on workshop", "Lecture + hands-on"... */
  format?: string;
  /** The title of her course or talk. */
  session?: string;
  /** The event's own web page. */
  url?: string;
  /** A photograph of the city: from the sheet, else the site's own for that city. */
  photo?: string;
  /** Where the globe turns to, or absent when the city can't be placed (e.g. "Online"). */
  latLon?: LatLon;
};

/** Built-in list, used while the sheet can't be read. Keep empty: events belong in the sheet. */
export const localEvents: SpeakingEvent[] = [];

/** True when an event has fully ended before `today` (ISO "YYYY-MM-DD", in US Eastern time). */
export function hasEnded(event: Pick<SpeakingEvent, "date" | "endDate">, today: string): boolean {
  return (event.endDate ?? event.date) < today;
}

/** Today's date in US Eastern time as "YYYY-MM-DD" (Dr. Joy is in Maryland). */
export function todayEastern(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
}

/* ---------------------------------------------------------------------------
 * Reading the sheet
 * ------------------------------------------------------------------------- */

/** RFC 4180 CSV: quoted fields, doubled quotes, commas and line breaks inside quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/**
 * A date cell as the sheet shows it, to "YYYY-MM-DD": "Feb 26, 2027" (the
 * sheet's format), "February 26, 2027", "26 Feb 2027", "2/26/2027", "2027-02-26".
 */
export function parseDate(text: string): string | null {
  const t = text.trim().replace(/\s+/g, " ");
  if (!t) return null;
  let y: number, m: number, d: number;
  let match: RegExpMatchArray | null;
  if ((match = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) [y, m, d] = [+match[1], +match[2], +match[3]];
  else if ((match = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) [m, d, y] = [+match[1], +match[2], +match[3]];
  else if ((match = t.match(/^(?:[a-z]+,? )?([a-z]{3,9})\.? (\d{1,2})(?:st|nd|rd|th)?,? (\d{4})$/i))) {
    m = MONTHS.indexOf(match[1].slice(0, 3).toLowerCase()) + 1;
    [d, y] = [+match[2], +match[3]];
  } else if ((match = t.match(/^(\d{1,2}) ([a-z]{3,9})\.?,? (\d{4})$/i))) {
    m = MONTHS.indexOf(match[2].slice(0, 3).toLowerCase()) + 1;
    [d, y] = [+match[1], +match[3]];
  } else return null;
  const date = new Date(Date.UTC(y, m - 1, d));
  if (m < 1 || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
  return date.toISOString().slice(0, 10);
}

/** A web address from a cell, or undefined: http or https only; one typed without them gets https://. */
function webAddress(text: string | undefined): string | undefined {
  const t = text?.trim();
  if (!t) return undefined;
  // "pdconf.com" or "www.cds.org/midwinter" as typed in the sheet get https:// in front.
  const withScheme = /^[a-z][a-z\d+.-]*:/i.test(t) ? t : `https://${t}`;
  try {
    const url = new URL(withScheme);
    const web = url.protocol === "https:" || url.protocol === "http:";
    return web && url.hostname.includes(".") && !/\s/.test(t) ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

/** A Google Drive share link becomes the image itself; any other web address is used as it is. */
export function photoAddress(text: string | undefined): string | undefined {
  const url = webAddress(text);
  if (!url) return undefined;
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/([\w-]+)|(?:open|uc)\?(?:.*&)?id=([\w-]+))/);
  const id = drive?.[1] ?? drive?.[2];
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1600` : url;
}

/** Which column holds what, from the header row (names are matched loosely, in any order). */
const COLUMNS: Array<[keyof Row, RegExp]> = [
  ["endDate", /^(last day|end date|end)/],
  ["date", /^(date|first day|start)/],
  ["city", /^(city|location|where)/],
  // Before "name", so "Event link" is the link and "Event" the name.
  ["url", /^(event link|link|website|url)/],
  ["name", /^(event|conference|meeting)/],
  ["format", /^(format|type)/],
  ["session", /^(session|course|talk|topic|title)/],
  ["photo", /^(photo|image|picture)/],
  ["latLon", /^(map|coordinates|lat)/],
];
type Row = Record<"date" | "endDate" | "city" | "name" | "format" | "session" | "url" | "photo" | "latLon", string>;

const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The sheet's rows as events; rows without a valid date, city and event name are skipped. */
export function eventsFromCsv(csv: string): SpeakingEvent[] {
  const [header, ...rows] = parseCsv(csv);
  if (!header) return [];
  const index = new Map<keyof Row, number>();
  header.forEach((cell, i) => {
    const name = cell.toLowerCase().replace(/\(.*?\)/g, "").trim();
    const found = COLUMNS.find(([field, pattern]) => !index.has(field) && pattern.test(name));
    if (found) index.set(found[0], i);
  });
  const cell = (row: string[], field: keyof Row) => (index.has(field) ? (row[index.get(field)!] ?? "").trim() : "");

  const events: SpeakingEvent[] = [];
  rows.forEach((row) => {
    const date = parseDate(cell(row, "date"));
    const city = cell(row, "city");
    const name = cell(row, "name");
    if (!date || !city || !name) return;
    const end = parseDate(cell(row, "endDate"));
    const latLon = parseLatLon(cell(row, "latLon")) ?? locate(city);
    const event: SpeakingEvent = { id: `${date}-${slug(city)}-${slug(name)}`.slice(0, 96), name, date, city };
    if (end && end > date) event.endDate = end;
    const format = cell(row, "format");
    const session = cell(row, "session");
    const url = webAddress(cell(row, "url"));
    const photo = photoAddress(cell(row, "photo")) ?? cityPhoto(city);
    if (format) event.format = format;
    if (session) event.session = session;
    if (url) event.url = url;
    if (photo) event.photo = photo;
    if (latLon) event.latLon = latLon;
    events.push(event);
  });
  // Two rows for the same event and day keep distinct ids.
  const seen = new Map<string, number>();
  return events.map((e) => {
    const n = (seen.get(e.id) ?? 0) + 1;
    seen.set(e.id, n);
    return n > 1 ? { ...e, id: `${e.id}-${n}` } : e;
  });
}

/** Reads the sheet's first tab, or null when it can't be read (not shared yet, offline, removed). */
async function fetchSheet(): Promise<SpeakingEvent[] | null> {
  if (!CSV_URL && !/^[\w-]{20,}$/.test(SPEAKING_CALENDAR_SHEET_ID)) return null;
  const url = CSV_URL || `https://docs.google.com/spreadsheets/d/${SPEAKING_CALENDAR_SHEET_ID}/export?format=csv&gid=0`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000), redirect: "follow" });
    const type = res.headers.get("content-type") ?? "";
    // A sheet that isn't shared answers with Google's sign-in page, not CSV.
    if (!res.ok || !type.includes("text/csv")) {
      console.error(`Speaking calendar: the sheet could not be read (${res.status}, ${type || "no type"}). Is it shared as "Anyone with the link"?`);
      return null;
    }
    return eventsFromCsv(await res.text());
  } catch (error) {
    console.error("Speaking calendar: the sheet could not be read.", error);
    return null;
  }
}

/**
 * Upcoming engagements, soonest first: from the sheet, or `localEvents` when
 * it can't be read.
 *
 * Cached ("use cache") for about ten minutes, so a row Dr. Joy adds or changes
 * shows within about ten minutes, and an engagement drops off within ten
 * minutes of its last day ending (US Eastern). No deploy is needed.
 */
export async function getUpcomingEvents(): Promise<SpeakingEvent[]> {
  "use cache";
  cacheLife(CMS_CACHE_LIFE);
  cacheTag(CMS_TAGS.event);
  const today = todayEastern();
  const events = (await fetchSheet()) ?? localEvents;
  return events.filter((e) => !hasEnded(e, today)).sort((a, b) => a.date.localeCompare(b.date) || a.city.localeCompare(b.city));
}
