import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Card from "../Card";

afterEach(cleanup);

describe("Card", () => {
  it("uses the card tokens", () => {
    render(<Card>content</Card>);
    const el = screen.getByText("content");
    for (const name of [
      "bg-surface",
      "border-border",
      "rounded-card",
      "shadow-card",
    ]) {
      expect(el.classList).toContain(name);
    }
  });

  it("keeps extra classes", () => {
    render(<Card className="text-center">content</Card>);
    expect(screen.getByText("content").classList).toContain("text-center");
  });
});
