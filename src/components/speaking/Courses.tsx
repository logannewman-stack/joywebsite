import { InquiryButton } from "@/components/inquiry";
import { CourseArt } from "./CourseArt";
import { courses } from "./content";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * "Featured Clinical Courses": the numbered list on the left drives the
 * explorer panel on the right (choose a course, step with the arrows, or
 * scroll and the panel follows). Each course links its outline (where there is
 * one) and opens the speaking inquiry with the course chosen.
 */
export function Courses() {
  const first = courses[0];
  return (
    <section className="courses" id="courses">
      <div className="container">
        <div className="split-heading motion-reveal">
          <div>
            <div className="dj-label">Clinical education</div>
            <h2 className="section-title">Featured Clinical Courses</h2>
          </div>
          <p>Evidence-based programs for dental professionals, with a focus on clinical decisions and practical application.</p>
        </div>
        <div className="course-explorer">
          <div className="course-list">
            {courses.map((course, i) => (
              <article className={i === 0 ? "course-row active" : "course-row"} data-course={i} key={course.title}>
                <span className="course-index">{two(i + 1)}</span>
                <div>
                  <h3>
                    <button aria-pressed={i === 0} className="course-select" type="button">
                      {course.title}
                      <span aria-hidden="true">↗</span>
                    </button>
                  </h3>
                  <p>{course.description}</p>
                </div>
                <div className="course-actions">
                  {/* "Course details" only where the course has its PDF. */}
                  {course.pdf ? (
                    <a className="dj-link course-link" href={course.pdf} rel="noopener noreferrer" target="_blank">
                      Course details <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                  {/* Opens the speaking inquiry with this course chosen as the program of interest. */}
                  <InquiryButton className="course-inquire" program={course.title} topic="speaking" variant="plain">
                    Inquire<span className="dj-visually-hidden">{` about ${course.title}`}</span> <span aria-hidden="true">↗</span>
                  </InquiryButton>
                </div>
              </article>
            ))}
          </div>
          <aside aria-label="Course explorer" className="course-feature">
            <div className="feature-top">
              <span>CLINICAL COURSE EXPLORER</span>
              <span className="feature-count">{`01 / ${two(courses.length)}`}</span>
            </div>
            <CourseArt />
            <div aria-live="polite" className="feature-content">
              <div className="motion-kicker">FEATURED COURSE</div>
              <h3 className="feature-title">{first.title}</h3>
              <p className="feature-desc">{first.description}</p>
            </div>
            <div aria-hidden="true" className="feature-progress">
              <i />
            </div>
            <div className="feature-controls">
              <button aria-label="Previous course" data-course-step="-1" type="button">
                <span aria-hidden="true">←</span>
              </button>
              <span>Explore the topics</span>
              <button aria-label="Next course" data-course-step="1" type="button">
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
