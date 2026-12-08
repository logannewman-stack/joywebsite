import type { ReactNode } from "react";
import { InquiryButton } from "@/components/inquiry";
import type { handsOnExperiences } from "@/content/integrations";
import { mailto } from "@/content/site";

/**
 * ============================================================================
 *  WHERE THE HANDS-ON EDUCATION BUTTONS GO
 *  Until the next P3 event landing page opens, every button on this page opens
 *  the one Hands-On Education interest form, with its P3 experience already
 *  chosen (Dr. Joy, December 7). The entries reach GoHighLevel tagged
 *  "hands-on-education-interest" (src/content/integrations.ts).
 *
 *  When Dr. Joy sends the event page's address, put it here: every button on
 *  the page then links to it instead (and opens it in the same tab).
 * ============================================================================
 */
export const p3EventPage: string | null = null;

export type P3Experience = (typeof handsOnExperiences)[number];

/**
 * One of the page's buttons: opens the interest form with `experience` selected, or, once
 * p3EventPage is set, links to the event page. Without scripts it is an email link with the
 * experience in the subject, so it still goes somewhere useful. Children are rendered as given.
 */
export function InterestLink({ experience, className, children }: { experience: P3Experience; className: string; children: ReactNode }) {
  if (p3EventPage) {
    return (
      <a className={className} href={p3EventPage}>
        {children}
      </a>
    );
  }
  return (
    <InquiryButton
      topic="p3_handson"
      variant="plain"
      className={className}
      preset={{ experience }}
      href={mailto(`Hands-On Education interest: ${experience}`)}
    >
      {children}
    </InquiryButton>
  );
}
