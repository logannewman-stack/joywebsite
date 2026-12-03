import type { Scope } from "@/lib/behaviour";
import { keyboardFocus, mouseMoved } from "./engaged";

/**
 * The four chapters as the panel shows them (Dr. Joy's wording). Each headline
 * is a list of lines; the last chapter's is the number of years, counted up.
 */
const CHAPTERS = [
  {
    label: "01 / THE BEGINNING",
    overline: "ONE FAMILY. ONE COMMUNITY.",
    headline: ["It started", "with football."],
    caption: "My oldest son started playing at the club.",
  },
  {
    label: "02 / THE QUESTION",
    overline: "A DIFFERENT WAY TO THINK",
    headline: ["If you are going to complain, why not do something about it?"],
    caption: "",
  },
  {
    label: "03 / THE DECISION",
    overline: "FROM WORDS TO ACTION",
    headline: ["I joined", "the board."],
    caption: "Team mom. Cheer commissioner. Football administrator. Executive board secretary.",
  },
  {
    label: "04 / THE COMMITMENT",
    overline: "YEARS OF COMMUNITY SERVICE",
    headline: ["20"],
    caption: "My husband and I are still volunteering.",
  },
] as const;

const YEARS = 20;
const LAST = CHAPTERS.length - 1;
/** How long each chapter stays up while the story plays. */
const DWELL = 3900;
/** The marker's run along the track to the next chapter, and the count up to the years. */
const TRAVEL = 850;
const COUNT = 900;
const PLAY = "▶ Play story";
const PAUSE = "Ⅱ Pause";

const easeOut = (f: number) => 1 - Math.pow(1 - f, 3);

/**
 * The community story: four chapters, shown one at a time in the panel while
 * the marker travels a quarter of the track for each. It plays through once
 * when the panel first comes into view; "Play story" and "Pause" share one
 * button, "Replay" starts again from the first chapter, and choosing a chapter
 * stops the run there.
 */
