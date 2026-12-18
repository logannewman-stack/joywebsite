/**
 * Sends a form entry straight into Dr. Joy's GoHighLevel account through its API,
 * with no workflow to build: the contact is created or updated, the form's tag is
 * added, and a note on the contact holds everything the person entered.
 *
 * Used by /api/inquiry when both of these are set in Vercel (see README, "Connecting GoHighLevel"):
 *   GHL_API_TOKEN    a Private Integration token from Dr. Joy's sub-account
 *                    (Settings → Private Integrations) with the scopes contacts.write and notes.write
 *   GHL_LOCATION_ID  that sub-account's Location ID (Settings → Business Profile)
 *
 * API version 2021-07-28 (marketplace.gohighlevel.com/docs). Server only: the token never reaches the browser.
 */

const API = "https://services.leadconnectorhq.com";
const API_VERSION = "2021-07-28";
const TIMEOUT_MS = 10_000;

export type GhlConfig = { token: string; locationId: string };

/** The API settings, or null when either is missing (the site then uses the webhook, if set). */
export function ghlConfig(): GhlConfig | null {
  const token = process.env.GHL_API_TOKEN?.trim();
  const locationId = process.env.GHL_LOCATION_ID?.trim();
  return token && locationId ? { token, locationId } : null;
}

export type GhlEntry = {
  /** The form's tag, plus any opt-in tags. Added to the contact; the tags it already has stay. */
  tags: string[];
  /** Shown as the contact's source in GoHighLevel, e.g. "Website: Get the speaker packet". */
  source: string;
  /** The note's title, e.g. "Get the speaker packet (drjoyrdh.com)". */
  title: string;
  /** Every field the form sent, as entered. */
  fields: Record<string, string | string[]>;
  /** Extra lines for the note, already worded (opt-in answers, page, time). */
  extra: [string, string][];
};

/** Readable names for the note. Anything not listed is spelled out from its field name. */
const LABELS: Record<string, string> = {
  first_name: "First name",
  last_name: "Last name",
  email: "Email",
  phone: "Phone",
  organization: "Organization",
  company: "Company",
  job_title: "Job title",
  program: "Program",
  format: "Format",
  experience: "P3 experience",
  interest: "Interest",
  partnership_interest: "Partnership interest",
  event_name: "Event",
  event_dates: "Event dates",
  event_location: "Event location",
  audience: "Audience",
  product: "Product",
  challenge: "Challenge",
  timeline: "Timeline",
  launch_stage: "Launch stage",
  message: "Message",
  notes: "Notes",
};

function label(key: string) {
  return LABELS[key] ?? key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
}

function text(value: string | string[] | undefined) {
  return Array.isArray(value) ? value.join(", ") : (value ?? "");
}

/** The note's text: one "Label: value" line per field, then the extra lines. */
export function ghlNote(entry: GhlEntry) {
  const lines = Object.entries(entry.fields).map(([key, value]) => `${label(key)}: ${text(value)}`);
  if (entry.extra.length) lines.push("");
  for (const [name, value] of entry.extra) lines.push(`${name}: ${value}`);
  return lines.join("\n").slice(0, 60_000);
}

class GhlError extends Error {
  constructor(
    step: string,
    readonly status: number,
    detail: string,
  ) {
    super(`GoHighLevel refused the ${step} (${status}): ${detail}`);
  }
}

async function call(config: GhlConfig, step: string, path: string, body: unknown) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      Version: API_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    // The status and GoHighLevel's message only (never the entry), so the server log says what to fix.
    throw new GhlError(step, res.status, (await res.text().catch(() => "")).slice(0, 300));
  }
  return res.json().catch(() => ({})) as Promise<Record<string, unknown>>;
}

/**
 * Creates or updates the contact (matched by email, or as the account's duplicate-contact
 * setting decides), adds the tags, and writes the note. Throws if any step fails, so the
 * visitor is never told it was sent when it wasn't.
 */
export async function sendToGoHighLevel(config: GhlConfig, entry: GhlEntry) {
  const f = entry.fields;
  const company = f.company ?? f.organization;
  const contact = {
    locationId: config.locationId,
    email: text(f.email),
    ...(f.first_name ? { firstName: text(f.first_name) } : {}),
    ...(f.last_name ? { lastName: text(f.last_name) } : {}),
    ...(f.phone ? { phone: text(f.phone) } : {}),
    ...(company ? { companyName: text(company) } : {}),
    source: entry.source,
  };

  // No tags here: on an existing contact, tags sent with the upsert replace all the ones it has.
  const result = await call(config, "contact", "/contacts/upsert", contact);
  const id = (result.contact as { id?: unknown } | undefined)?.id;
  if (typeof id !== "string" || !id) throw new Error("GoHighLevel did not return the contact's id");
  const contactPath = `/contacts/${encodeURIComponent(id)}`;

  const note = { title: entry.title.slice(0, 255), body: ghlNote(entry) };
  const addNote = async () => {
    try {
      await call(config, "note", `/notes/?locationId=${encodeURIComponent(config.locationId)}`, {
        ...note,
        relations: [{ objectKey: "contact", recordId: id }],
      });
    } catch (error) {
      // A token made without notes.write (or an account without the newer notes service):
      // the contact's own notes endpoint, which needs only contacts.write.
      if (!(error instanceof GhlError) || ![401, 403, 404, 405].includes(error.status)) throw error;
      await call(config, "note", `${contactPath}/notes`, note);
    }
  };

  await Promise.all([call(config, "tags", `${contactPath}/tags`, { tags: entry.tags }), addNote()]);
}
