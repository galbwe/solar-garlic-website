import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import About from "../page";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({ teko: { className: "teko" } }));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

afterEach(cleanup);

describe("About page", () => {
  it("limits the bio to a readable line length", () => {
    render(<About />);
    const paragraphs = [
      screen.getByText(/Denver-based jam band/),
      screen.getByText(/See you out there/),
    ];
    for (const p of paragraphs) {
      expect(p.classList).toContain("max-w-prose");
    }
  });
});
