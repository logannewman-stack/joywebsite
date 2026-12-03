import { SiteShell } from "@/components/site/SiteShell";
import { StructuredData } from "@/components/site/StructuredData";

/** The six Dr. Joy RDH pages share one header, one footer and one design system. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <StructuredData />
      <SiteShell>{children}</SiteShell>
    </>
  );
}
