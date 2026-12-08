/**
 * ============================================================================
 *  FORMS AND GOHIGHLEVEL TAGS
 *  Every form posts to /api/inquiry, which forwards it to the GoHighLevel
 *  inbound webhook set in the GHL_WEBHOOK_URL environment variable.
 *  Each inquiry type carries its own tag so the GoHighLevel workflows can
 *  route it. Optional per-type webhooks: GHL_WEBHOOK_URL_<TYPE>
 *  (e.g. GHL_WEBHOOK_URL_SPEAKING, GHL_WEBHOOK_URL_NEWSLETTER).
 *  Until a webhook is set, every form says plainly that it isn't connected
 *  and offers the public email address instead.
 * ============================================================================
 */

export const inquiryTypes = {
  speaking: {
    tag: "speaking",
    label: "Conference talk or keynote",
    title: "Submit a Speaking Inquiry",
    intro: "Tell me about your audience, your program, and what you’re looking for in a speaker.",
  },
  p3_conference: {
    tag: "p3-conference-inquiry",
    label: "P3 Interactive or P3 Mini for my conference",
    title: "Inquire About P3 for Your Conference",
    intro: "P3 Interactive and P3 Mini are available for conference and organization programs.",
  },
  partnership: {
    tag: "manufacturer-partnership-kol",
    label: "Sponsorship or KOL partnership",
    title: "Discuss a Partnership",
    intro:
      "I partner with manufacturers on sponsored education, speaking engagements, hands-on programs, professional content, and clinical advisory roles.",
  },
  clinical_launch: {
    tag: "clinical-launch-strategy",
    label: "Clinical launch strategy",
    title: "Discuss a Clinical Launch Project",
    // Industry Collaborations' approved closing line.
    intro: "Developing a product, preparing for launch, or trying to improve clinical uptake? Tell me about the challenge.",
  },
  p3_interest: {
    tag: "p3-interest-list",
    label: "Attend a P3 event",
    title: "Join the P3 Interest List",
    intro: "Join the P3 interest list to be notified when event details and registration are announced.",
  },
  general: {
    tag: "general-inquiry",
    label: "Something else",
    title: "Start a Conversation",
    intro: "Tell me what you’re working on.",
  },
  // Speaking page, "Get the speaker packet": first, last, email, organization. Not in the topic picker.
  speaker_packet: {
    tag: "speaker-packet-request",
    label: "Speaker packet",
    title: "Get the speaker packet",
    intro: "Dr. Joy Void-Holmes Speaker Packet 2027",
  },
  newsletter: {
    tag: "newsletter-from-dr-joy",
    label: "From Dr. Joy newsletter",
    title: "Subscribe to From Dr. Joy",
    // The footer's approved line.
    intro: "Clinical perspectives, upcoming education, and news from my work.",
  },
} as const;

export type InquiryType = keyof typeof inquiryTypes;

/** What an InquiryButton can open: a form, or the consulting route (which leaves for Instrumental). */
export type InquiryTopic = InquiryType | "consulting";

/** Choices offered in the general "Start a Conversation" picker, in order. */
export const interestChoices: InquiryTopic[] = [
  "speaking",
  "p3_conference",
  "p3_interest",
  "partnership",
  "clinical_launch",
  "consulting",
  "general",
];

export const consultingChoice = {
  label: "Practice or DSO hygiene department",
  note: "Practice and DSO consulting, including practice-specific P3 team training, is offered through Instrumental.",
};

/**
 * "Program of interest" on the speaking form: the seven programs on the
 * Speaking page (approved Speaking Motion V3), in page order, then "Not sure
 * yet". Sent to GoHighLevel as `program`. Keep in step with the Speaking page.
 */
export const programNotSure = "Not sure yet";
export const programTitles = [
  "GLP-1s in Your Chair",
  "Right Instrument, Right Place, Right Patient",
  "Staging, Grading & Getting to Yes",
  "The Biofilm Breakthrough",
  "Sensitive Teeth, Sensible Solutions",
  "AI in the Hygiene Chair",
  "Prep, Protect, Prevent",
];
export const programChoices: string[] = [...programTitles, programNotSure];

/**
 * DRAFT opt-in language for the P3 interest list. Both boxes are unchecked
 * by default. Language must be reviewed before launch.
 * The exact wording a person agreed to is stored with their submission
 * (sponsor_consent_text / sms_consent_text), so change `optInsVersion`
 * whenever the wording changes.
 */
export const optIns = {
  sponsor: "Yes, I’d like to receive occasional communications about P3 education from event sponsors.",
  sms: "Yes, send me text messages from Dr. Joy RDH about P3 event announcements and registration. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.",
};
export const optInsVersion = "draft-2026-11-21";

/** Inquiry types whose form shows the opt-ins above. */
export const optInTypes: readonly InquiryType[] = ["p3_interest"];
