/*
 * The inquiry system for pages: one import.
 *
 *   import { InquiryButton } from "@/components/inquiry";
 *
 * InquiryButton opens the inquiry panel (topic picker or a topic's form);
 * useInquiry().open(topic, options) does the same from a page's own code;
 * NewsletterForm / useNewsletterSignup are the From Dr. Joy signup.
 * Topics are in src/content/integrations.ts.
 */
export { InquiryButton, useInquiry, type InquiryButtonVariant, type OpenOptions } from "./InquiryProvider";
export { NEWSLETTER_NOT_OPEN, NewsletterForm, SUBSCRIBED_MESSAGE, useNewsletterSignup } from "./NewsletterForm";
export { FormAlert, Honeypot, emailInputProps } from "./feedback";
export { FieldError } from "./fields";
export type { InquiryTopic, InquiryType } from "@/content/integrations";
