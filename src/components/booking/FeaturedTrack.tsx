"use client";

import { useState } from "react";

import AudioPlayer from "@/components/AudioPlayer/AudioPlayer";
import type { AudioDownload } from "@/types";

interface FeaturedTrackProps {
  song: AudioDownload;
}

/** A single track in the site's audio player */
export default function FeaturedTrack({ song }: FeaturedTrackProps) {
  const [selectedSongId, setSelectedSongId] = useState<string | null>(song.id);

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <p className="font-display text-yellow text-3xl">{song.title}</p>
      <AudioPlayer
        songs={[song]}
        selectedSongId={selectedSongId}
        onSelectedSongIdChange={setSelectedSongId}
      />
    </div>
  );
}
