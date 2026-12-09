import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import MusicPage from "../page";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({ teko: { className: "teko" } }));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

vi.mock("@/constants", () => ({
  CERVANTES_RECORDINGS: [
    {
      id: "sweet-sunshine",
      title: "Sweet Sunshine",
      date: "2026-09-13T00:00:00",
      file: "sweet-sunshine.mp3",
      venue: "Cervantes'",
    },
    {
      id: "people-of-the-sun",
      title: "People of the Sun",
      date: "2026-09-13T00:00:00",
      file: "people-of-the-sun.mp3",
      venue: "Cervantes'",
      isDefault: true,
    },
  ],
  SINGLES: [],
}));

describe("Music page", () => {
  it("shows the default track in the player's now-playing header", () => {
    render(<MusicPage />);
    expect(
      screen.getByRole("heading", { name: "People of the Sun" }),
    ).toBeTruthy();
    expect(screen.getByText("Live at Cervantes' · Sep 13, 2026")).toBeTruthy();
  });

  it("updates the now-playing header when another track is picked from the list", () => {
    render(<MusicPage />);
    fireEvent.click(screen.getByText("Sweet Sunshine"));
    expect(
      screen.getByRole("heading", { name: "Sweet Sunshine" }),
    ).toBeTruthy();
    expect(
      screen.queryByRole("heading", { name: "People of the Sun" }),
    ).toBeNull();
  });
});
