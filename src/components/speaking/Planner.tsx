import { Fragment } from "react";
import { mailto } from "@/content/site";
import { plannerResources, type PlannerResource, type ResourceFile, type ResourceLink } from "./content";

const two = (n: number) => String(n).padStart(2, "0");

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

/** One resource: its links, a group of downloads, or the speaker packet request. */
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
        <span className="kit-title">
          {item.title}
          {item.note ? <span className="kit-note">{item.note}</span> : null}
        </span>
        {item.request ? (
          <button aria-haspopup="dialog" className="kit-download kit-request" data-open-packet type="button">
            Request
            <span className="dj-visually-hidden"> the speaker packet</span>
            <span aria-hidden="true" className="kit-arrow kit-arrow--out">
              ↗
            </span>
          </button>
        ) : (
          <span className="kit-links">
            {item.links?.map((link, i) => (
              <Fragment key={link.label}>
                {i > 0 ? (
                  <span aria-hidden="true" className="kit-slash">
                    /
                  </span>
                ) : null}
                <ResourceLinkLabel link={link} />
              </Fragment>
            ))}
          </span>
        )}
      </div>
    </li>
  );
}

/**
 * A row's label ("Download", "10 photos", "Long"): a link to the file once its
 * address is set in `plannerLinks` (content.ts), opening in a new tab. Until
 * then the same label opens an email to Dr. Joy asking for that item, so it
 * always does something.
 */
function ResourceLinkLabel({ link }: { link: ResourceLink }) {
  const what = link.name ?? link.label;
  const arrow = (
    <span aria-hidden="true" className="kit-arrow kit-arrow--out">
      ↗
    </span>
  );
  if (!link.href) {
    return (
      <a className="kit-download" href={mailto(`Meeting planner request: ${what}`)}>
        {link.label}
        <span className="dj-visually-hidden">{`, request the ${what} by email`}</span>
        {arrow}
      </a>
    );
  }
  // A file on this site downloads, like the course descriptions; anything else (the headshots folder) opens in a new tab.
  if (link.href.startsWith("/")) {
    return (
      <a className="kit-download" download href={link.href}>
        {link.label}
        <span className="dj-visually-hidden">{`, download the ${what} (PDF)`}</span>
        {arrow}
      </a>
    );
  }
  return (
    <a className="kit-download" href={link.href} rel="noopener noreferrer" target="_blank">
      {link.label}
      <span className="dj-visually-hidden">{`, ${what} (opens in a new tab)`}</span>
      {arrow}
    </a>
  );
}

/**
 * "Let's make it easy to plan.": the meeting planner resources, then the
 * availability form.
 *
 * The resources come from `plannerResources` (content.ts), their links from
 * `plannerLinks`. "Get the speaker packet" (and row 07) opens the speaker
 * packet form (PacketDialog). The hero's "Meeting Planner Resources" link
 * lands here.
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
<button aria-haspopup="dialog" className="dj-btn dj-btn--dark" data-open-packet type="button">
              Get the speaker packet <span aria-hidden="true">↗</span>
            </button>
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
