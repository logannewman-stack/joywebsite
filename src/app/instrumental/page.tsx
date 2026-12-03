import type { Metadata } from "next";
import { Business } from "@/components/instrumental/Business";
import { Contact } from "@/components/instrumental/Contact";
import { EngagementPreview } from "@/components/instrumental/EngagementPreview";
import { Expertise } from "@/components/instrumental/Expertise";
import { Faq } from "@/components/instrumental/Faq";
import { FieldGuide } from "@/components/instrumental/FieldGuide";
import { Founder } from "@/components/instrumental/Founder";
import { Hero } from "@/components/instrumental/Hero";
import { InstrumentalBehaviour } from "@/components/instrumental/InstrumentalBehaviour";
import { Offers } from "@/components/instrumental/Offers";
import { Opportunity } from "@/components/instrumental/Opportunity";
import { P3System } from "@/components/instrumental/P3System";
import { Performance } from "@/components/instrumental/Performance";
import { Problem } from "@/components/instrumental/Problem";
import { Protocols } from "@/components/instrumental/Protocols";

const description =
  "Instrumental is a dental hygiene clinical and business advisory practice. The P3 Growth System aligns profitability, performance, and protocols to protect the patient, the provider, and the practice.";

export const metadata: Metadata = {
  // Instrumental is its own brand: the title does not take the " | Dr. Joy RDH" suffix.
  title: { absolute: "Instrumental | The Business Within the Business" },
  description,
  openGraph: { siteName: "Instrumental", type: "website", locale: "en_US", url: "./" },
  // Without this the page would inherit Dr. Joy RDH's share image. Instrumental has no share
  // image yet, so its card is the plain text one until the client supplies one.
  twitter: { card: "summary" },
};

/** Instrumental: The Business Within the Business (approved design V6.2, objection-led FAQ). */
export default function InstrumentalPage() {
  return (
    <main className="ins-main" id="ins-main">
      <Hero />
      <EngagementPreview />
      <Problem />
      <Opportunity />
      <P3System />
      <Offers />
      <Protocols />
      <Performance />
      <Business />
      <Expertise />
      <Founder />
      <Faq />
      <FieldGuide />
      <Contact />
      <InstrumentalBehaviour />
    </main>
  );
}
