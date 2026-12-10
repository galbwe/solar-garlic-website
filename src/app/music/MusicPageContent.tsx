"use client";

import { useState } from "react";
import { format } from "date-fns";

import { CERVANTES_RECORDINGS, SINGLES } from "@/constants";
import Accordion from "@/components/Accordion";
import AudioPlayer from "@/components/AudioPlayer/AudioPlayer";
import MediaLayout from "@/components/MediaLayout";

import { AccordionGroup, AccordionOption, AudioDownload } from "@/types";

const SINGLES_GROUP_ID = "singles";
const CERVANTES_GROUP_ID = "cervantes-2026-09-13";

export default function MusicPage() {
  const singles = SINGLES ?? [];
  const cervantesRecordings = CERVANTES_RECORDINGS ?? [];
  const songs = [...singles, ...cervantesRecordings];
  const defaults = songs.filter((song) => song.isDefault || false);
  // we know the default will be in the cervantes group, so this is kinda overkill
  const defaultSong =
    defaults.length > 0 ? defaults[0] : songs.length > 0 ? songs[0] : null;

  const [selectedSongId, setSelectedSongId] = useState<string | null>(
    defaultSong?.id ?? null,
  );
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(
    // TODO: do this dynamically instead of hard coding
    CERVANTES_GROUP_ID,
  );

  const handleGroupClick = (group: AccordionGroup<null, AudioDownload>) => {
    setSelectedGroupId((prev) => (prev === group.id ? null : group.id));
  };
  const handleOptionClick = (option: AccordionOption<AudioDownload>) => {
    setSelectedSongId(option.id);
  };

  const cervantesGroup: AccordionGroup<null, AudioDownload> = {
    id: CERVANTES_GROUP_ID,
    title: "Live at Cervantes 9/13/26",
    subtext: "",
    options: cervantesRecordings.map(getAccordionOption),
  };

  const singlesGroup: AccordionGroup<null, AudioDownload> = {
    id: SINGLES_GROUP_ID,
    title: "Singles",
    subtext: "",
    options: singles.map(getAccordionOption),
  };

  return (
    <MediaLayout
      title="Music"
      player={
        <AudioPlayer
          songs={songs}
          selectedSongId={selectedSongId}
          onSelectedSongIdChange={setSelectedSongId}
        />
      }
      list={
        <Accordion
          groups={[cervantesGroup, singlesGroup]}
          selectedGroupId={selectedGroupId}
          selectedOptionId={selectedSongId}
          onGroupClick={handleGroupClick}
          onOptionClick={handleOptionClick}
        />
      }
    />
  );
}

function getAccordionOption(
  song: AudioDownload,
): AccordionOption<AudioDownload> {
  return {
    id: song.id,
    title: song.title,
    subtext: format(new Date(song.date), "LLLL do, yyyy"),
    data: song,
  };
}
