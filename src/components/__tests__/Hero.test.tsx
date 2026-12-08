import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Hero from "../Hero";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({ teko: { className: "teko" } }));

// Vite imports images as bare strings; Next.js also provides dimensions
vi.mock("../../../public/armadillo-ranch-01.jpg", () => ({
  default: { src: "/wide.jpg", width: 1920, height: 1080 },
}));
vi.mock("../../../public/armadillo-ranch-01-sm.jpg", () => ({
  default: { src: "/narrow.jpg", width: 334, height: 544 },
}));

afterEach(cleanup);

function heroImage() {
  render(<Hero title="Solar Garlic" />);
  return screen.getByAltText("Solar Garlic on stage");
}

describe("Hero image", () => {
  it("loads eagerly with high priority", () => {
    const img = heroImage();
    expect(img.getAttribute("loading")).toBe("eager");
    expect(img.getAttribute("fetchpriority")).toBe("high");
  });

  it("covers the viewport without stretching at every breakpoint", () => {
    const img = heroImage();
    expect(img.classList).toContain("object-cover");
    expect(img.classList).toContain("fixed");
    expect(img.className).not.toContain("2xl:");
  });

  it("serves the wide photo to wide or landscape screens", () => {
    const source = heroImage().parentElement?.querySelector("source");
    expect(source?.getAttribute("media")).toBe(
      "(min-width: 768px), (orientation: landscape)",
    );
  });
});
