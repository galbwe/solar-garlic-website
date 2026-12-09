import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Metadata } from "next";

import RootLayout, { metadata } from "../layout";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({
  notoSans: { variable: "noto-sans" },
  teko: { className: "teko", variable: "teko" },
}));

vi.mock("@/components/Nav", () => ({ default: () => null }));

describe("root layout metadata", () => {
  it("uses a title template with a descriptive default", () => {
    expect(metadata.title).toEqual({
      default: "Solar Garlic: Denver Jam Band",
      template: "%s · Solar Garlic",
    });
  });

  it("sets metadataBase to the production domain", () => {
    expect(metadata.metadataBase?.toString()).toBe(
      "https://solargarlicband.com/",
    );
  });

  it("configures Open Graph and a large-image Twitter card", () => {
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      siteName: "Solar Garlic",
      locale: "en_US",
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("renders MusicGroup structured data", () => {
    const html = renderToStaticMarkup(<RootLayout>content</RootLayout>);
    const match = html.match(
      /<script type="application\/ld\+json">(.*?)<\/script>/,
    );
    expect(match).not.toBeNull();
    expect(JSON.parse(match![1])).toMatchObject({
      "@context": "https://schema.org",
      "@type": "MusicGroup",
      name: "Solar Garlic",
      url: "https://solargarlicband.com",
    });
  });
});

describe("page titles", () => {
  it.each([
    ["music", "Music"],
    ["videos", "Videos"],
    ["events", "Shows"],
    ["about", "About"],
    ["contact", "Contact"],
  ])("/%s has the title %s", async (route, title) => {
    const { metadata } = (await import(`../${route}/page.tsx`)) as {
      metadata?: Metadata;
    };
    expect(metadata?.title).toBe(title);
  });
});
