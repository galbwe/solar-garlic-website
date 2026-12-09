import { describe, it, expect } from "vitest";
import {
  BOOKING_MAILTO,
  FOR_FANS_OF,
  getFeaturedSet,
  getPastVenues,
} from "../booking";
import { CONTACT_EMAIL } from "@/constants";
import type { Event } from "@/types";

const event = (venue: string, show: string, videos = 0): Event => ({
  id: `${venue}-${show}`,
  title: venue,
  venue,
  show,
  videos: Array.from({ length: videos }, (_, i) => ({
    id: `${venue}-${i}`,
    title: `Song ${i}`,
    url: `https://www.youtube.com/embed/${venue}?start=${i}`,
  })),
});

describe("BOOKING_MAILTO", () => {
  it("emails the band with a prefilled booking subject", () => {
    const url = new URL(BOOKING_MAILTO);
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe(CONTACT_EMAIL);
    expect(url.searchParams.get("subject")).toBe("Booking inquiry");
  });
});

describe("FOR_FANS_OF", () => {
  it("lists the comparison artists from the design audit", () => {
    expect(FOR_FANS_OF).toEqual([
      "Grateful Dead",
      "Phish",
      "Vulfpeck",
      "Men I Trust",
      "Billy Strings",
    ]);
  });
});

describe("getPastVenues", () => {
  it("returns each venue once, most recent show first", () => {
    const venues = getPastVenues([
      event("Fracos", "2024-06-07T05:00:00"),
      event("RIVER", "2026-05-30T04:30:00"),
      event("Fracos", "2025-01-01T05:00:00"),
      event("The Roxy on Broadway", "2024-11-30T04:00:00"),
    ]);
    expect(venues).toEqual(["RIVER", "Fracos", "The Roxy on Broadway"]);
  });

  it("returns an empty list when there are no past events", () => {
    expect(getPastVenues([])).toEqual([]);
  });
});

describe("getFeaturedSet", () => {
  it("features the first song of the most recent show that has video", () => {
    const featured = getFeaturedSet([
      event("Older", "2024-06-07T05:00:00", 2),
      event("NoVideo", "2026-09-13T00:00:00"),
      event("Newest", "2026-05-30T04:30:00", 3),
    ]);
    expect(featured?.event.venue).toBe("Newest");
    expect(featured?.video.url).toBe(
      "https://www.youtube.com/embed/Newest?start=0",
    );
  });

  it("returns null when no show has video", () => {
    expect(getFeaturedSet([event("NoVideo", "2026-09-13T00:00:00")])).toBe(
      null,
    );
  });
});
