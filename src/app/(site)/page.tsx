import type { Metadata } from "next";
import { Band } from "@/components/home/Band";
import { BodyOfWork } from "@/components/home/BodyOfWork";
import { Career } from "@/components/home/Career";
import { Closing } from "@/components/home/Closing";
import { Hero } from "@/components/home/Hero";
import { HomeBehaviour } from "@/components/home/HomeBehaviour";
import { Insights } from "@/components/home/Insights";
import { Perspective } from "@/components/home/Perspective";
import { Story } from "@/components/home/Story";
import { Work } from "@/components/home/Work";
import { site } from "@/content/site";
import { ContinueTo } from "@/components/proposals/ContinueTo";
import { PublishedIn } from "@/components/proposals/PublishedIn";
import "@/styles/pages/home.css";

// Home keeps the site's own title (the root layout's default) rather than "Home | Dr. Joy RDH".
export const metadata: Metadata = {
  description: site.description,
};

/** Home ("Home V9, Signature Finale"): the approved design, block for block. */
export default function HomePage() {
  return (
    <main className="pg-home" id="pg-home">
      <Hero />
      <Band />
      <PublishedIn />
      <Story />
      <Career />
      <Perspective />
      <Work />
      <BodyOfWork />
      <Insights />
      <Closing />
      <ContinueTo from="/" />
      <HomeBehaviour />
    </main>
  );
}
