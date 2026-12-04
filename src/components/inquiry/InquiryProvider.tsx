"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { InquiryTopic } from "@/content/integrations";
import { site } from "@/content/site";
import { IconClose } from "./icons";
import { focusFirst, inertOutside, lockScroll, prefersReducedMotion, trapTab } from "./modal";

/*
 * The inquiry slide-over, brought over from the live site. This file is on
 * every page, so it stays small: the context, InquiryButton and the dimmed
 * backdrop. The panel itself (topic picker, forms) is a separate chunk,
 * fetched when a visitor shows intent (hover, focus or touch on an
 * InquiryButton) or opens it. Styles: styles/inquiry.css.
 */

export type OpenOptions = {
  /** Limit the topic picker to these topics, e.g. only the two manufacturer categories. */
  choices?: InquiryTopic[];
  /** Starting values for the form, by field name, e.g. { event_name: "Spring Meeting" }. */
  preset?: Record<string, string>;
  /** Speaking form: the program to preselect in "Program of interest" (a title from programTitles). */
  program?: string;
  /** A page's own approved line to show as the panel intro for the view it opens on. */
  intro?: string;
  /** Where focus returns on close. Defaults to the element that opened the panel. */
  returnFocus?: HTMLElement | null;
};

/** What the panel was opened with. `type: null` shows the topic picker. */
export type PanelRequest = {
  id: number;
  type: InquiryTopic | null;
  choices: InquiryTopic[] | null;
  preset: Record<string, string>;
  intro: string | null;
};
export type PanelProps = { request: PanelRequest; closing: boolean; close: () => void };

type Ctx = { open: (topic?: InquiryTopic, opts?: OpenOptions) => void; preload: () => void; ready: boolean };

const InquiryCtx = createContext<Ctx>({ open: () => {}, preload: () => {}, ready: false });

/** Opens the inquiry panel from anywhere inside the site shell: `useInquiry().open("speaking")`. */
export const useInquiry = () => useContext(InquiryCtx);

const loadPanel = () => import("./InquiryPanel").then((m) => m.default as ComponentType<PanelProps>);
let panelPromise: Promise<ComponentType<PanelProps>> | null = null;
function getPanel() {
  panelPromise ??= loadPanel().catch((err) => {
    panelPromise = null; // allow a retry on the next open
    throw err;
  });
  return panelPromise;
}
const preload = () => void getPanel().catch(() => {});

/** Matches the sheet's exit transition in styles/inquiry.css. */
const EXIT_MS = 320;

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<PanelRequest | null>(null);
  const [closing, setClosing] = useState(false);
  const [Panel, setPanel] = useState<ComponentType<PanelProps> | null>(null);
  const [failed, setFailed] = useState(false);
  const returnTo = useRef<HTMLElement | null>(null);
  const seq = useRef(0);

  const open = useCallback((topic?: InquiryTopic, opts?: OpenOptions) => {
    returnTo.current = opts?.returnFocus ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    seq.current += 1;
    setRequest({
      id: seq.current,
      type: !topic || topic === "general" ? null : topic,
      choices: opts?.choices?.length ? opts.choices : null,
      preset: { ...opts?.preset, ...(opts?.program ? { program: opts.program } : {}) },
      intro: opts?.intro || null,
    });
    setClosing(false);
    setFailed(false);
    getPanel().then(
      (C) => setPanel(() => C),
      () => setFailed(true),
    );
  }, []);

  const close = useCallback(() => setClosing(true), []);

  // While open: the page behind stays put, and Escape closes from anywhere.
  useEffect(() => {
    if (!request || closing) return;
    const unlock = lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.isComposing) return;
      e.preventDefault();
      close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      unlock();
      document.removeEventListener("keydown", onKey);
    };
  }, [request, closing, close]);

  // Closing: focus goes back where it came from (the panel has already released
  // the inert background in its own cleanup), then the panel unmounts after its exit.
  useEffect(() => {
    if (!closing) return;
    focusFirst(returnTo.current, document.querySelector<HTMLElement>(".dj-menu-toggle"), document.querySelector<HTMLElement>(".dj-brand"));
    const t = window.setTimeout(
      () => {
        setRequest(null);
        setClosing(false);
      },
      prefersReducedMotion() ? 0 : EXIT_MS,
    );
    return () => window.clearTimeout(t);
  }, [closing]);

  const value = useMemo(() => ({ open, preload, ready: true }), [open]);

  return (
    <InquiryCtx.Provider value={value}>
      {children}
      {request && (
        <div className="inq-root" data-inquiry-root>
          <div aria-hidden="true" onClick={close} className={closing ? "inq-backdrop is-closing" : "inq-backdrop"} />
          {Panel ? (
            <Panel key={request.id} request={request} closing={closing} close={close} />
          ) : failed ? (
            <PanelUnavailable close={close} />
          ) : null}
        </div>
      )}
    </InquiryCtx.Provider>
  );
}

