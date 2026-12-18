import Link from "next/link";
import { categoryLine } from "@/lib/cms/categories";
import { getPosts } from "@/lib/cms/posts";

/**
 * The small symbol on each card, by position. None is an arrow (Dr. Joy,
 * December 7: an arrow there reads as a link of its own).
 */
const SYMBOLS = ["✦", "◇", "◎"];

const two = (n: number) => String(n).padStart(2, "0");

/**
 * "Perspectives", Dr. Joy's blog, on marble: the three newest posts, each card
 * leading to its post (src/lib/cms/posts.ts; she adds posts in the Studio).
 * Once the blog has more than three posts, "See all posts" under the cards
 * leads to every post, with the categories to narrow them (/insights/all).
 */
export async function InsightsJournal() {
  const all = await getPosts();
  const posts = all.slice(0, 3);
  return (
    <section className="is-section is-journal" id="journal">
      <div className="dj-wrap">
        <div className="is-head-row reveal">
          <div>
            <span className="dj-label">01 / The Blog</span>
            <h2>Perspectives</h2>
            <p className="ins-byline">by Dr. Joy</p>
          </div>
          <p>
            Clinical practice, education, and the evolving landscape of dental hygiene. A space to examine the evidence, challenge
            conventional thinking, and continue conversations that matter to our profession.
          </p>
        </div>
        <div className="ins-editorial-bar reveal">
          <span className="dj-label dj-label--plain ins-editorial-mark">What I write about</span>
          <p>Clinical care. Education. The profession. Mindset.</p>
        </div>
        <ul className="is-post-grid" role="list">
          {posts.map((post, i) => (
            <li className="is-post reveal" key={post.slug}>
              <span aria-hidden="true" className="ins-post-symbol">
                {SYMBOLS[i % SYMBOLS.length]}
              </span>
              <div className="post-meta">
                <span>{categoryLine(post.categories)}</span>
                <span>{two(i + 1)}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="post-bottom">
                {/* The link covers the whole card (insights.css), so the card answers a click anywhere. */}
                <Link className="is-post-link" href={`/insights/${post.slug}`}>
                  Read the post<span className="dj-visually-hidden">{`: ${post.title}`}</span> <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
        {all.length > posts.length ? (
          <p className="ins-all-posts reveal">
            <Link className="dj-btn dj-btn--dark" href="/insights/all">
              See all posts <span aria-hidden="true">↗</span>
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
