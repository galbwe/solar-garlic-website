import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import PageHeader from "../PageHeader";

afterEach(cleanup);

describe("PageHeader", () => {
  it("renders the title as the level 1 heading", () => {
    render(<PageHeader title="Music" />);
    const h1 = screen.getByRole("heading", { level: 1, name: "Music" });
    expect(h1.classList).toContain("font-display");
  });

  it("renders the subtitle when given", () => {
    render(<PageHeader title="Music" subtitle="Live recordings" />);
    expect(screen.getByText("Live recordings")).toBeTruthy();
  });

  it("renders no subtitle element by default", () => {
    const { container } = render(<PageHeader title="Music" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("can use tighter spacing for full-height layouts", () => {
    const { container } = render(<PageHeader title="Music" compact />);
    expect(container.querySelector("header")!.classList).not.toContain("mt-10");
  });
});
