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
      <div className="grid w-full max-w-xl gap-6 pb-10 xl:max-w-none xl:grid-cols-2 xl:items-start">
        <div data-testid="events-list" className="flex flex-col gap-4">
          {!!events && events.length > 0 ? (
            <>
              <h2 className="sr-only">Upcoming shows</h2>
              {events.map((e) => (
                <EventCard key={e.title} event={e} />
              ))}
            </>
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
        </div>
        <Image
          className="border-b-purple-light h-auto w-full rounded-sm border-b-2"
          width={700}
          height={700}
          src={djGuysPhoto01}
          alt="Solar Garlic jamming at a rehearsal"
        />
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
