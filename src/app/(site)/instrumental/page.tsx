import type { Metadata } from "next";
import { home } from "@/content/home";
import { ButtonLink, Label } from "@/components/ui/Links";
import { Reveal } from "@/components/ui/Reveal";
import { WordRise } from "@/components/motion/Text";
import { InquiryButton } from "@/components/inquiry/InquiryProvider";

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
    <section className="bg-paper pt-[4.75rem]">
      <div className="mx-auto flex min-h-[min(70vh,44rem)] max-w-(--wrap) flex-col justify-center px-5 pt-12 pb-24 md:px-10 md:pt-20 md:pb-32">
        <Reveal immediate>
          <Label>Consulting</Label>
        </Reveal>
        <h1 className="display t-hero mt-6">
          <WordRise immediate delay={0.05}>
            Not available
          </WordRise>{" "}
          <WordRise immediate delay={0.05} start={2}>
            yet.
          </WordRise>
        </h1>
        <Reveal immediate delay={0.2}>
          <p className="t-lead mt-8 max-w-[33rem] md:mt-10">
            Dr. Joy&rsquo;s consulting website is still being built. It will be here as soon as it&rsquo;s finished.
          </p>
        </Reveal>
        <Reveal immediate delay={0.3} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-14">
          <ButtonLink href="/">Home</ButtonLink>
          <InquiryButton variant="text">{home.closing.cta}</InquiryButton>
        </Reveal>
      </div>
    </section>
  );
}
