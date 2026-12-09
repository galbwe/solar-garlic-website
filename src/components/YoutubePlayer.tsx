import Image from "next/image";

import youtubeIcon from "../../public/youtube.svg";

const VIDEO_SIZE =
  "w-full h-[35%] md:h-[50%] lg:h-[60%] xl:h-[65%] 2xl:h-4/5 2xl:w-4/5";

interface YoutubePlayerProps {
  src?: string;
  autoplay?: boolean;
  fallbackUrl: string;
  /** Replaces the default sizing, which fills the media layout */
  className?: string;
}

export default function YoutubePlayer({
  src,
  autoplay = false,
  fallbackUrl,
  className = VIDEO_SIZE,
}: YoutubePlayerProps) {
  if (src) {
    // set the autoplay parameter in the youtube source url
    const urlParams = new URLSearchParams(src);
    let youtubeUrl = src;
    if (autoplay && Number(urlParams.get("autoplay")) !== 1) {
      youtubeUrl = `${youtubeUrl}&autoplay=1`;
    } else if (!autoplay && Number(urlParams.get("autoplay")) === 1) {
      youtubeUrl = youtubeUrl.replace("autoplay=1", "autoplay=0");
    }
    // enable the js api in url params if it is not present
    if (Number(urlParams.get("enablejsapi")) !== 1) {
      youtubeUrl = `${youtubeUrl}&enablejsapi=1`;
    }

    // disable related videos
    youtubeUrl = youtubeUrl.replace("&rel=1", "");
    youtubeUrl = `${youtubeUrl}&rel=0`;

    // use white controls instead of red to stay closer to the sites theme
    youtubeUrl = youtubeUrl.replace("&color=red", "");
    youtubeUrl = `${youtubeUrl}&color=white`;

    return (
      <iframe
        className={`${className} rounded-sm border-2 border-purple-light`}
        src={youtubeUrl}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  // return a placeholder if no video source
  // link to the fallbackUrl, which should be the band's youtube channel
  return (
    <a
      className={className}
      href={fallbackUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="flex h-full w-full items-center justify-center rounded border-2 border-purple-light bg-purple">
        <Image
          width={100}
          height={100}
          src={youtubeIcon}
          alt={"Youtube Icon"}
        />
      </div>
    </a>
  );
}
