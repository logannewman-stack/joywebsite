import { InquiryButton } from "@/components/inquiry";
import { mailto } from "@/content/site";
import { plannerResources, type PlannerResource, type ResourceFile } from "./content";

const two = (n: number) => String(n).padStart(2, "0");

/** "Professional biography" → "professional biography", keeping "AV requirements" as written. */
const inSentence = (title: string) => (/^[A-Z][a-z]/.test(title) ? title[0].toLowerCase() + title.slice(1) : title);

/** "a, b, and c" */
const series = (items: string[]) =>
  items.length < 3 ? items.join(" and ") : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;

/** The items still to come: sent on request, and named in the request's message. */
const onRequest = plannerResources.filter((item) => !item.file && !item.files?.length);
const requestMessage = onRequest.length
  ? `Please send the speaker resources: ${series(onRequest.map((item) => inSentence(item.title)))}.`
  : "Please send the speaker resources for my event.";

/** "PDF · 233 KB", read as "PDF, 233 KB". */
function FileMeta({ file }: { file: ResourceFile }) {
  return (
    <span className="kit-meta">
      {file.type}
      <span aria-hidden="true"> · </span>
      <span className="dj-visually-hidden">, </span>
      {file.size}
    </span>
  );
}

/** One resource: a download, a group of downloads, or "On request". */
function Resource({ item, index }: { item: PlannerResource; index: number }) {
  const number = <span className="kit-index">{two(index + 1)}</span>;
  if (item.files?.length) {
    const types = [...new Set(item.files.map((file) => file.type))];
    const count = `${item.files.length} ${types.length === 1 ? `${types[0]} ` : ""}files`;
    return (
      <li className="kit-item">
        <details className="kit-group">
          <summary className="kit-row">
            {number}
            <span className="kit-title">{item.title}</span>
            <span className="kit-count">
              {count}
              <span aria-hidden="true" className="kit-chevron" />
            </span>
          </summary>
          <ul className="kit-files" role="list">
            {item.files.map((file) => (
              <li key={file.href}>
                <a className="kit-file" download href={file.href}>
                  <span className="kit-file-name">{file.label ?? item.title}</span>
                  <span className="dj-visually-hidden">, </span>
                  <FileMeta file={file} />
                  <span aria-hidden="true" className="kit-arrow">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </li>
    );
  }
  return (
    <li className="kit-item">
      <div className="kit-row">
        {number}
        <span className="kit-title">{item.title}</span>
        {item.file ? (
          <a className="kit-download" download href={item.file.href}>
            Download
            <span className="dj-visually-hidden">{` ${item.title}, `}</span>
            <FileMeta file={item.file} />
            <span aria-hidden="true" className="kit-arrow">
              ↓
            </span>
          </a>
        ) : (
          <span className="kit-on-request">On request</span>
        )}
      </div>
    </li>
  );
}

/**
 * "Let's make it easy to plan.": the meeting planner resources, then the
 * availability form.
 *
 * The resources come from `plannerResources` (content.ts): what has a file is
 * a download, the rest is sent on request through one button, whose message
 * names exactly what is still to come. The hero's "Meeting Planner Resources"
 * link lands here.
 */
export function Planner() {
  return (
    <section aria-labelledby="planner-title" className="planner" id="planner">
      <div className="container">
        <div className="planner-header motion-reveal">
          <div>
            <div className="dj-label">Meeting planners</div>
            <h2 className="section-title" id="planner-title">
              {"Let's make it easy to plan."}
            </h2>
          </div>
          <p>Find the resources you need, or tell me about your audience and what you are planning.</p>
        </div>
        <div className="planner-panel planner-kit motion-reveal" id="planner-resources">
          <div className="planner-kit-intro">
            <h3 id="planner-resources-title">Meeting Planner Resources</h3>
            <p>Professional bio, speaker packet, headshots, and detailed course information for your event.</p>
            <InquiryButton
              topic="speaking"
              href={mailto("Speaker Resources Request")}
              intro="Professional bio, speaker packet, headshots, and detailed course information for your event."
              preset={{ message: requestMessage }}
            >
              Request speaker resources <span aria-hidden="true">↗</span>
            </InquiryButton>
          </div>
          <ul aria-labelledby="planner-resources-title" className="planner-kit-list" role="list">
            {plannerResources.map((item, i) => (
              <Resource index={i} item={item} key={item.title} />
            ))}
          </ul>
        </div>
        <div className="planner-panel planner-event motion-reveal">
          <div>
            <h3>Planning an Event?</h3>
            <p>{"Share the event date, your audience, and the program you're considering. We'll start with the right conversation."}</p>
          </div>
          <button aria-haspopup="dialog" className="dj-btn dj-btn--dark" data-open-inquiry="Speaking inquiry" type="button">
            Check availability <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
