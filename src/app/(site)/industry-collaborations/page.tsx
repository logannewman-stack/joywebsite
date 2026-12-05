import type { Metadata } from "next";
import { Capabilities } from "@/components/industry/Capabilities";
import { Contact } from "@/components/industry/Contact";
import { Engage } from "@/components/industry/Engage";
import { Hero } from "@/components/industry/Hero";
import { IndustryBehaviour } from "@/components/industry/IndustryBehaviour";
import { Insight } from "@/components/industry/Insight";
import { Intro } from "@/components/industry/Intro";
import { Logos } from "@/components/industry/Logos";
import { Method } from "@/components/industry/Method";
import { NextPage } from "@/components/industry/NextPage";
import { Principles } from "@/components/industry/Principles";
import { Problems } from "@/components/industry/Problems";
import { Quote } from "@/components/industry/Quote";
import { Scenarios } from "@/components/industry/Scenarios";
import { Stripe } from "@/components/industry/Stripe";
import { ContinueTo } from "@/components/proposals/ContinueTo";
import "@/styles/pages/industry.css";

// The description is the hero's own lead sentence, word for word.
export const metadata: Metadata = {
  title: "Industry Collaborations",
  description:
    "I help dental manufacturers and technology companies connect innovation with clinical practice through product strategy, commercialization, provider education, and ongoing advisory relationships.",
};

/** Industry Collaborations: Dr. Joy's approved design "Industry Collaborations V22", block for block. */
export default function IndustryCollaborationsPage() {
  return (
    <main className="pg-industry" id="pg-industry">
      <Hero />
      <Stripe />
      <Intro />
      <Logos />
      <Problems />
      <Capabilities />
      <Insight />
      <Method />
      <Quote />
      <Scenarios />
      <Engage />
      <Principles />
      <Contact />
      <NextPage />
      <ContinueTo from="/industry-collaborations" />
      <IndustryBehaviour />
    </main>
  );
}
