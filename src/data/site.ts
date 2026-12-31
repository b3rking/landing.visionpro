import type { NavItem } from "./nav";

/**
 * Business facts for the site.
 *
 * PLACEHOLDER: every value below is fake until the client answers
 * `CLIENT-QUESTIONS.md`. Never present these as real facts, and do not wire
 * them into a page before replacing them with approved answers.
 */

/** The one action the site should push (question 3.1). */
export type ConversionGoal = "join" | "trial" | "book" | "tour" | "contact";

/** "placeholder" until the value came from the client; then "confirmed". */
export type ContentStatus = "placeholder" | "confirmed";

export interface ContactDetails {
  address: string;
  hours: string;
  email: string;
  phone: string;
  /** IANA name, e.g. "Europe/London" (question 2.4). */
  timeZone: string;
}

export interface BookingDetails {
  /** Booking/membership system name (question 9.2). */
  provider: string | null;
  href: string | null;
}

export interface Site {
  name: string;
  conversionGoal: ConversionGoal;
  contact: ContactDetails;
  social: NavItem[];
  booking: BookingDetails;
  legal: NavItem[];
  status: ContentStatus;
}

export const site: Site = {
  name: "Vision Pro",
  conversionGoal: "join",
  contact: {
    address: "123 Example Street, Springfield",
    hours: "Mon-Fri 06:00-22:00, Sat-Sun 08:00-20:00",
    email: "hello@example.com",
    phone: "+1 555 010 0000",
    timeZone: "Europe/London",
  },
  social: [
    { label: "Instagram", href: "https://example.com/instagram" },
    { label: "Facebook", href: "https://example.com/facebook" },
  ],
  booking: { provider: null, href: null },
  legal: [
    { label: "Privacy", href: "/privacy/" },
    { label: "Terms", href: "/terms/" },
  ],
  status: "placeholder",
};
