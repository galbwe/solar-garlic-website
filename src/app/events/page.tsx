"use client";

import Link from "next/link";
import {
  compareAsc,
  compareDesc,
  constructNow,
  format,
  parseJSON,
} from "date-fns";
import { tz } from "@date-fns/tz";

import EventCard from "@/components/EventCard";
import SocialLinks from "@/components/SocialLinks";
import { CONTACT_EMAIL, EVENTS, PAST_EVENTS } from "@/constants";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

import type { Event } from "@/types";

const BOOKING_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Booking inquiry")}`;

export default function EventPage() {
  const events = getFutureEvents(EVENTS);
  const pastEvents = getPastEventsNewestFirst(PAST_EVENTS ?? []);

  return (
    <Container className="flex flex-col items-center pb-10">
      <PageHeader title="Events" />
      <div
        data-testid="events-list"
        className="flex w-full max-w-3xl flex-col gap-4"
      >
        {events.length > 0 ? (
          <>
            <h2 className="sr-only">Upcoming shows</h2>
            {events.map((e) => (
              <EventCard key={e.title} event={e} />
            ))}
          </>
        ) : (
          <EmptyState />
        )}
      </div>
      {pastEvents.length > 0 && <PastShows events={pastEvents} />}
    </Container>
  );
}

function EmptyState() {
  return (
    <Card className="flex flex-col items-center gap-6 text-center">
      <h2 className="font-display text-yellow text-5xl leading-none lg:text-6xl">
        No shows on the calendar right now
      </h2>
      <p className="max-w-xl text-lg lg:text-xl">
        We&apos;re booking dates for 2027. Want Solar Garlic at your venue or
        festival?
      </p>
      <div className="flex w-full flex-col justify-center gap-4 lg:flex-row">
        <Button href={BOOKING_HREF}>Booking inquiry</Button>
        <Button href="/contact#mailing-list" variant="secondary">
          Get show alerts
        </Button>
      </div>
      <SocialLinks width={40} height={40} />
    </Card>
  );
}

function PastShows({ events }: { events: Array<Event> }) {
  return (
    <section
      aria-labelledby="past-shows-heading"
      className="mt-10 w-full max-w-3xl"
    >
      <h2
        id="past-shows-heading"
        className="font-display text-yellow mb-4 text-4xl leading-none lg:text-5xl"
      >
        Past shows
      </h2>
      <ul className="rounded-card border-border bg-surface shadow-card divide-border divide-y border">
        {events.map((event) => (
          <li
            key={event.id}
            className="flex flex-col gap-1 px-6 py-4 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex flex-col">
              <span className="text-lg font-bold">{event.venue}</span>
              <span className="text-muted">{formatShowDate(event)}</span>
            </div>
            {!!event.videos?.length && (
              <Link
                href="/videos"
                className="text-yellow hover:text-yellow-light underline-offset-4 hover:underline"
              >
                Watch the set
                <span className="sr-only"> from {event.venue}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function formatShowDate({ show, timezone = "America/Denver" }: Event): string {
  return format(parseJSON(show, { in: tz(timezone) }), "LLL d, yyyy");
}

function getPastEventsNewestFirst(events: Array<Event>): Array<Event> {
  return [...events].sort((a, b) =>
    compareDesc(parseJSON(a.show), parseJSON(b.show)),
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
