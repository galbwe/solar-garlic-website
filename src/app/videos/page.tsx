import type { Metadata } from "next";

import VideosPageContent from "./VideosPageContent";

export const metadata: Metadata = {
  title: "Videos",
};

export default function VideosPage() {
  return <VideosPageContent />;
}
