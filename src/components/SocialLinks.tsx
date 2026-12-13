import Image from "next/image";

import spotifyIcon from "../../public/spotify.svg";
import instagramIcon from "../../public/instagram.svg";
import facebookIcon from "../../public/facebook.svg";
import youtubeIcon from "../../public/youtube.svg";
import emailIcon from "../../public/email.svg";
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SPOTIFY_URL,
  YOUTUBE_URL,
} from "@/constants";

interface SocialLinksProps {
  width: number;
  height: number;
  /** Layout and visibility are up to the caller, e.g. "hidden xl:flex". */
  className?: string;
}

// min-h-11 / min-w-11 keep every icon a tap target of at least 44x44px
const linkClassName =
  "inline-flex items-center justify-center min-h-11 min-w-11";

export default function SocialLinks({
  width,
  height,
  className = "",
}: SocialLinksProps) {
  return (
    <div
      className={`flex flex-row flex-wrap justify-center items-center gap-2 ${className}`}
    >
      <a
        href={SPOTIFY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        <Image
          src={spotifyIcon}
          alt="Spotify icon"
          width={width}
          height={height}
        />
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        <Image
          src={instagramIcon}
          alt="Instagram icon"
          width={width}
          height={height}
        />
      </a>
      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        <Image
          src={facebookIcon}
          alt="Facebook icon"
          width={width}
          height={height}
        />
      </a>
      <a
        href={YOUTUBE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        <Image
          src={youtubeIcon}
          alt="Youtube icon"
          width={width}
          height={height}
        />
      </a>
      <a href={`mailto:${CONTACT_EMAIL}`} className={linkClassName}>
        <Image src={emailIcon} alt="Email icon" width={width} height={height} />
      </a>
    </div>
  );
}
