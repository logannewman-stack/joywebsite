import Link from "next/link";

/** The closing row that leads to the next page of the site. */
export function NextPage() {
  return (
    <div className="dj-wrap ic-next">
      <span className="dj-label ic-eyebrow">Next / 05</span>
      <Link href="/insights">
        Insights <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}
