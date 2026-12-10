import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Site-wide share image (Open Graph and Twitter), generated at build time from
// the band photo and logo. Swap in a dedicated press photo when there is one.

export const alt = "Solar Garlic, Denver jam band, playing on stage";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PURPLE = "#200932";
const YELLOW = "#FFCB2E";

async function toDataUrl(file: string) {
  const data = await readFile(join(process.cwd(), "public", file), "base64");
  return `data:image/jpeg;base64,${data}`;
}

const bandPhoto = await toDataUrl("band-photo-02.jpg");
const logo = await toDataUrl("solar-garlic-logo.jpg");

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: PURPLE,
      }}
    >
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img
        src={bandPhoto}
        width={1200}
        height={630}
        style={{ objectFit: "cover", objectPosition: "top" }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 160,
          display: "flex",
          alignItems: "center",
          paddingLeft: 320,
          background: PURPLE,
          borderTop: `6px solid ${YELLOW}`,
        }}
      >
        <div
          style={{
            color: YELLOW,
            fontSize: 64,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          Denver jam band
        </div>
      </div>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img
        src={logo}
        width={240}
        height={240}
        style={{
          position: "absolute",
          left: 48,
          bottom: 32,
          borderRadius: 24,
          border: `6px solid ${YELLOW}`,
        }}
      />
    </div>,
    size,
  );
}
