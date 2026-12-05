import type { Metadata } from "next";
import { MeetBehaviour } from "@/components/meet/MeetBehaviour";
import { MeetBeyond } from "@/components/meet/MeetBeyond";
import { MeetBuilt } from "@/components/meet/MeetBuilt";
import { MeetContact } from "@/components/meet/MeetContact";
import { MeetEducation } from "@/components/meet/MeetEducation";
import { MeetGuides } from "@/components/meet/MeetGuides";
import { MeetHero } from "@/components/meet/MeetHero";
import { MeetPerspectives } from "@/components/meet/MeetPerspectives";
import { MeetPivot } from "@/components/meet/MeetPivot";
import { ContinueTo } from "@/components/proposals/ContinueTo";
import "@/styles/pages/meet.css";

export const metadata: Metadata = {
  title: "Meet Dr. Joy",
  description:
    "I've spent my career exploring dentistry from different perspectives: as a clinician, educator, leader, entrepreneur and strategist. Each experience has shaped how I think, what I teach and the work I do today.",
};

/** Meet Dr. Joy ("A Life in Motion"): Dr. Joy's approved design, section by section. */
export default function Page() {
  return (
    <main className="pg-meet" id="pg-meet">
      <MeetHero />
      <MeetPerspectives />
      <MeetBeyond />
      <MeetEducation />
      <MeetPivot />
      <MeetBuilt />
      <MeetGuides />
      <MeetContact />
      <ContinueTo from="/meet-dr-joy" />
      <MeetBehaviour />
    </main>
  );
}
