import Image from "next/image";

/** The 26 bars of the panel's waveform, as designed. */
const WAVE_BARS = Array.from({ length: 26 }, (_, index) => index);

/**
 * Pause control for the waveform, which otherwise moves for as long as the page
 * is open. The design has none; it is added so the motion can be stopped
 * (InsightsBehaviour wires it up). The icon is drawn in CSS.
 */
function WaveToggle() {
  return (
    <button aria-label="Pause the waveform animation" aria-pressed="false" className="ins-wave-toggle" type="button">
      <span aria-hidden="true" className="ins-wave-toggle-icon" />
    </button>
  );
}

/** Podcast conversations: the featured recording beside Dr. Joy's portrait, then six appearances. */
export function InsightsPodcasts() {
  return (
    <section className="is-section is-podcast" id="podcasts">
      <div className="dj-wrap">
        <div className="is-podcast-top reveal">
          <div>
            <span className="dj-label">03 / Conversations</span>
            <h2>
              On the mic.
              <br />
              In the conversation.
            </h2>
          </div>
          <p className="is-intro">
            A selection of podcast conversations on clinical care, education, professional growth, and the business of dental hygiene.
          </p>
        </div>
        <div className="ins-listen-layout">
          <div className="ins-listen-image img-reveal">
            <Image
              alt="Dr. Joy Void-Holmes, DHSc, RDH, in a reflective portrait"
              src="/media/insights/podcast-dr-joy-portrait.jpg"
              width={680}
              height={1020}
              quality={90}
              sizes="(max-width: 600px) calc(100vw - 48px), (max-width: 860px) 240px, 30vw"
            />
            <span className="ins-corner-label">DR. JOY / IN CONVERSATION</span>
          </div>
          <div className="ins-listen-panel reveal">
            <div className="ins-listen-head">
              <span className="dj-label">{"Listen & learn"}</span>
              <span aria-hidden="true" className="ins-episode-icon">
                ◉
              </span>
            </div>
            <h3>Stay for the conversation.</h3>
            <p>Select the featured episode below and watch the recording right here.</p>
            <div className="ins-wave-row">
              <div aria-hidden="true" className="ins-wave">
                {WAVE_BARS.map((bar) => (
                  <i key={bar} />
                ))}
              </div>
              <WaveToggle />
            </div>
            <div className="ins-video-shell">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                src="https://www.youtube-nocookie.com/embed/n4wiHVzLPgg"
                title="Profitable Hygiene with Dr. Joy Void-Holmes and Dr. Glenn Vo"
              />
            </div>
            <div className="ins-now">
              <span>NOW FEATURED</span>
              <strong>Profitable Hygiene</strong>
              <small>Nifty Thrifty Dentists · January 2026 · Playable video episode</small>
            </div>
          </div>
        </div>
        <div className="ins-episode-heading reveal">
          <span className="dj-label">Podcast appearances</span>
          <p>Selected conversations across the profession.</p>
        </div>
        <div className="ins-podcast-grid">
          <article className="reveal">
            <span className="ins-tag">JULY 2026</span>
            <h3>The Dental Handoff</h3>
            <p>With Dr. Kelly Tanner.</p>
            <small data-review-note>Episode link not yet available</small>
          </article>
          <article className="reveal">
            <span className="ins-tag">JULY 2026</span>
            <h3>Tooth or Dare Podcast</h3>
            <p>Recorded at RDH Under One Roof.</p>
            <small data-review-note>Episode link not yet available</small>
          </article>
          <article className="reveal">
            <span className="ins-tag">JUNE 2026</span>
            <h3>Dental Office Rescue Podcast</h3>
            <p>With Linda Kane.</p>
            <small data-review-note>Episode link not yet available</small>
          </article>
          <article className="reveal">
            <span className="ins-tag">FEBRUARY 2026</span>
            <h3>The Dr. Phil Klein Dental Podcast</h3>
            <p>Viva Learning.</p>
            <small data-review-note>Episode link not yet available</small>
          </article>
          <article className="reveal ins-playable">
            <span className="ins-tag">JANUARY 2026 · WATCH HERE</span>
            <h3>Nifty Thrifty Dentists</h3>
            <p>“Profitable Hygiene,” with Dr. Glenn Vo.</p>
            <a className="dj-link" href="https://www.youtube.com/watch?v=n4wiHVzLPgg" rel="noopener noreferrer" target="_blank">
              Open recording <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className="reveal">
            <span className="ins-tag">OCTOBER 2025</span>
            <h3>Brush with Britt Podcast</h3>
            <p>100th episode.</p>
            <small data-review-note>Episode link not yet available</small>
          </article>
        </div>
        <p className="ins-pod-foot">Explore the featured recording and selected podcast appearances.</p>
      </div>
    </section>
  );
}
