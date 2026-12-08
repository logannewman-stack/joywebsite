import Link from "next/link";
import { links } from "@/content/site";

/** 07 / Continue the conversation: the closing lines and the ways onward. */
export function MeetContact() {
  return (
    <section className="section closing" id="meet-contact">
      <div className="dj-wrap closing-grid">
        <div>
          <span className="dj-label">07 / Continue the conversation</span>
          <h2>
            Different perspectives.
            <br />
            Meaningful work.
          </h2>
          <p>Explore how my experience comes together in education, speaking and strategic collaborations.</p>
        </div>
        <div className="closing-links">
          <Link href="/speaking">
            Speaking <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/hands-on-education">
            Hands-On Education <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/industry-collaborations">
            Industry Collaborations <span aria-hidden="true">↗</span>
          </Link>
          <a href={links.instrumental}>
            Consulting <span aria-hidden="true">↗</span>
          </a>
          <Link className="dj-btn dj-btn--dark dj-btn--pill" href={links.contact}>
            Start a Conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
