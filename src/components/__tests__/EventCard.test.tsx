import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import EventCard from "../EventCard";
import { Event } from "@/types";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({
  teko: { className: "teko" },
}));

afterEach(cleanup);

const event = {
  id: "1",
  title: "Show",
  venue: "Venue",
  venueUrl: "https://example.com/venue",
  address: "1 Main St",
  addressUrl: "https://example.com/map",
  show: "2027-01-02T03:00:00Z",
};

describe("EventCard heading", () => {
  it("titles the card with a level 3 heading", () => {
    render(<EventCard event={event} />);
    expect(
      screen.getByRole("heading", { level: 3, name: "Show" }),
    ).toBeTruthy();
  });
});

describe("EventCard header", () => {
  it("wraps the date below a title instead of squeezing both", () => {
    render(<EventCard event={event} />);
    const header = screen.getByRole("heading", { name: "Show" }).parentElement;
    expect(header?.classList).toContain("flex-wrap");
    expect(header?.classList).toContain("gap-x-6");
  });

  it("shows the date once, in the event timezone", () => {
    // 03:00Z on Jan 2 is still Jan 1 in America/Denver
    render(<EventCard event={event} />);
    expect(screen.getAllByText("Friday January 1st")).toHaveLength(1);
    expect(screen.queryByTestId("date-block")).toBeNull();
  });
});

describe("EventCard tickets", () => {
  it("links to tickets without nesting a button in the link", () => {
    render(
      <EventCard event={{ ...event, ticketsUrl: "https://example.com/t" }} />,
    );
    const link = screen.getByRole("link", { name: "Get Tickets" });
    expect(link.getAttribute("href")).toBe("https://example.com/t");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.classList).toContain("bg-lavender");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("reveals ticket info from a primary button", () => {
    render(
      <EventCard
        event={{
          ...event,
          ticketInfo: {
            text: "Message us",
            links: [{ url: "https://example.com/i", text: "DM" }],
          },
        }}
      />,
    );
    const button = screen.getByRole("button", { name: "Get Tickets" });
    expect(button.classList).toContain("bg-lavender");
    fireEvent.click(button);
    expect(screen.getByText("Message us")).toBeTruthy();
    const dm = screen.getByRole("link", { name: "DM" });
    expect(dm.classList).toContain("text-yellow");
    expect(dm.getAttribute("style")).toBeNull();
  });
});

describe("EventCard type scale", () => {
  it("uses a valid padding class and body-sized details", () => {
    const { container } = render(<EventCard event={event} />);
    expect(container.querySelector(".p-x-4")).toBeNull();
    const details = container.querySelector(".px-4");
    expect(details).not.toBeNull();
    expect(details?.classList).toContain("text-base");
    expect(details?.classList).toContain("lg:text-lg");
    expect(details?.classList).not.toContain("text-xl");
    expect(details?.classList).not.toContain("xl:text-3xl");
  });
});

describe("EventCard ticket button sizing", () => {
  it("gives the link and the reveal button the same width", () => {
    const info = { text: "t", links: [] };
    const widths = (e: Event) => {
      const { unmount } = render(<EventCard event={e} />);
      const el = screen.getByText("Get Tickets");
      const w = [...el.classList].filter((c) => /(^|:)w-/.test(c)).sort();
      unmount();
      return w;
    };
    const link = widths({ ...event, ticketsUrl: "https://example.com/t" });
    const reveal = widths({ ...event, ticketInfo: info });
    expect(link.length).toBeGreaterThan(0);
    expect(link).toEqual(reveal);
  });
});

describe("EventCard add to calendar", () => {
  it("offers an .ics download as a secondary link", () => {
    render(<EventCard event={event} />);
    const link = screen.getByRole("link", { name: /add to calendar/i });
    expect(link.getAttribute("download")).toMatch(/\.ics$/);
    expect(link.getAttribute("href")).toMatch(/^data:text\/calendar/);
  });
});
