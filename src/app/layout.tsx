import type { Metadata } from "next";
import "./globals.css";

import { NAV_ITEMS } from "@/constants";
import Nav from "@/components/Nav";
import { notoSans, teko } from "@/fonts";

export const metadata: Metadata = {
  title: "Solar Garlic",
  description:
    "Solar Garlic is a funky jam band playing around Denver Colorado",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSans.variable} ${teko.variable}`}>
      <body className="bg-purple h-screen w-screen font-sans text-white antialiased">
        <Nav items={NAV_ITEMS} />

        {children}
      </body>
    </html>
  );
}
