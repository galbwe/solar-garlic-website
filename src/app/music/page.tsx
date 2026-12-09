import type { Metadata } from "next";

import MusicPageContent from "./MusicPageContent";

export const metadata: Metadata = {
  title: "Music",
};

export default function MusicPage() {
  return <MusicPageContent />;
}
