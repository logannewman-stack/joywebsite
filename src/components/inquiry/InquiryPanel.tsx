"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { consultingChoice, inquiryTypes, interestChoices, type InquiryTopic, type InquiryType } from "@/content/integrations";
import { links } from "@/content/site";
import { InquiryForm, successMessage } from "./InquiryForm";
import { IconCheck, IconClose } from "./icons";
import { inertOutside, trapTab } from "./modal";
import type { PanelProps } from "./InquiryProvider";

/*
 * The inquiry slide-over: a modal dialog with the topic picker, the route
 * that leaves for Instrumental and the forms. Loaded on demand by
 * InquiryProvider.
 *
 * Motion: the sheet slides in from the right, then each view's content
 * settles in block by block (styles/inquiry.css; a change of view remounts
 * the settling block so it plays again). Instant with reduced motion.
 *
 * Focus: on open and after every change of view (topic picked, All topics,
 * sent) the body scrolls to the top and focus goes to the view's heading;
 * going back to the picker focuses the topic just left. Tab stays inside the
 * panel and the page behind is inert. Escape and closing are handled by the
 * provider, which returns focus to the button that opened the panel.
 */

export default function InquiryPanel({ request, closing, close }: PanelProps) {
  const [choice, setChoice] = useState<InquiryTopic | null>(request.type);
  const [left, setLeft] = useState<InquiryTopic | null>(null); // the topic just left, refocused in the picker
  const [sent, setSent] = useState<InquiryType | null>(null);
  const [allTopics, setAllTopics] = useState(false); // a limited picker expanded to every topic
  const sheet = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const limited = !!request.choices && !allTopics;
  // A page's own intro line applies to the view the panel opened on.
  const ownIntro = request.intro && choice === request.type && !sent && !allTopics ? request.intro : null;
  const title = sent
    ? "Thank you."
    : choice === null
      ? inquiryTypes.general.title
      : choice === "consulting"
        ? "Consulting"
        : inquiryTypes[choice].title;
  const intro =
    ownIntro ??
    (sent
      ? successMessage(sent)
      : choice === null
        ? inquiryTypes.general.intro
        : choice === "consulting"
          ? consultingChoice.note
          : inquiryTypes[choice].intro);

  // Modal while open: the page behind is inert and Tab cycles inside the panel.
  // Released as soon as closing starts, so focus can return to the page.
  useEffect(() => {
    if (closing) return;
    const restore = inertOutside([sheet.current?.parentElement]);
    const onKey = (e: KeyboardEvent) => trapTab(e, [sheet.current]);
    document.addEventListener("keydown", onKey);
    return () => {
      restore();
      document.removeEventListener("keydown", onKey);
    };
  }, [closing]);

  // Each view starts at the top with focus on its heading.
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
    const previous = choice === null && left ? sheet.current?.querySelector<HTMLElement>(`[data-choice="${left}"]`) : null;
    if (previous) previous.focus();
    else heading.current?.focus({ preventScroll: true });
  }, [choice, left, sent, allTopics]);

  const pick = (c: InquiryTopic) => {
    setLeft(null);
    setChoice(c);
  };
  const back = () => {
    setLeft(choice);
    setChoice(null);
  };

  return (
    <div
      ref={sheet}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-title"
      aria-describedby={intro ? "inquiry-intro" : undefined}
      inert={closing}
      className={closing ? "inq-sheet is-closing" : "inq-sheet"}
    >
      <div className="inq-bar">
        {(choice !== null || limited) && !sent ? (
          <button type="button" className="inq-back" onClick={choice !== null ? back : () => setAllTopics(true)}>
            <span aria-hidden="true">←</span> All topics
          </button>
        ) : (
          <span className="dj-label dj-label--plain">Inquiry</span>
        )}
        <button type="button" className="inq-close" onClick={close} aria-label="Close">
          <IconClose />
        </button>
      </div>

      <div ref={body} className="inq-body">
        {/* Keyed by view: a new view mounts fresh, so its blocks settle in again. */}
        <div key={`${sent ? "sent" : (choice ?? "picker")}${allTopics ? "-all" : ""}`} className="inq-settle">
          {sent && (
            <span className="inq-badge">
              <IconCheck />
            </span>
          )}
          <h2 ref={heading} id="inquiry-title" tabIndex={-1} className="inq-title">
            {title}
          </h2>
          {intro && (
            <p id="inquiry-intro" className="inq-lead">
              {intro}
            </p>
          )}

          <div className="inq-view">
            {sent ? (
              <button type="button" onClick={close} className="dj-btn dj-btn--light">
                Close
              </button>
            ) : choice === null ? (
              <Picker choices={limited && request.choices ? request.choices : interestChoices} onPick={pick} />
            ) : choice === "consulting" ? (
              <Link href={links.instrumental} onClick={close} className="dj-btn dj-btn--dark">
                Visit Instrumental <span aria-hidden="true">↗</span>
              </Link>
            ) : (
              <InquiryForm
                key={choice}
                type={choice}
                preset={choice === request.type ? request.preset : undefined}
                onSent={() => setSent(choice)}
              />
            )}
          </div>
        </div>

        {/* Read out after a successful send; present from the start so screen readers notice the change. */}
        <p aria-live="polite" className="dj-visually-hidden">
          {sent ? successMessage(sent) : ""}
        </p>
      </div>
    </div>
  );
}

function Picker({ choices, onPick }: { choices: InquiryTopic[]; onPick: (c: InquiryTopic) => void }) {
  return (
    <fieldset className="inq-picker">
      <legend className="dj-label dj-label--plain">What can I help with?</legend>
      <ul className="inq-settle-list">
        {choices.map((c, i) => (
          <li key={c}>
            <button type="button" data-choice={c} onClick={() => onPick(c)}>
              <span className="inq-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="inq-topic">{c === "consulting" ? consultingChoice.label : inquiryTypes[c].label}</span>
              <span className="inq-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
