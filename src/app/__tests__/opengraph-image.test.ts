import { describe, it, expect } from "vitest";
import { alt, contentType, size } from "../opengraph-image";

describe("Open Graph share image", () => {
  it("is a 1200×630 PNG", () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe("image/png");
  });

  it("has alt text naming the band", () => {
    expect(alt).toMatch(/Solar Garlic/);
    expect(alt).toMatch(/Denver jam band/i);
  });
});
