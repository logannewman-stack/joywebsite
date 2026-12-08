import Image from "next/image";
import { zoomed } from "@/lib/image-sizes";
import { featuredEpisode as episode, podcastAppearances, podcastQuote as quote } from "./content";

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

/** The play triangle, drawn so it looks the same on every device. */
function PlayIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20">
      <path d="M5 2.5v15l13-7.5z" />
    </svg>
  );
}

/**
 * Podcast conversations.
 *
 * The featured episode is the section's centrepiece: the recording across the
 * content column with its details in a slim column beside it (beneath it on
 * smaller screens). Until the visitor presses play it shows the episode's own
 * cover frame; pressing play puts the player in its place (InsightsBehaviour).
 * Without scripts the cover frame links to the recording. The nine appearances
 * follow in the same ruled, open style, three rows of three. All of it comes
 * from content.ts.
 */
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

        <div className="ins-feature" id="featured-episode">
          {/* The recording wipes in from the top, as the portrait it replaces did. */}
          <div className="ins-stage img-reveal">
            <div className="ins-video-shell" data-player={episode.embed} data-player-title={episode.playerTitle}>
              <a className="ins-poster" data-play-episode href={episode.watch} rel="noopener noreferrer" target="_blank">
                <Image
                  alt=""
                  src={episode.poster}
                  fill
                  quality={90}
                  sizes={zoomed(872, "(max-width: 1100px) 100vw")}
                />
                <span aria-hidden="true" className="ins-poster-play">
                  <PlayIcon />
                </span>
                <span className="dj-visually-hidden">{`Play episode: ${episode.episode}`}</span>
              </a>
            </div>
          </div>

          <div className="ins-episode reveal">
            <div className="ins-episode-intro">
              <div className="ins-listen-head">
                <span className="dj-label">{"Listen & learn"}</span>
                <span aria-hidden="true" className="ins-episode-icon">
                  ◉
                </span>
              </div>
              <h3>Stay for the conversation.</h3>
              <figure className="ins-quote">
                <blockquote>
                  <p>{`“${quote.text}”`}</p>
                </blockquote>
                <figcaption>
                  {`${quote.by}, `}
                  <a href={quote.href} rel="noopener noreferrer" target="_blank">
                    {quote.source}
                    <span className="dj-visually-hidden"> (opens the recording at this moment, in a new tab)</span>
                    <span aria-hidden="true"> ↗</span>
                  </a>
                </figcaption>
              </figure>
              <p>Select the featured episode below and watch the recording right here.</p>
              <div className="ins-wave-row">
                <div aria-hidden="true" className="ins-wave">
                  {WAVE_BARS.map((bar) => (
                    <i key={bar} />
                  ))}
                </div>
                <WaveToggle />
              </div>
            </div>
            <div className="ins-episode-detail">
              <div className="ins-now">
                <span>NOW FEATURED</span>
                <strong>{episode.episode}</strong>
              </div>
              <dl className="ins-facts">
                <div>
                  <dt>Show</dt>
                  <dd>{episode.show}</dd>
                </div>
                <div>
                  <dt>Date</dt>
                  <dd>{episode.date}</dd>
                </div>
                <div>
                  <dt>With</dt>
                  <dd>{episode.with}</dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd>{episode.format}</dd>
                </div>
              </dl>
              {/* Plays the recording in the frame; shown only when scripts run (the frame itself is a link without them). */}
              <button className="dj-btn dj-btn--dark ins-play" data-play-episode type="button">
                Play episode
                <span className="dj-visually-hidden">{`: ${episode.episode}`}</span>
                <PlayIcon />
              </button>
            </div>
          </div>
        </div>

        <div className="ins-episode-heading reveal">
          <span className="dj-label">Podcast appearances</span>
          <p>Selected conversations across the profession.</p>
        </div>
        <ul className="ins-podcast-grid" role="list">
          {podcastAppearances.map((item) => (
            <li className="reveal" key={item.href}>
              <span className="ins-tag">{item.date}</span>
              <h3>{item.show}</h3>
              <p>{item.episode}</p>
              <a className="dj-link" href={item.href} rel="noopener noreferrer" target="_blank">
                Open recording
                <span className="dj-visually-hidden">{`: ${item.show}, ${item.episode} (opens in a new tab)`}</span> <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="ins-pod-foot">Explore the featured recording and selected podcast appearances.</p>
      </div>
    </section>
  );
}
