import { links, site } from "@/content/site";

/** Who the site is about, for search engines (schema.org JSON-LD). Nothing here is shown on the page. */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-US",
        publisher: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: "Dr. Joy Void-Holmes",
        alternateName: [site.name, "Dr. Joy"],
        honorificPrefix: "Dr.",
        honorificSuffix: "DHSc, RDH",
        url: site.url,
        email: site.email,
        jobTitle: "Speaker, hands-on educator, clinical strategist, and industry advisor",
        sameAs: links.profiles,
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Escaped as the Next.js JSON-LD guide recommends.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
