import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PostBody, PostSources } from "@/components/insights/PostBody";
import { categoryLine } from "@/lib/cms/categories";
import { getPost, getPosts } from "@/lib/cms/posts";
import "@/styles/pages/insights.css";

/**
 * One blog post (Insights, "Perspectives"): category, title and subtitle at the
 * top (no date, as Dr. Joy asked), the post with its section headings, the
 * sources in small type, and the way back to the blog on Insights.
 *
 * Every post known at build time is prerendered. One Dr. Joy publishes later
 * is rendered on its first visit and kept (src/lib/cms/posts.ts refreshes the
 * list about every ten minutes), so a new post needs no redeploy.
 */
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Page not found", alternates: { canonical: null } };
  return {
    title: post.title,
    description: post.subtitle,
    openGraph: { type: "article", title: post.title, description: post.subtitle, section: categoryLine(post.categories) },
    twitter: { title: post.title, description: post.subtitle },
  };
}

async function PostArticle({ params }: { params: PageProps<"/insights/[slug]">["params"] }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="post" aria-labelledby="post-title">
      <header className="post-head">
        <div className="dj-wrap dj-wrap--read">
          <span className="dj-label dj-label--on-dark">{categoryLine(post.categories)}</span>
          <h1 id="post-title">{post.title}</h1>
          <p className="post-subtitle">{post.subtitle}</p>
        </div>
      </header>
      <div className="dj-wrap dj-wrap--read post-main">
        <PostBody body={post.body} />
        <PostSources sources={post.sources} />
        <p className="post-back">
          <Link className="dj-btn dj-btn--dark" href="/insights#journal">
            Back to the blog <span aria-hidden="true">↗</span>
          </Link>
        </p>
      </div>
    </article>
  );
}

export default function PostPage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <main className="pg-post" id="pg-post">
      {/* The post is read inside the boundary, so a post published after the build still gets the page's shell at once. */}
      <Suspense fallback={<div className="post-loading" />}>
        <PostArticle params={params} />
      </Suspense>
    </main>
  );
}
