/**
 * The nine participant videos, in the approved order. `captions` takes an English WebVTT file
 * (e.g. "/media/education/testimonial-3-oct-2026.en.vtt"), shown as the video's captions; none
 * exist yet, so each is null until the caption files are supplied. The two dentists have their
 * own section ("What dentists say.", EducationDentists) and are not in this gallery.
 */
const PARTICIPANT_VIDEOS: { file: string; number: number; date: string; length: string; captions: string | null }[] = [
  { file: "testimonial-3-oct-2026", number: 3, date: "October 2026", length: "0:55", captions: null },
  { file: "testimonial-5-apr-2025", number: 5, date: "April 2025", length: "0:23", captions: null },
  { file: "testimonial-7-jun-2025", number: 7, date: "June 2025", length: "0:41", captions: null },
  { file: "testimonial-9-nov-2025", number: 9, date: "November 2025", length: "0:50", captions: null },
  { file: "testimonial-8-nov-2025", number: 8, date: "November 2025", length: "1:18", captions: null },
  { file: "testimonial-6-jun-2025", number: 6, date: "June 2025", length: "0:30", captions: null },
  { file: "testimonial-1-oct-2026", number: 1, date: "October 2026", length: "0:23", captions: null },
  { file: "testimonial-4-apr-2025", number: 4, date: "April 2025", length: "0:17", captions: null },
  { file: "testimonial-2-oct-2026", number: 2, date: "October 2026", length: "0:30", captions: null },
];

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
            <figcaption>Amanda Hill, RDH</figcaption>
          </figure>
          <figure className="v6-q">
            <div aria-hidden="true" className="v6-mark">
              “
            </div>
            <blockquote>
              For someone who has been in dental hygiene for years, this was an amazing refresher for my instrumentation skills and gave me
              new insight into the new world of digital scanning in the hygiene workflow.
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
      </div>
      {/* The row of videos runs the full width of the screen; its first video lines up with the content above. */}
      <div
        aria-label="Nine P3 participant video testimonials"
        className="v6-videos p12-videos p13-carousel"
        id="p13-video-carousel"
        tabIndex={0}
      >
        {PARTICIPANT_VIDEOS.map((v) => (
          <figure className="p12-video" key={v.file}>
            <div className="p12-frame">
              <video
                aria-label={`P3 participant testimonial ${v.number}, ${v.date}`}
                controls
                playsInline
                poster={`/media/education/${v.file}-poster.webp`}
                preload="none"
              >
                <source src={`/media/education/${v.file}.mp4`} type="video/mp4" />
                {v.captions && <track kind="captions" src={v.captions} srcLang="en" label="English" default />}
                Your browser does not support embedded video.
              </video>
              <button aria-label="Play participant testimonial" className="p14-play" type="button">
                <span aria-hidden="true">▶</span>
              </button>
            </div>
            <figcaption>
              <div>
                <strong>P3 Participant</strong>
                <small>{v.date}</small>
              </div>
              <span>{v.length}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
