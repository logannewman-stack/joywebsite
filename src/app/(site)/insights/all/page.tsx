import type { Metadata } from "next";
import Link from "next/link";
import { categoryLine, POST_CATEGORIES } from "@/lib/cms/categories";
import { getPosts } from "@/lib/cms/posts";
import "@/styles/pages/insights.css";

export const metadata: Metadata = {
  title: "Perspectives: all posts",
  description: "Every post on Dr. Joy's blog: clinical care, education, the profession and mindset.",
};

/** The same small symbols as the cards on Insights, by position. */
const SYMBOLS = ["✦", "◇", "◎"];

/** "The Profession" → "the-profession": a category as a filter id and a card token. */
const token = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Perspectives, every post (/insights/all): the blog's cards as on Insights, newest first, with
 * the four categories to narrow them. Insights shows the three newest and links here once the
 * blog has more than three.
 *
 * The filter is a row of radio buttons; the CSS below hides the cards outside the chosen
 * category (:has), so it works without scripts and from the keyboard (arrow keys). Only
 * categories with posts are offered. The cards are numbered by CSS, so the numbers run on
 * from 01 in every view.
 */
export default async function AllPostsPage() {
  const posts = await getPosts();
  const categories = POST_CATEGORIES.filter((c) => posts.some((p) => p.categories.includes(c)));
  const filters = POST_CATEGORIES.map(
    (c) => `.pg-posts:has(#posts-${token(c)}:checked) .is-post:not([data-cats~="${token(c)}"]) { display: none; }`,
  ).join("\n");
  const count = (n: number) => `${n} ${n === 1 ? "post" : "posts"}`;

  return (
    <main className="pg-insights pg-posts" id="pg-posts">
      <style>{filters}</style>
      <header className="posts-head">
        <div className="dj-wrap">
          <span className="dj-label dj-label--on-dark">The Blog</span>
          <h1>Perspectives</h1>
          <p className="posts-intro">
            Clinical practice, education, and the evolving landscape of dental hygiene. A space to examine the evidence, challenge
            conventional thinking, and continue conversations that matter to our profession.
          </p>
          <p className="posts-byline">by Dr. Joy</p>
        </div>
      </header>

      <section aria-label="All posts" className="is-section is-journal posts-list">
        <div className="dj-wrap">
          {categories.length > 1 ? (
            <fieldset className="posts-filter">
              <legend className="dj-label dj-label--plain ins-editorial-mark">What I write about</legend>
              <div className="posts-options">
                <span className="posts-option">
                  <input defaultChecked id="posts-all" name="posts-category" type="radio" value="all" />
                  <label htmlFor="posts-all">
                    All <span aria-hidden="true" className="posts-count">{posts.length}</span>
                    <span className="dj-visually-hidden">, {count(posts.length)}</span>
                  </label>
                </span>
                {categories.map((c) => {
                  const n = posts.filter((p) => p.categories.includes(c)).length;
                  return (
                    <span className="posts-option" key={c}>
                      <input id={`posts-${token(c)}`} name="posts-category" type="radio" value={token(c)} />
                      <label htmlFor={`posts-${token(c)}`}>
                        {c} <span aria-hidden="true" className="posts-count">{n}</span>
                        <span className="dj-visually-hidden">, {count(n)}</span>
                      </label>
                    </span>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          <ul className="is-post-grid posts-grid" role="list">
            {posts.map((post, i) => (
              <li className="is-post" data-cats={post.categories.map(token).join(" ")} key={post.slug}>
                <span aria-hidden="true" className="ins-post-symbol">
                  {SYMBOLS[i % SYMBOLS.length]}
                </span>
                <div className="post-meta">
                  <span>{categoryLine(post.categories)}</span>
                  <span aria-hidden="true" className="posts-no" />
                </div>
                <h2 className="posts-title">{post.title}</h2>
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

          <p className="posts-back">
            <Link className="dj-btn dj-btn--dark" href="/insights#journal">
              Back to Insights <span aria-hidden="true">↗</span>
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
