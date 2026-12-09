"use client";

import { parseJSON, format } from "date-fns";
import { tz } from "@date-fns/tz";

import Image from "next/image";
import { useState } from "react";

import { teko } from "@/fonts";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { buildIcs } from "@/lib/ics";
import { Event, TicketInfo } from "@/types";
import locationIconWhite from "../../public/location-icon-white.svg";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const {
    title,
    venue,
    venueUrl,
    address,
    addressUrl,
    bands,
    show,
    doors,
    cover,
    ticketsUrl,
    extraText,
    timezone = "America/Denver",
    ticketInfo,
  } = event;

  const [showTicketInfo, setShowTicketInfo] = useState<boolean>(false);

  const datetime = parseJSON(show, { in: tz(timezone) });
  const dateFormatted = format(datetime, "EEEE LLLL do");
  const showTime = format(datetime, "h:mmaaa");

  const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(buildIcs(event))}`;
  const icsName = `${
    title
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase() || "event"
  }.ics`;

  const doorsTime = doors
    ? format(parseJSON(doors, { in: tz(timezone) }), "haaa")
    : null;

  return (
    <Card className="flex min-w-full flex-col xl:min-h-96">
      <div className="border-b-purple-light flex flex-row flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 pb-3">
        <h3 className={`${teko.className} text-4xl xl:text-5xl text-yellow`}>
          {title}
        </h3>
        <p className="text-xl xl:text-2xl">{dateFormatted}</p>
      </div>
      <div className="flex flex-col gap-2 xl:gap-4 text-base lg:text-lg px-4 pt-4">
        <div className="flex flex-row flex-wrap justify-between gap-x-6">
          <a
            className="hover:text-yellow hover:underline"
            href={venueUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {venue}
          </a>

          <p>
            {!!doors && <span>Doors {doorsTime}, </span>}Show {showTime}
          </p>
        </div>
        <a
          className="hover:text-yellow hover:underline font-light"
          href={addressUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="flex flex-row gap-2">
            <Image
              src={locationIconWhite}
              alt="Location icon"
              width={30}
              height={30}
            />
            {address}
          </div>
        </a>

        {!!bands && <BandList bands={bands} />}
        {!!cover && <p>${cover} cover</p>}
        {!!ticketsUrl && (
          <div className="w-full flex flex-row justify-center">
            <Button
              className="mt-4 w-full"
              href={ticketsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Tickets
            </Button>
          </div>
        )}
        <a
          className="text-yellow self-start text-sm underline hover:opacity-80"
          href={icsHref}
          download={icsName}
        >
          Add to calendar
        </a>
        {!!extraText && <p className="text-md font-light">{extraText}</p>}

        {!!ticketInfo && !showTicketInfo && (
          <div className="w-full flex flex-row justify-center">
            <Button
              className="mt-4 w-full"
              onClick={() => setShowTicketInfo(true)}
            >
              Get Tickets
            </Button>
          </div>
        )}

        {!!ticketInfo && showTicketInfo && (
          <TicketInfoPanel ticketInfo={ticketInfo} />
        )}
      </div>
    </Card>
  );
}

function TicketInfoPanel({ ticketInfo }: { ticketInfo: TicketInfo }) {
  return (
    <div className="mt-4 text-base lg:text-lg bg-purple-light p-2 xl:p-4">
      <p>{ticketInfo.text}</p>
      <ul className="mt-2 flex flex-col gap-1">
        {ticketInfo.links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow underline hover:opacity-80"
            >
              {link.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BandList({ bands }: { bands: Array<string> }) {
  if (!bands) {
    return <></>;
  } else if (bands.length == 1) {
    return (
      <p>
        With <BandName band={bands[0]} />
      </p>
    );
  } else if (bands.length == 2) {
    return (
      <p>
        With <BandName band={bands[0]} /> and <BandName band={bands[1]} />
      </p>
    );
  } else {
    return (
      <p>
        With <BandName band={bands[0]} />
        {bands.slice(1, -1).map((band) => {
          return (
            <>
              , <BandName band={band} />
            </>
          );
        })}{" "}
        and <BandName band={bands[bands.length - 1]} />
      </p>
    );
  }
}

function BandName({ band }: { band: string }) {
  return <span className={"font-semibold"}>{band}</span>;
}
