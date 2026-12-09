import { parseJSON } from "date-fns";

import { CONTACT_EMAIL } from "@/constants";
import type { Event, Video } from "@/types";

// positioning line from docs/design-audit.md section 4.1
export const BOOKING_PITCH =
  "Solar Garlic is a Denver jam band blending funk grooves, indie songwriting and long-form improvisation.";

export const FOR_FANS_OF = [
  "Grateful Dead",
  "Phish",
  "Vulfpeck",
  "Men I Trust",
  "Billy Strings",
];

const BOOKING_SUBJECT = "Booking inquiry";
const BOOKING_BODY = "Venue:\nCity:\nDate(s):\nMessage:\n";

export const BOOKING_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  BOOKING_SUBJECT,
)}&body=${encodeURIComponent(BOOKING_BODY)}`;

function byMostRecent(events: Array<Event>): Array<Event> {
  return [...events].sort(
    (a, b) => parseJSON(b.show).getTime() - parseJSON(a.show).getTime(),
  );
}

/** Unique venue names, most recent show first */
export function getPastVenues(events: Array<Event>): Array<string> {
  return [...new Set(byMostRecent(events).map((event) => event.venue))];
}

/** The opening song of the most recent show that was filmed */
export function getFeaturedSet(
  events: Array<Event>,
): { event: Event; video: Video } | null {
  const event = byMostRecent(events).find((e) => (e.videos ?? []).length > 0);
  return event?.videos ? { event, video: event.videos[0] } : null;
}
