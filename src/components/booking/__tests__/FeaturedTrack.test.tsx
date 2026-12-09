import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import FeaturedTrack from "../FeaturedTrack";
import AudioPlayer from "@/components/AudioPlayer/AudioPlayer";
import type { AudioDownload } from "@/types";

vi.mock("@/components/AudioPlayer/AudioPlayer", () => ({
  default: vi.fn(() => null),
}));

afterEach(cleanup);

const song: AudioDownload = {
  id: "s1",
  title: "Shining Lights",
  date: "2026-06-26T00:00:00",
  file: "shining-lights-2026-06-26.mp3",
};

describe("FeaturedTrack", () => {
  it("shows the track title", () => {
    render(<FeaturedTrack song={song} />);
    expect(screen.getByText("Shining Lights")).toBeTruthy();
  });

  it("loads just that song into the shared audio player", () => {
    render(<FeaturedTrack song={song} />);
    expect(vi.mocked(AudioPlayer).mock.lastCall?.[0]).toMatchObject({
      songs: [song],
      selectedSongId: "s1",
    });
  });
});
