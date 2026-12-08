import type { Metadata } from "next";
import { EducationBehaviour } from "@/components/education/EducationBehaviour";
import { EducationCommunity } from "@/components/education/EducationCommunity";
import { EducationCurriculum } from "@/components/education/EducationCurriculum";
import { EducationDentists } from "@/components/education/EducationDentists";
import { EducationEvolution } from "@/components/education/EducationEvolution";
import { EducationFormats } from "@/components/education/EducationFormats";
import { EducationGallery } from "@/components/education/EducationGallery";
import { EducationHero } from "@/components/education/EducationHero";
import { EducationInvite } from "@/components/education/EducationInvite";
import { EducationManifesto } from "@/components/education/EducationManifesto";
import { EducationPaths } from "@/components/education/EducationPaths";
import { EducationPurpose } from "@/components/education/EducationPurpose";
import { EducationStatement } from "@/components/education/EducationStatement";
import { EducationVoices } from "@/components/education/EducationVoices";
import { EducationWorkshop } from "@/components/education/EducationWorkshop";
import { ContinueTo } from "@/components/proposals/ContinueTo";
import "@/styles/pages/education.css";

export const metadata: Metadata = {
  title: "Hands-On Education",
  description: "Explore new technology, refine your clinical skills, and discover what’s possible when learning moves beyond the lecture.",
};

/**
 * Hands-On Education (Dr. Joy's approved "Hands-On Education V36 Final"): the P3 Hands-On
 * Experience, from why it exists to the formats, the participants' voices and the two paths.
 */
export default function HandsOnEducationPage() {
  return (
    <main className="pg-education" id="pg-education">
      <EducationHero />
      <EducationStatement />
      <EducationPurpose />
      <EducationCurriculum />
      <EducationWorkshop />
      <EducationEvolution />
      <EducationManifesto />
      <EducationGallery />
      <EducationCommunity />
      <EducationFormats />
      <EducationVoices />
      <EducationDentists />
      <EducationInvite />
      <EducationPaths />
      <ContinueTo from="/hands-on-education" />
      <EducationBehaviour />
    </main>
  );
}
