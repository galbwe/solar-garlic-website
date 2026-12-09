import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import EventPage from "../page";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({ teko: { className: "teko" } }));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

vi.mock("@/constants", () => ({
  CONTACT_INFO: [],
  SOCIAL_LINKS: [],
  EVENTS: [
    {
      id: "1",
      title: "Future Show",
      venue: "Venue",
      venueUrl: "https://example.com/venue",
      address: "1 Main St",
      addressUrl: "https://example.com/map",
      show: "2999-01-02T03:00:00Z",
    },
  ],
}));

vi.mock("@/components/SocialLinks", () => ({ default: () => null }));

afterEach(cleanup);

describe("Events page", () => {
  it("has a section heading between the page title and the cards", () => {
    render(<EventPage />);
    const levels = screen
      .getAllByRole("heading")
      .map((h) => `${h.tagName} ${h.textContent}`);
    expect(levels).toEqual([
      "H1 Events",
      "H2 Upcoming shows",
      "H3 Future Show",
    ]);
  });
});
