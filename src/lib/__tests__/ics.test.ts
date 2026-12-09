import { describe, it, expect } from "vitest";
import { buildIcs } from "../ics";

const event = {
  id: "abc",
  title: "Show, with commas; and more",
  venue: "The Venue",
  address: "1 Main St, Denver CO",
  show: "2027-01-02T03:00:00Z",
};

describe("buildIcs", () => {
  it("builds a CRLF-delimited VCALENDAR with one VEVENT", () => {
    const ics = buildIcs(event);
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.trimEnd().endsWith("END:VCALENDAR")).toBe(true);
    expect(ics).toContain("BEGIN:VEVENT\r\n");
    expect(ics).toContain("UID:abc@solargarlic");
  });

  it("writes start in UTC and defaults to a 3 hour duration", () => {
    const ics = buildIcs(event);
    expect(ics).toContain("DTSTART:20270102T030000Z");
    expect(ics).toContain("DTEND:20270102T060000Z");
  });

  it("escapes commas and semicolons in text fields", () => {
    const ics = buildIcs(event);
    expect(ics).toContain("SUMMARY:Show\\, with commas\; and more");
    expect(ics).toContain("LOCATION:The Venue\\, 1 Main St\\, Denver CO");
  });

  it("omits the address when there is none", () => {
    const ics = buildIcs({ ...event, address: undefined });
    expect(ics).toContain("LOCATION:The Venue\r\n");
  });
});
