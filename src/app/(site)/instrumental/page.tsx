import type { Metadata } from "next";
import Link from "next/link";
import "@/styles/not-found.css";

export const metadata: Metadata = {
  title: "Consulting",
  // A holding page: not for search results until the consulting website is live.
  robots: { index: false, follow: true },
};

/**
 * Where the Consulting links lead until Dr. Joy's consulting website (Instrumental) is live on
 * its own domain. Then `links.instrumental` in src/content/site.ts points there and this page
 * can be removed.
 */
export default function Consulting() {
  return (
    <main className="pg-missing">
      <div className="dj-wrap">
        <span className="dj-label">Consulting</span>
        <h1>Not available yet.</h1>
        <p>Dr. Joy&rsquo;s consulting website is still being built. It will be here as soon as it&rsquo;s finished.</p>
        <Link className="dj-btn dj-btn--dark" href="/">
          Back to Home <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
