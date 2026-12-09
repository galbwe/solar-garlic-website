import type { Metadata } from "next";

import { PAST_EVENTS, SINGLES, YOUTUBE_URL } from "@/constants";
import FeaturedTrack from "@/components/booking/FeaturedTrack";
import YoutubePlayer from "@/components/YoutubePlayer";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import {
  BOOKING_MAILTO,
  BOOKING_PITCH,
  FOR_FANS_OF,
  getFeaturedSet,
  getPastVenues,
} from "./booking";

export const metadata: Metadata = {
  title: "Book Us",
};

const SECTION_HEADING =
  "font-display text-yellow text-4xl leading-none tracking-wide lg:text-5xl";

// Assets the band already has on the site. Replace these with dedicated
// high-res press photos and logo files once they arrive (#214).
const PRESS_DOWNLOADS = [
  { label: "Band photo (rehearsal)", href: "/band-photo-02.jpg" },
  { label: "Live photo (Armadillo Ranch)", href: "/armadillo-ranch-01.jpg" },
  { label: "Logo (JPG)", href: "/solar-garlic-logo.jpg" },
];

// Waiting on the band for these (#214). Don't invent them: add each as a
// download above once the real file exists.
const PRESS_COMING_SOON = [
  "Short and long bio",
  "Logo files (vector and transparent PNG)",
  "Stage plot and input list (PDF)",
];

export default function BookingPage() {
  const pastVenues = getPastVenues(PAST_EVENTS);
  const featuredSet = getFeaturedSet(PAST_EVENTS);
  const featuredSong = SINGLES[0];

  return (
    <Container className="flex flex-col gap-10 pb-20 lg:gap-16">
      <PageHeader
        title="Book Us"
        subtitle="For venues, festivals and promoters"
      />

      <Card className="flex flex-col items-center gap-6 text-center">
        <p className="max-w-prose text-xl leading-relaxed lg:text-2xl">
          {BOOKING_PITCH}
        </p>
        <div className="flex flex-col items-center gap-2">
          <h2
            id="for-fans-of"
            className="text-muted text-sm uppercase tracking-wide"
          >
            For fans of
          </h2>
          <ul
            aria-labelledby="for-fans-of"
            className="text-yellow flex flex-wrap justify-center gap-x-6 gap-y-1 text-lg lg:text-xl"
          >
            {FOR_FANS_OF.map((artist) => (
              <li key={artist}>{artist}</li>
            ))}
          </ul>
        </div>
        <Button href={BOOKING_MAILTO} className="h-14 px-10 text-xl">
          Booking inquiry
        </Button>
      </Card>

      {pastVenues.length > 0 && (
        <section className="flex flex-col items-center gap-4 text-center">
          <h2 id="past-venues" className={SECTION_HEADING}>
            Past venues
          </h2>
          <ul
            aria-labelledby="past-venues"
            className="flex flex-wrap justify-center gap-3"
          >
            {pastVenues.map((venue) => (
              <li
                key={venue}
                className="border-border bg-surface rounded-control border px-4 py-2 text-lg"
              >
                {venue}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="grid gap-6 xl:grid-cols-2">
        {featuredSet && (
          <Card className="flex flex-col gap-4">
            <h2 className={SECTION_HEADING}>Watch a full set</h2>
            <p className="text-muted">Live at {featuredSet.event.venue}</p>
            <YoutubePlayer
              src={featuredSet.video.url}
              fallbackUrl={YOUTUBE_URL}
              className="aspect-video h-auto w-full"
            />
          </Card>
        )}
        {featuredSong && (
          <Card className="flex flex-col items-center gap-4">
            <h2 className={`${SECTION_HEADING} self-start`}>Listen</h2>
            <FeaturedTrack song={featuredSong} />
          </Card>
        )}
      </section>

      <section aria-labelledby="press-kit">
        <Card className="flex flex-col gap-6">
          <h2 id="press-kit" className={SECTION_HEADING}>
            Press kit
          </h2>
          <ul className="flex flex-col gap-3 text-lg">
            {PRESS_DOWNLOADS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  download
                  className="text-yellow hover:text-yellow-light hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
            {PRESS_COMING_SOON.map((item) => (
              <li key={item} className="text-muted">
                {item} <span className="text-sm italic">(Coming soon)</span>
              </li>
            ))}
          </ul>
          <p className="text-muted">
            Need something that isn&apos;t here yet? Ask in your booking inquiry
            and we&apos;ll send it over.
          </p>
        </Card>
      </section>

      <Card className="flex flex-col items-center gap-4 text-center">
        <h2 className={SECTION_HEADING}>Want Solar Garlic at your venue?</h2>
        <Button href={BOOKING_MAILTO} className="h-14 px-10 text-xl">
          Booking inquiry
        </Button>
      </Card>
    </Container>
  );
}
