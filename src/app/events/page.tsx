import type { Metadata } from "next";

import EventsPageContent from "./EventsPageContent";

export const metadata: Metadata = {
  title: "Shows",
};

export default function EventsPage() {
  return <EventsPageContent />;
}
