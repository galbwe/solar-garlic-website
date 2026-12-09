import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import EventPage from "../page";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({ teko: { className: "teko" } }));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

const FUTURE_EVENT = {
  id: "1",
  title: "Future Show",
  venue: "Venue",
  venueUrl: "https://example.com/venue",
  address: "1 Main St",
  addressUrl: "https://example.com/map",
  show: "2999-01-02T03:00:00Z",
};

const data = vi.hoisted(() => ({ events: [] as unknown[] }));

vi.mock("@/constants", () => ({
  CONTACT_EMAIL: "band@example.com",
  CONTACT_INFO: [],
  SOCIAL_LINKS: [],
  get EVENTS() {
    return data.events;
  },
  PAST_EVENTS: [
    {
      id: "older",
      title: "Older Show",
      venue: "The Roxy on Broadway",
      show: "2024-11-30T04:00:00",
      timezone: "America/Denver",
      videos: [{ id: "v", title: "Song", url: "https://example.com/v" }],
    },
    {
      id: "newer",
      title: "Newer Show",
      venue: "Armadillo Ranch",
      show: "2026-03-01T02:00:00",
      timezone: "America/Denver",
      videos: [{ id: "v", title: "Song", url: "https://example.com/v" }],
    },
  ],
}));

vi.mock("@/components/SocialLinks", () => ({
  default: () => <div data-testid="social-links" />,
}));

afterEach(cleanup);

describe("Events page with upcoming shows", () => {
  beforeEach(() => {
    data.events = [FUTURE_EVENT];
  });

  it("has a section heading between the page title and the cards", () => {
    render(<EventPage />);
    const levels = screen
      .getAllByRole("heading")
      .map((h) => `${h.tagName} ${h.textContent}`);
    expect(levels).toEqual([
      "H1 Events",
      "H2 Upcoming shows",
      "H3 Future Show",
      "H2 Past shows",
    ]);
  });

  it("does not show the empty state", () => {
    render(<EventPage />);
    expect(screen.queryByText("No shows on the calendar right now")).toBeNull();
  });
});

describe("Events page with no upcoming shows", () => {
  beforeEach(() => {
    data.events = [];
  });

  it("shows the empty state headline and booking copy", () => {
    render(<EventPage />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "No shows on the calendar right now",
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "We're booking dates for 2027. Want Solar Garlic at your venue or festival?",
      ),
    ).toBeTruthy();
  });

  it("links the primary button to a booking inquiry email", () => {
    render(<EventPage />);
    const booking = screen.getByRole("link", { name: "Booking inquiry" });
    expect(booking.getAttribute("href")).toBe(
      "mailto:band@example.com?subject=Booking%20inquiry",
    );
  });

  it("links the secondary button to the mailing list signup", () => {
    render(<EventPage />);
    const alerts = screen.getByRole("link", { name: "Get show alerts" });
    expect(alerts.getAttribute("href")).toBe("/contact#mailing-list");
  });

  it("shows the social links", () => {
    render(<EventPage />);
    expect(screen.getByTestId("social-links")).toBeTruthy();
  });

  it("no longer shows the rehearsal photo", () => {
    render(<EventPage />);
    expect(
      screen.queryByAltText("Solar Garlic jamming at a rehearsal"),
    ).toBeNull();
  });
});

describe("Past shows", () => {
  beforeEach(() => {
    data.events = [];
  });

  it("lists past shows newest first with venue and date", () => {
    render(<EventPage />);
    const section = screen.getByRole("region", { name: "Past shows" });
    const items = within(section).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toContain("Armadillo Ranch");
    expect(items[0].textContent).toContain("Feb 28, 2026");
    expect(items[1].textContent).toContain("The Roxy on Broadway");
    expect(items[1].textContent).toContain("Nov 29, 2024");
  });

  it("links each past show to the videos page", () => {
    render(<EventPage />);
    const section = screen.getByRole("region", { name: "Past shows" });
    const links = within(section).getAllByRole("link", {
      name: /watch the set/i,
    });
    expect(links).toHaveLength(2);
    links.forEach((link) => expect(link.getAttribute("href")).toBe("/videos"));
  });
});
