"use client";

import Image from "next/image";
import { compareAsc, constructNow, parseJSON } from "date-fns";

import djGuysPhoto01 from "../../../public/solar-garlic-dj-guys-01.png";
import EventCard from "@/components/EventCard";
import SocialLinks from "@/components/SocialLinks";
import { EVENTS } from "@/constants";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

import type { Event } from "@/types";

export default function EventPage() {
  const events = getFutureEvents(EVENTS);

  return (
    <Container className="flex flex-col items-center">
      <PageHeader title="Events" />
      <div className="flex flex-row flex-wrap justify-center items-center xl:items-start w-full">
        {!!events && events.length > 0 ? (
          <div className="flex flex-col gap-4 items-center xl:items-start xl:w-5/12 xl:h-full">
            <h2 className="sr-only">Upcoming shows</h2>
            {events.map((e) => (
              <EventCard key={e.title} event={e} />
            ))}
          </div>
        ) : (
          <Card className="flex flex-col items-center justify-center gap-4 text-center">
            <h2 className="font-display text-yellow text-5xl">
              No upcoming shows.
            </h2>
            <p className="text-xl">
              Check us out on social to find out about our next show.
            </p>
            <SocialLinks width={40} height={40} />
          </Card>
        )}
        <div className="p-8">
          <Image
            className="h-auto w-[480px] max-w-full rounded-sm border-b-2 border-b-purple-light xl:w-[700px]"
            width={700}
            height={700}
            src={djGuysPhoto01}
            alt="Solar Garlic jamming at a rehearsal"
          />
        </div>
      </div>
    </Container>
  );
}

// TODO: move to a utility module
function getFutureEvents(events: Array<Event>): Array<Event> {
  return events.filter((event) => {
    const eventDate = parseJSON(event.show);
    const now = constructNow(eventDate);
    return compareAsc(now, eventDate) <= 0;
  });
}
