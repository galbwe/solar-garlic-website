import type { Metadata } from "next";
import "./globals.css";

import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  NAV_ITEMS,
  SPOTIFY_URL,
  YOUTUBE_URL,
} from "@/constants";
import Nav from "@/components/Nav";
import { notoSans, teko } from "@/fonts";

const SITE_URL = "https://solargarlicband.com";
const DESCRIPTION =
  "Solar Garlic is a funky jam band playing around Denver Colorado";

// The share image comes from `opengraph-image.tsx` in this folder, which Next
// picks up automatically for every route.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Solar Garlic: Denver Jam Band",
    template: "%s · Solar Garlic",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Solar Garlic",
    locale: "en_US",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    description: DESCRIPTION,
  },
};

const musicGroupJsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "Solar Garlic",
  url: SITE_URL,
  description: DESCRIPTION,
  genre: ["Jam band", "Funk", "Indie"],
  email: CONTACT_EMAIL,
  location: {
    "@type": "Place",
    name: "Denver, Colorado",
  },
  sameAs: [SPOTIFY_URL, INSTAGRAM_URL, FACEBOOK_URL, YOUTUBE_URL],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSans.variable} ${teko.variable}`}>
      <body className="bg-purple h-screen w-screen font-sans text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(musicGroupJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Nav items={NAV_ITEMS} />

        {children}
      </body>
    </html>
  );
}
