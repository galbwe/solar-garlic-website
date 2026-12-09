import { Noto_Sans, Teko } from "next/font/google";

// Font Weight Inventory
// ---------------------
// notoSans (body / general text):
//   300 — font-light     (light-weight accents)
//   400 — normal         (default body text)
//   600 — font-semibold  (medium-emphasis text)
//   700 — font-bold      (high-emphasis text and buttons)
//
// teko (headings / navigation):
//   400 — regular        (all heading elements; no font-weight utilities applied)

export const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

export const teko = Teko({
  variable: "--font-teko",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});
