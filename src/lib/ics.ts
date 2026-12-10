import { parseJSON } from "date-fns";

import { Event } from "@/types";

const DEFAULT_DURATION_MS = 3 * 60 * 60 * 1000;

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function escapeText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Builds an RFC 5545 calendar with a single event. Events have no end time, so a default duration is used. */
export function buildIcs(event: Event): string {
  const start = parseJSON(event.show);
  const end = new Date(start.getTime() + DEFAULT_DURATION_MS);
  const location = [event.venue, event.address].filter(Boolean).join(", ");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Solar Garlic//Website//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@solargarlic`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${escapeText(event.title)}`,
    `LOCATION:${escapeText(location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
