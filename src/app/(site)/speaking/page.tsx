import type { Metadata } from "next";
import { Hero } from "@/components/speaking/Hero";
import { NextUp } from "@/components/speaking/NextUp";
import { Outcomes } from "@/components/speaking/Outcomes";
import { Watch } from "@/components/speaking/Watch";
import { Courses } from "@/components/speaking/Courses";
import { Stages } from "@/components/speaking/Stages";
import { Programs } from "@/components/speaking/Programs";
import { Attendee } from "@/components/speaking/Attendee";
import { Formats } from "@/components/speaking/Formats";
import { CustomProgram } from "@/components/speaking/CustomProgram";
import { Planner } from "@/components/speaking/Planner";
import { AvailabilityDialog } from "@/components/speaking/AvailabilityDialog";
import { ReelDialog } from "@/components/speaking/ReelDialog";
import { PacketDialog } from "@/components/speaking/PacketDialog";
import { SpeakingBehaviour } from "@/components/speaking/SpeakingBehaviour";
import { ContinueTo } from "@/components/proposals/ContinueTo";
import "@/styles/pages/speaking.css";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "I speak at dental conferences, study clubs, and professional organizations on periodontal care, emerging technology, the business of hygiene, and professional well-being.",
};

/** Speaking: Dr. Joy's approved "Speaking, Motion V3" design, section by section. */
export default function SpeakingPage() {
  return (
    <main className="pg-speaking" id="pg-speaking">
      <Hero />
      <NextUp />
      <Outcomes />
      <Watch />
      <Courses />
      <Stages />
      <Programs />
      <Attendee />
      <Formats />
      <CustomProgram />
      <Planner />
      <ContinueTo from="/speaking" />
      <AvailabilityDialog />
      <ReelDialog />
      <PacketDialog />
      <SpeakingBehaviour />
    </main>
  );
}
