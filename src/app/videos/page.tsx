"use client";

import { useState } from "react";
import { parseJSON, format } from "date-fns";
import { tz } from "@date-fns/tz";

import YoutubePlayer from "@/components/YoutubePlayer";
import { PAST_EVENTS } from "@/constants";
import Accordion from "@/components/Accordion";
import MediaLayout from "@/components/MediaLayout";

import { AccordionGroup, AccordionOption, Event, Video } from "@/types";

export default function VideosPage() {
  // TODO: get list of past events from an api endpoint
  const events = PAST_EVENTS ?? [];
  const defaultEvent = events && events.length > 0 ? events[0] : null;
  const defaultVideo =
    defaultEvent && defaultEvent.videos && defaultEvent.videos.length > 0
      ? defaultEvent.videos[0]
      : null;
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(
    defaultVideo,
  );
  const [autoplay, setAutoplay] = useState<boolean>(false);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);

  const handleGroupClick = (group: AccordionGroup<Event, Video>) => {
    setSelectedGroupId((prev) => (prev === group.id ? null : group.id));
  };
  const handleOptionClick = (option: AccordionOption<Video>) => {
    setAutoplay(true);
    setSelectedVideo(option?.data || null);
  };

  return (
    <MediaLayout
      title="Videos"
      player={
        <YoutubePlayer
          src={selectedVideo?.url}
          autoplay={autoplay}
          fallbackUrl="https://www.youtube.com/@Solar_Garlic_Band"
        />
      }
      list={
        <Accordion
          groups={events.map(getAccordionGroup)}
          selectedGroupId={selectedGroupId}
          selectedOptionId={selectedVideo?.id ?? null}
          onGroupClick={handleGroupClick}
          onOptionClick={handleOptionClick}
        />
      }
    />
  );
}

function getAccordionOption(video: Video): AccordionOption<Video> {
  return {
    id: video.id,
    title: video.title,
    subtext: video.original ? "Original" : `${video.artist} Cover`,
    data: video,
  };
}

function getAccordionGroup({
  id,
  venue,
  show,
  videos,
  timezone = "America/Denver",
}: Event): AccordionGroup<Event, Video> {
  const datetime = parseJSON(show, { in: tz(timezone) });
  const displayDate = format(datetime, "LLLL do, yyyy");
  return {
    id: id,
    title: venue,
    subtext: displayDate,
    options: (videos ?? []).map(getAccordionOption),
  };
}
