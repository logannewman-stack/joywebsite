/**
 * Instrumental's own settings. Instrumental is a separate brand from Dr. Joy RDH:
 * its header, footer, palette and type are its own ("V6.2 / Objection-led FAQ", approved).
 */

/**
 * Where "Schedule a Strategy Call" and the "Discuss …" buttons lead, exactly as
 * written in the approved design. The client still has to confirm this booking
 * link; change it here and every button follows.
 */
export const booking = "https://calendly.com/drjoyrdh/meet-with-dr-joy";

/**
 * Links back to Dr. Joy RDH. The design points all three at https://drjoyrdh.com/;
 * while Instrumental is served from this project they are the site's own routes,
 * each the page its label names. If Instrumental moves to its own domain, make
 * these absolute https://www.drjoyrdh.com/… addresses.
 */
export const drJoy = {
  /** Footer: "Dr. Joy, RDH". */
  home: "/",
  /** Founder: "Meet Dr. Joy". */
  meet: "/meet-dr-joy",
  /** Founder: "Industry partners: Dr. Joy, RDH". */
  industry: "/industry-collaborations",
} as const;
