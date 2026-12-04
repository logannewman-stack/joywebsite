import type { Scope } from "@/lib/behaviour";
import { setText } from "./text";

/** A row's title: the text of its button without the arrow. */
const label = (button: Element) =>
  [...button.childNodes]
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.textContent)
    .join("")
    .trim();

const two = (n: number) => String(n).padStart(2, "0");

/** The row whose middle is nearest the reading line, just above the middle of the window. */
function closest(rows: HTMLElement[]) {
  const target = window.innerHeight * 0.49;
  let best = 0;
  let distance = Infinity;
  rows.forEach((row, i) => {
    const d = Math.abs(row.getBoundingClientRect().top + row.offsetHeight / 2 - target);
    if (d < distance) {
      distance = d;
      best = i;
    }
  });
  return best;
}

/**
 * The outcomes diagram ("What changes after Dr. Joy speaks") and the course
 * explorer ("Featured Clinical Courses").
 *
 * Choosing a row lights it, and the panel beside it shows that row. On screens
 * wider than 720px both also follow the scroll: the row nearest the reading
 * line is chosen, unless the visitor has just chosen one (2s for the outcomes,
 * 2.5s for the courses).
 *
 * Returns the scroll pass for the caller to run once per frame.
 */
export function initExplorers(root: HTMLElement, scope: Scope): () => void {
  const all = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)];

  // ---- Outcomes ----
  const outcomes = all<HTMLElement>(".outcome");
  const impactShell = root.querySelector<HTMLElement>(".impact-shell");
  const impactMarks = all<SVGElement>(".impact-node, .impact-path");
  const impactTitle = root.querySelector<HTMLElement>(".impact-title");
  const impactCount = root.querySelector<HTMLElement>(".impact-count");
  let impactHold = 0;

  const chooseImpact = (i: number) => {
    if (i < 0 || i >= outcomes.length) return;
    outcomes.forEach((outcome, j) => {
      outcome.classList.toggle("active", j === i);
      outcome.querySelector("button")?.setAttribute("aria-pressed", String(j === i));
    });
    impactMarks.forEach((mark) => mark.classList.toggle("active", Number(mark.dataset.i) === i));
    const button = outcomes[i].querySelector("button");
    if (button) setText(impactTitle, label(button));
    setText(impactCount, `${two(i + 1)} / ${two(outcomes.length)}`);
  };

  outcomes.forEach((outcome, i) =>
    scope.on(outcome.querySelector("button"), "click", () => {
      impactHold = Date.now() + 2000;
      chooseImpact(i);
    }),
  );

  // ---- Courses ----
  const courses = all<HTMLElement>(".course-row");
  const explorer = root.querySelector<HTMLElement>(".course-explorer");
  const drawings = all<SVGGElement>(".art-shape");
  const featureContent = root.querySelector<HTMLElement>(".feature-content");
  const featureTitle = root.querySelector<HTMLElement>(".feature-title");
  const featureDesc = root.querySelector<HTMLElement>(".feature-desc");
  const featureCount = root.querySelector<HTMLElement>(".feature-count");
  const progress = root.querySelector<HTMLElement>(".feature-progress i");
  let course = 0;
  let courseHold = 0;

  /** `again` repeats the entrance even when the course is already showing. */
  const chooseCourse = (i: number, again = false) => {
    if (i < 0 || i >= courses.length || (!again && i === course)) return;
    course = i;
    courses.forEach((row, j) => {
      row.classList.toggle("active", j === i);
      row.querySelector(".course-select")?.setAttribute("aria-pressed", String(j === i));
    });
    const button = courses[i].querySelector(".course-select");
    if (button) setText(featureTitle, label(button));
    setText(featureDesc, courses[i].querySelector("p")?.textContent ?? "");
    setText(featureCount, `${two(i + 1)} / ${two(courses.length)}`);
    if (progress) progress.style.width = `${((i + 1) / courses.length) * 100}%`;
    // Hide every drawing, let the browser notice, then show the chosen one: its strokes draw in again.
    drawings.forEach((drawing) => drawing.classList.remove("active"));
    featureContent?.classList.remove("flash");
    void featureContent?.offsetWidth;
    drawings[i]?.classList.add("active");
    featureContent?.classList.add("flash");
  };

  const pick = (i: number) => {
    courseHold = Date.now() + 2500;
    chooseCourse(i, true);
  };
  courses.forEach((row, i) => scope.on(row.querySelector(".course-select"), "click", () => pick(i)));
  all<HTMLElement>("[data-course-step]").forEach((button) =>
    scope.on(button, "click", () => pick((course + Number(button.dataset.courseStep) + courses.length) % courses.length)),
  );

  chooseImpact(0);
  chooseCourse(0, true);

  // Leave the page as it was served: first row chosen, nothing set inline.
  scope.add(() => {
    chooseImpact(0);
    chooseCourse(0, true);
    featureContent?.classList.remove("flash");
    progress?.style.removeProperty("width");
  });

  return () => {
    if (window.innerWidth <= 720) return;
    const now = Date.now();
    const height = window.innerHeight;
    if (explorer && now > courseHold) {
      const r = explorer.getBoundingClientRect();
      if (r.top < height * 0.58 && r.bottom > height * 0.33) chooseCourse(closest(courses));
    }
    if (impactShell && now > impactHold) {
      const r = impactShell.getBoundingClientRect();
      if (r.top < height * 0.65 && r.bottom > height * 0.25) chooseImpact(closest(outcomes));
    }
  };
}
