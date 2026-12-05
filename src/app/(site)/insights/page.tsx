import type { Metadata } from "next";
import { InsightsBehaviour } from "@/components/insights/InsightsBehaviour";
import { InsightsHero } from "@/components/insights/InsightsHero";
import { InsightsJournal } from "@/components/insights/InsightsJournal";
import { InsightsNewsletter } from "@/components/insights/InsightsNewsletter";
import { InsightsPodcasts } from "@/components/insights/InsightsPodcasts";
import { InsightsPublished } from "@/components/insights/InsightsPublished";
import { ContinueTo } from "@/components/proposals/ContinueTo";
import "@/styles/pages/insights.css";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Original perspectives, published work, and professional conversations exploring clinical care, education, and the future of dental hygiene.",
};

/** Insights (Dr. Joy's approved "Insights V7"): blog, published work, podcasts, newsletter. */
export default function InsightsPage() {
  return (
    <main className="pg-insights" id="pg-insights">
      <InsightsHero />
      <InsightsJournal />
      <InsightsPublished />
      <InsightsPodcasts />
      <InsightsNewsletter />
      <ContinueTo from="/insights" />
      <InsightsBehaviour />
    </main>
  );
}
