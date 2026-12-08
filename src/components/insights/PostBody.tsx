import { PortableText, type PortableTextComponents } from "next-sanity";
import type { Post } from "@/lib/cms/posts";

const external = (href: string) => /^https?:\/\//.test(href);

/** How the post text's pieces render: paragraphs, section headings, lists, quotes, bold, italic, links. */
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "";
      if (!href) return <>{children}</>;
      // Another site opens in a new tab and carries the diagonal arrow (the site's link rule).
      return external(href) ? (
        <a href={href} rel="noopener noreferrer" target="_blank">
          {children}
          <span className="dj-visually-hidden"> (opens in a new tab)</span>
          <span aria-hidden="true"> ↗</span>
        </a>
      ) : (
        <a href={href}>{children}</a>
      );
    },
  },
};

/** The post's text, from Portable Text (Sanity's rich text, which the local posts use too). */
export function PostBody({ body }: { body: Post["body"] }) {
  return (
    <div className="post-body">
      <PortableText value={body} components={components} />
    </div>
  );
}

/** The sources, in small type: each citation as written, then its address as a working link. */
export function PostSources({ sources }: { sources: Post["sources"] }) {
  if (!sources.length) return null;
  return (
    <section aria-labelledby="post-sources" className="post-sources">
      <h2 className="dj-label" id="post-sources">
        Sources
      </h2>
      <ul role="list">
        {sources.map((source) => (
          <li key={source._key}>
            {source.text}
            {source.url ? (
              <>
                {" "}
                <a href={source.url} rel="noopener noreferrer" target="_blank">
                  {source.url}
                  <span className="dj-visually-hidden"> (opens in a new tab)</span>
                  <span aria-hidden="true"> ↗</span>
                </a>
              </>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
