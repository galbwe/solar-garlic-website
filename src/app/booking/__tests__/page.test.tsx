import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import BookingPage, { metadata } from "../page";
import { BOOKING_MAILTO, getPastVenues } from "../booking";
import { PAST_EVENTS } from "@/constants";

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

// the audio player drives an <audio> element that jsdom can't play
vi.mock("@/components/booking/FeaturedTrack", () => ({
  default: () => <div data-testid="featured-track" />,
}));

afterEach(cleanup);

describe("Booking page", () => {
  it("is titled Book Us", () => {
    expect(metadata.title).toBe("Book Us");
    render(<BookingPage />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Book Us",
    );
  });

  it("leads with the one-sentence pitch", () => {
    render(<BookingPage />);
    expect(
      screen.getByText(
        /Solar Garlic is a Denver jam band blending funk grooves, indie songwriting and long-form improvisation\./,
      ),
    ).toBeTruthy();
  });

  it("has a booking inquiry button that emails the band", () => {
    render(<BookingPage />);
    const buttons = screen.getAllByRole("link", { name: "Booking inquiry" });
    expect(buttons.length).toBeGreaterThan(0);
    for (const button of buttons) {
      expect(button.getAttribute("href")).toBe(BOOKING_MAILTO);
    }
  });

  it("lists the artists fans of the band also like", () => {
    render(<BookingPage />);
    const list = screen.getByRole("list", { name: "For fans of" });
    const items = within(list)
      .getAllByRole("listitem")
      .map((li) => li.textContent);
    expect(items).toEqual([
      "Grateful Dead",
      "Phish",
      "Vulfpeck",
      "Men I Trust",
      "Billy Strings",
    ]);
  });

  it("builds the past venues row from PAST_EVENTS", () => {
    render(<BookingPage />);
    const list = screen.getByRole("list", { name: "Past venues" });
    const items = within(list)
      .getAllByRole("listitem")
      .map((li) => li.textContent);
    expect(items).toEqual(getPastVenues(PAST_EVENTS));
    expect(items).toContain("The Roxy on Broadway");
  });

  it("embeds a featured live video and the featured track", () => {
    render(<BookingPage />);
    expect(screen.getByTitle("YouTube video player")).toBeTruthy();
    expect(screen.getByTestId("featured-track")).toBeTruthy();
  });

  it("offers the press assets that exist today as downloads", () => {
    render(<BookingPage />);
    const pressKit = screen.getByRole("region", { name: "Press kit" });
    const downloads = within(pressKit)
      .getAllByRole("link")
      .filter((a) => a.hasAttribute("download"))
      .map((a) => a.getAttribute("href"));
    expect(downloads).toEqual(
      expect.arrayContaining([
        "/band-photo-02.jpg",
        "/armadillo-ranch-01.jpg",
        "/solar-garlic-logo.jpg",
      ]),
    );
  });

  it("marks the press kit items still waiting on the band as coming soon", () => {
    render(<BookingPage />);
    const pressKit = screen.getByRole("region", { name: "Press kit" });
    expect(
      within(pressKit).getByText(/Stage plot and input list/),
    ).toBeTruthy();
    expect(within(pressKit).getAllByText(/Coming soon/).length).toBeGreaterThan(
      0,
    );
  });
});
