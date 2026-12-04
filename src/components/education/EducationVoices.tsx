/**
 * Voices of P3 on marble: four written testimonials, then the nine video testimonials in a
 * strip that scrolls slowly by itself (Pause, previous and next controls; it also stops on
 * hover, focus and while a video plays). The videos load only when played.
 */
export function EducationVoices() {
  return (
    <section className="voices v6 v28-voices" id="voices">
      <div className="dj-wrap">
        <div className="voices-heading">
          <div>
            <span className="dj-label">Voices of P3</span>
            <h2>What participants say.</h2>
          </div>
          <p className="v6-note">Written and video reflections from the P3 community.</p>
        </div>
        <div className="v6-quotes">
          <figure className="v6-q">
            <div aria-hidden="true" className="v6-mark">
              “
            </div>
            <blockquote>
              {
                "I truly enjoyed P3, Dr. Joy! You provided a unique opportunity to get additional hands-on training that isn't always offered with an instrumentation CE."
              }
            </blockquote>
            <figcaption>Hailey Marie Ebue, RDH</figcaption>
          </figure>
          <figure className="v6-q">
            <div aria-hidden="true" className="v6-mark">
              “
            </div>
            <blockquote>
              This is a conference like no other. The hands-on component was like no other. This is what hygiene continuing education has
              been missing.
            </blockquote>
            <figcaption>Amanda Hill</figcaption>
          </figure>
          <figure className="v6-q">
            <div aria-hidden="true" className="v6-mark">
              “
            </div>
            <blockquote>
              For someone who has been in dental hygiene for years, this was an amazing refresher for my instrumentation skills and gave me
              new insight into the new world of digital scanning in the Hygiene workflow.
            </blockquote>
            <figcaption>{"India Chance | P3 Participant & Trainer"}</figcaption>
          </figure>
          <figure className="v6-q">
            <div aria-hidden="true" className="v6-mark">
              “
            </div>
            <blockquote>
              {"Very helpful with easily forgotten tips and practice aspects. I'm excited to apply what I've learned!"}
            </blockquote>
            <figcaption>Jordan Crenwelge | P3 Participant</figcaption>
          </figure>
        </div>
        <div className="v6-vhead">
          <span className="dj-label dj-label--plain">VIDEO TESTIMONIALS</span>
        </div>
        <p className="p12-intro">Select any video to hear directly from a P3 participant.</p>
        <div className="p13-controls">
          <span aria-live="polite" className="p13-count">
            9 participant videos
          </span>
          <div>
            <button className="voice-btn v28-pause" type="button" aria-pressed="false" aria-label="Pause mosaic scrolling">
              Pause
            </button>
            <button aria-label="Previous testimonials" className="voice-btn" id="p13-prev" type="button">
              ←
            </button>
            <button aria-label="Next testimonials" className="voice-btn" id="p13-next" type="button">
              →
            </button>
          </div>
        </div>
        <div
          aria-label="Nine P3 participant video testimonials"
          className="v6-videos p12-videos p13-carousel"
          id="p13-video-carousel"
          tabIndex={0}
        >
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 3, October 2026"
                controls
                playsInline
                poster="/media/education/testimonial-3-oct-2026-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-3-oct-2026.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>October 2026</small>
              </div>
              <span>0:55</span>
            </figcaption>
          </figure>
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 5, April 2025"
                controls
                playsInline
                poster="/media/education/testimonial-5-apr-2025-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-5-apr-2025.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>April 2025</small>
              </div>
              <span>0:23</span>
            </figcaption>
          </figure>
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 7, June 2025"
                controls
                playsInline
                poster="/media/education/testimonial-7-jun-2025-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-7-jun-2025.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>June 2025</small>
              </div>
              <span>0:41</span>
            </figcaption>
          </figure>
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 9, November 2025"
                controls
                playsInline
                poster="/media/education/testimonial-9-nov-2025-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-9-nov-2025.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>November 2025</small>
              </div>
              <span>0:50</span>
            </figcaption>
          </figure>
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 8, November 2025"
                controls
                playsInline
                poster="/media/education/testimonial-8-nov-2025-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-8-nov-2025.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>November 2025</small>
              </div>
              <span>1:18</span>
            </figcaption>
          </figure>
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 6, June 2025"
                controls
                playsInline
                poster="/media/education/testimonial-6-jun-2025-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-6-jun-2025.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>June 2025</small>
              </div>
              <span>0:30</span>
            </figcaption>
          </figure>
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 1, October 2026"
                controls
                playsInline
                poster="/media/education/testimonial-1-oct-2026-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-1-oct-2026.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>October 2026</small>
              </div>
              <span>0:23</span>
            </figcaption>
          </figure>
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 4, April 2025"
                controls
                playsInline
                poster="/media/education/testimonial-4-apr-2025-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-4-apr-2025.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>April 2025</small>
              </div>
              <span>0:17</span>
            </figcaption>
          </figure>
          <figure className="p12-video">
            <div className="p12-frame">
              <video
                aria-label="P3 participant testimonial 2, October 2026"
                controls
                playsInline
                poster="/media/education/testimonial-2-oct-2026-poster.webp"
                preload="none"
              >
                <source src="/media/education/testimonial-2-oct-2026.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>October 2026</small>
              </div>
              <span>0:30</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
