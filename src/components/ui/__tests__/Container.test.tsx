import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Container from "../Container";

afterEach(cleanup);

describe("Container", () => {
  it("centres its children at the shared width", () => {
    render(<Container>content</Container>);
    const el = screen.getByText("content");
    expect(el.classList).toContain("mx-auto");
    expect(el.classList).toContain("max-w-6xl");
  });

  it("keeps extra classes", () => {
    render(<Container className="pb-40">content</Container>);
    expect(screen.getByText("content").classList).toContain("pb-40");
  });
});