export function initStory(root: HTMLElement, scope: Scope) {
  const shell = root.querySelector<HTMLElement>("#story-shell");
  const visual = shell?.querySelector<HTMLElement>("#story-visual");
  const words = shell?.querySelector<HTMLElement>("#story-words");
  const main = shell?.querySelector<HTMLElement>("#story-main");
  const label = shell?.querySelector<HTMLElement>("#story-label");
  const overline = shell?.querySelector<HTMLElement>("#story-overline");
  const caption = shell?.querySelector<HTMLElement>("#story-caption");
  const status = shell?.querySelector<HTMLElement>("#story-status");
  const playButton = shell?.querySelector<HTMLButtonElement>("#story-play");
  const replayButton = shell?.querySelector<HTMLButtonElement>("#story-replay");
  const track = shell?.querySelector<SVGPathElement>("#story-track");
  const dot = shell?.querySelector<SVGCircleElement>("#story-dot");
  if (!shell || !visual || !words || !main || !label || !overline || !caption || !status || !playButton || !replayButton || !track || !dot) return;

  const steps = [...shell.querySelectorAll<HTMLButtonElement>(".story-step")];

  let phase = 0;
  let position = 0; // how far round the track the marker is, 0 to 1
  let clock = 0;
  let travelFrame = 0;
  let countFrame = 0;
  let playing = false;
  let automatic = false; // playing because the panel scrolled into view, not because a button was pressed
  let held = false; // a mouse is on the story during an automatic run

  /** Moves the marker along the track to `target` (0 to 1). */
  const travelTo = (target: number) => {
    window.cancelAnimationFrame(travelFrame);
    const begin = performance.now();
    const from = position;
    const length = track.getTotalLength();
    const frame = (time: number) => {
      const f = scope.reduced() ? 1 : Math.min(1, Math.max(0, (time - begin) / TRAVEL));
      position = from + (target - from) * easeOut(f);
      const point = track.getPointAtLength(length * position);
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      if (f < 1) travelFrame = scope.frame(frame);
    };
    travelFrame = scope.frame(frame);
  };

  /** Writes a chapter's headline: its lines, or the years with their plus sign. */
  const writeHeadline = (i: number) => {
    const nodes: Node[] = [];
    CHAPTERS[i].headline.forEach((line, n) => {
      if (n > 0) nodes.push(document.createElement("br"));
      nodes.push(document.createTextNode(line));
    });
    if (i === LAST) {
      const plus = document.createElement("sup");
      plus.textContent = "+";
      nodes.push(plus);
    }
    main.replaceChildren(...nodes);
  };

  /** Counts the years up from nothing while the last chapter is showing. */
  const countYears = () => {
    window.cancelAnimationFrame(countFrame);
    const numeral = main.firstChild;
    const begin = performance.now();
    const frame = (time: number) => {
      if (phase !== LAST || !numeral) return;
      const f = Math.min(1, Math.max(0, (time - begin) / COUNT));
      numeral.nodeValue = String(Math.round(YEARS * easeOut(f)));
      if (f < 1) countFrame = scope.frame(frame);
    };
    countFrame = scope.frame(frame);
  };

  const show = (i: number) => {
    phase = i;
    // The track's drawn length and the meter under the panel follow data-phase in the stylesheet.
    visual.dataset.phase = String(i);
    steps.forEach((step, j) => step.setAttribute("aria-pressed", String(i === j)));
    label.textContent = CHAPTERS[i].label;
    overline.textContent = CHAPTERS[i].overline;
    writeHeadline(i);
    caption.textContent = CHAPTERS[i].caption;
    status.textContent = `Chapter ${i + 1} of ${CHAPTERS.length}`;
    travelTo((i + 1) / CHAPTERS.length);
    // Restart the words' entrance for the new chapter.
    words.classList.remove("change");
    void words.offsetWidth;
    words.classList.add("change");
    if (i === LAST && !scope.reduced()) countYears();
  };

  const stop = () => {
    playing = false;
    automatic = false;
    held = false;
    window.clearTimeout(clock);
    playButton.textContent = PLAY;
  };

  const advance = () => {
    clock = scope.timeout(() => {
      if (!playing) return;
      if (phase < LAST) {
        show(phase + 1);
        advance();
      } else stop();
    }, DWELL);
  };

  const start = (reset: boolean, byItself = false) => {
    stop();
    if (reset || phase === LAST) show(0);
    playing = true;
    automatic = byItself;
    playButton.textContent = PAUSE;
    advance();
  };

  steps.forEach((step, i) =>
    scope.on(step, "click", () => {
      stop();
      show(i);
    }),
  );
  scope.on(playButton, "click", () => (playing ? stop() : start(false)));
  scope.on(replayButton, "click", () => start(true));

  // An automatic run waits while a mouse is on the story and stops when the keyboard arrives.
  scope.on(shell, "pointermove", (event: PointerEvent) => {
    if (!playing || !automatic || held || !mouseMoved(event)) return;
    held = true;
    window.clearTimeout(clock);
  });
  scope.on(shell, "pointerleave", () => {
    if (!held) return;
    held = false;
    if (playing) advance();
  });
  scope.on(shell, "focusin", (event: FocusEvent) => {
    if (playing && automatic && keyboardFocus(event.target)) stop();
  });

  show(0);

  // Play the story once, the first time the panel is on screen.
  if (!scope.reduced() && "IntersectionObserver" in window) {
    const seen = scope.observe(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        seen.disconnect();
        if (!keyboardFocus(shell.querySelector(":focus"))) start(true, true);
      },
      { threshold: 0.45 },
    );
    seen.observe(visual);
  }

  scope.on(document, "visibilitychange", () => {
    if (document.hidden) stop();
  });
  scope.add(() => {
    stop();
    words.classList.remove("change");
  });
}
