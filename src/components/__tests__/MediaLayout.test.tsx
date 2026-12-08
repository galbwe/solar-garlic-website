import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import MediaLayout from "../MediaLayout";

vi.mock("@/fonts", () => ({ teko: { className: "teko" } }));

afterEach(cleanup);

describe("MediaLayout", () => {
  it("shows the page heading at every screen size", () => {
    render(<MediaLayout title="Music" player={null} list={null} />);
    const h1 = screen.getByRole("heading", { level: 1, name: "Music" });
    expect(h1.classList).not.toContain("hidden");
    expect(h1.classList).toContain("font-display");
  });
});
