import { SiteShell } from "@/components/site/SiteShell";
import { StructuredData } from "@/components/site/StructuredData";
import { PreviewTag } from "@/components/proposals/PreviewTag";
import "@/styles/proposals.css";

/** The six Dr. Joy RDH pages share one header, one footer and one design system. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <StructuredData />
      <SiteShell>{children}</SiteShell>
      {/* Design proposals (src/content/proposals.ts): shown only while a tab previews them. */}
      <PreviewTag />
    </>
  );
}