/** Shown only if the panel's code could not be fetched (offline, or a stale page after a release). */
function PanelUnavailable({ close }: { close: () => void }) {
  const sheet = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const restore = inertOutside([sheet.current?.parentElement]);
    const onKey = (e: KeyboardEvent) => trapTab(e, [sheet.current]);
    document.addEventListener("keydown", onKey);
    heading.current?.focus();
    return () => {
      restore();
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <div ref={sheet} role="dialog" aria-modal="true" aria-labelledby="inquiry-unavailable" className="inq-sheet">
      <div className="inq-bar">
        <span className="dj-label dj-label--plain">Inquiry</span>
        <button type="button" className="inq-close" onClick={close} aria-label="Close">
          <IconClose />
        </button>
      </div>
      <div className="inq-body">
        <h2 ref={heading} id="inquiry-unavailable" tabIndex={-1} className="inq-title">
          Start a Conversation
        </h2>
        <p className="inq-lead">
          This form didn’t load. Please email <a href={`mailto:${site.email.toLowerCase()}`}>{site.email}</a>.
        </p>
      </div>
    </div>
  );
}

/** How an InquiryButton looks: the site's shared button classes, or none (the page styles it with className). */
export type InquiryButtonVariant = "dark" | "light" | "on-dark" | "on-dark-outline" | "link" | "plain";

const variantClass: Record<InquiryButtonVariant, string> = {
  dark: "dj-btn dj-btn--dark",
  light: "dj-btn dj-btn--light",
  "on-dark": "dj-btn dj-btn--on-dark dj-btn--dark",
  "on-dark-outline": "dj-btn dj-btn--on-dark dj-btn--light",
  link: "dj-link",
  plain: "",
};

/**
 * Anything that opens the inquiry panel, preset to a topic.
 *
 *   <InquiryButton topic="speaking">Submit a Speaking Inquiry <span aria-hidden="true">↗</span></InquiryButton>
 *   <InquiryButton topic="speaking" program="GLP-1s in Your Chair" variant="link">Inquire</InquiryButton>
 *   <InquiryButton topic="partnership" variant="plain" className="ic-cta" href={mailto("Industry partnership")}>…</InquiryButton>
 *
 * Without `topic` (or with "general") the panel opens on the topic picker.
 * With `href` it is a link to that address (a mailto, or a section) that opens
 * the panel instead once scripts are running, so it still goes somewhere useful
 * without them. Children are rendered as given: include the design's own arrow.
 */
export function InquiryButton({
  topic,
  variant = "dark",
  className = "",
  children,
  program,
  preset,
  choices,
  intro,
  href,
  onClick,
}: {
  /** The form to open. Omit for the "Start a Conversation" topic picker. */
  topic?: InquiryTopic;
  /** The shared button style to use; "plain" adds none, for a page's own classes. Default "dark". */
  variant?: InquiryButtonVariant;
  /** Extra classes (a page's own), added after the variant's. */
  className?: string;
  children: ReactNode;
  /** Speaking form: preselects this program (a title from programTitles). Implies topic "speaking". */
  program?: string;
  /** Starting values for the form, by field name. */
  preset?: Record<string, string>;
  /** Limits the topic picker to these topics (only when `topic` is omitted). */
  choices?: InquiryTopic[];
  /** The page's own approved line for the panel intro, e.g. the section text beside the button. */
  intro?: string;
  /** Renders a link to this address that opens the panel when scripts run (a no-script fallback). */
  href?: string;
  /** Called on click, before the panel opens (e.g. to close a menu). */
  onClick?: () => void;
}) {
  const { open, preload, ready } = useInquiry();
  const classes = ["inq-trigger", variantClass[variant], className].filter(Boolean).join(" ");
  const handle = (e: MouseEvent<HTMLElement>) => {
    onClick?.();
    if (!ready) return; // no panel on this page: a link simply goes where it points
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // let a modified click open the link
    e.preventDefault();
    open(topic ?? (program ? "speaking" : undefined), { choices, preset, program, intro, returnFocus: e.currentTarget });
  };
  if (href) {
    return (
      <a href={href} className={classes} aria-haspopup="dialog" onClick={handle} onPointerEnter={preload} onFocus={preload}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} aria-haspopup="dialog" onClick={handle} onPointerEnter={preload} onFocus={preload}>
      {children}
    </button>
  );
}
