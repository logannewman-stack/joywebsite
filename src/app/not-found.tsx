import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { nav } from "@/content/site";
import "@/styles/not-found.css";

export const metadata: Metadata = {
  title: "Page not found",
  // A missing page has no canonical address or share URL (Next adds noindex to 404s itself).
  alternates: { canonical: null },
};

/** Old drjoyrdh.com links that no redirect covers land here: it leads straight back into the site. */
export default function NotFound() {
  return (
    <SiteShell>
      <main className="pg-missing">
        <div className="dj-wrap">
          <span className="dj-label">404</span>
          <h1>Page not found.</h1>
          <p>The page you’re looking for has moved or no longer exists. Everything is still here:</p>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  {item.label} <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="dj-btn dj-btn--dark" href="/">
            Back to Home <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </main>
    </SiteShell>
  );
}
