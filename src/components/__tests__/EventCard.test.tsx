import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import EventCard from "../EventCard";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({
  teko: { className: "teko" },
  notoSansDisplay: { className: "noto-display" },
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
