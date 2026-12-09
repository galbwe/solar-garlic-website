import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import YoutubePlayer from "../YoutubePlayer";

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

afterEach(cleanup);

const SRC = "https://www.youtube.com/embed/abc?si=x";

describe("YoutubePlayer", () => {
  it("sizes itself to fill the media layout by default", () => {
    render(<YoutubePlayer src={SRC} fallbackUrl="https://youtube.com" />);
    expect(screen.getByTitle("YouTube video player").classList).toContain(
      "2xl:h-4/5",
    );
  });

  it("lets the caller replace the default sizing", () => {
    render(
      <YoutubePlayer
        src={SRC}
        fallbackUrl="https://youtube.com"
        className="aspect-video w-full"
      />,
    );
    const iframe = screen.getByTitle("YouTube video player");
    expect(iframe.classList).toContain("aspect-video");
    expect(iframe.classList).not.toContain("2xl:h-4/5");
  });
});
