import { isWebpackDefaultLayer } from "next/dist/build/utils";
import { v4 as uuid4 } from "uuid";

import type { Event } from "@/types";

export const CONTACT_EMAIL = "solar.garlic.denver@gmail.com";

export const SPOTIFY_URL =
  "https://open.spotify.com/artist/4IZR8YGNefRlQcGTA0w8FU?si=IHxNK8jFSqmwY8JlwizKQQ";

export const INSTAGRAM_HANDLE = "@solar_garlic_band";

export const INSTAGRAM_URL = "https://www.instagram.com/solar_garlic_band/";

export const FACEBOOK_URL =
  "https://www.facebook.com/people/Solar-Garlic-Band/61557279204594/?mibextid=kFxxJD";

export const YOUTUBE_URL = "https://www.youtube.com/@solar_garlic_band";

export const FACEBOOK_ACCOUNT = "Solar-Garlic-Band";

export const NAV_ITEMS = [
  { title: "Home", href: "/" },
  { title: "Music", href: "/music" },
  { title: "Videos", href: "/videos" },
  { title: "Events", href: "/events" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export const CERVANTES_RECORDINGS = [
  {
    id: uuid4(),
    title: "Sweet Sunshine",
    date: "2026-09-13T00:00:00",
    venue: "Cervantes'",
    file: "sweet-sunshine-2026-09-13.mp3",
    isDefault: false,
  },
  {
    id: uuid4(),
    title: "Funky Bitch (Cover)",
    date: "2026-09-13T00:00:00",
    venue: "Cervantes'",
    file: "funky-bitch-2026-09-13.mp3",
    isDefault: false,
  },
  {
    id: uuid4(),
    title: "Maybe",
    date: "2026-09-13T00:00:00",
    venue: "Cervantes'",
    file: "maybe-2026-09-13.mp3",
    isDefault: false,
  },
  {
    id: uuid4(),
    title: "People of the Sun",
    date: "2026-09-13T00:00:00",
    venue: "Cervantes'",
    file: "people-of-the-sun-2026-09-13.mp3",
    isDefault: true,
  },
  {
    id: uuid4(),
    title: "All Fall Down (Cover)",
    date: "2026-09-13T00:00:00",
    venue: "Cervantes'",
    file: "all-fall-down-2026-09-13.mp3",
    isDefault: false,
  },
  {
    id: uuid4(),
    title: "Shining Lights",
    date: "2026-09-13T00:00:00",
    venue: "Cervantes'",
    file: "shining-lights-2026-09-13.mp3",
    isDefault: false,
  },
  {
    id: uuid4(),
    title: "Cat In The Window",
    date: "2026-09-13T00:00:00",
    venue: "Cervantes'",
    file: "cat-in-the-window-2026-09-13.mp3",
    isDefault: false,
  },
  {
    id: uuid4(),
    title: "17th Ave",
    date: "2026-09-13T00:00:00",
    venue: "Cervantes'",
    file: "17th-ave-2026-09-13.mp3",
    idDefault: false,
  },
];

export const SINGLES = [
  {
    id: uuid4(),
    title: "Shining Lights",
    date: "2026-06-26T00:00:00",
    file: "shining-lights-2026-06-26.mp3",
    spotify:
      "https://open.spotify.com/album/7FOjSHKG6B72dAoJKD3K8g?si=5u2uBlqvSnqV45YtxfAxhA",
    isDefault: false,
  },
];

// TODO: move events to an api call
export const EVENTS: Event[] = [
  {
    id: uuid4(),
    title: "SG at the DMV",
    venue: "The DMV",
    venueUrl:
      "https://dodenver.diy/place/44/The%20Denver%20Music%20Venue%20(DMV)",
    address: "2424 East 43rd Ave. Denver CO",
    addressUrl: "https://maps.app.goo.gl/9oCT38oQipKHBRGNA",
    show: "2027-02-28T02:00:00",
    timezone: "America/Denver",
    bands: ["ETAM"],
  },
];

export const PAST_EVENTS = [
  {
    id: uuid4(),
    title: "Take me to the RIVER",
    venue: "RIVER",
    show: "2026-05-30T04:30:00",
    timezone: "America/Denver",
    videos: [
      {
        id: uuid4(),
        title: "Franklin's Tower",
        artist: "The Grateful Dead",
        orginal: false,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=338",
      },
      {
        id: uuid4(),
        title: "People of the Sun",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=756",
      },
      {
        id: uuid4(),
        title: "All Fall Down",
        artist: "John Hartford",
        original: false,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=1056",
      },
      {
        id: uuid4(),
        title: "Shining Lights",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=1650",
      },
      {
        id: uuid4(),
        title: "Sweet Sunshine",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=2292",
      },
      {
        id: uuid4(),
        title: "Measure of Love",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=2692",
      },
      {
        id: uuid4(),
        title: "Maybe",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=2909",
      },
      {
        id: uuid4(),
        title: "Cat In The Window",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=3627",
      },
      {
        id: uuid4(),
        title: "17th Avenue",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/QCNytOCTFzM?si=c4gGIpoRHc6FyaVT&amp;start=4014",
      },
    ],
  },
  {
    id: uuid4(),
    title: "Armadillo Ranch February 2026",
    venue: "Armadillo Ranch",
    show: "2026-03-01T02:00:00",
    timezone: "America/Denver",
    videos: [
      {
        id: uuid4(),
        title: "Chinacat Sunflower",
        artist: "The Grateful Dead",
        original: false,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=x3Umk2ofs4rejBr3&amp;start=264",
      },
      {
        id: uuid4(),
        title: "I Know You Rider",
        artist: "The Grateful Dead",
        original: false,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=zG92ywxowy1quUD6&amp;start=583",
      },
      {
        id: uuid4(),
        title: "People of the Sun",
        artist: "Solar Garlic",
        original: true,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=-TNRzTTZWZQ8R9fA&amp;start=969",
      },
      {
        id: uuid4(),
        title: "All Fall Down",
        artist: "John Hartford",
        original: false,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=TDjhgMQVJzZTDAMP&amp;start=1452",
      },
      {
        id: uuid4(),
        title: "Shining Lights",
        artist: "Solar Garlic",
        original: true,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=s29v6BnwzXrzJoLC&amp;start=1784",
      },
      {
        id: uuid4(),
        title: "Mountain",
        artist: "Solar Garlic",
        original: true,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=8J17P3hvfyat0QaW&amp;start=2280",
      },
      {
        id: uuid4(),
        title: "Cat In The Window",
        artist: "Solar Garlic",
        original: true,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=CafZ77qhAn8l3BtY&amp;start=2611",
      },
      {
        id: uuid4(),
        title: "17th Avenue",
        artist: "Solar Garlic",
        original: true,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=zaNREE4QdJm4RhIz&amp;start=2977",
      },
      {
        id: uuid4(),
        title: "Franklin's Tower",
        artist: "The Grateful Dead",
        original: false,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=N2yKHF7Dg7k3rlF3&amp;start=4030",
      },
      {
        id: uuid4(),
        title: "Sweet Sunshine",
        artist: "Solar Garlic",
        original: true,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=6SVjvGlf2uKnS0r1&amp;start=4552",
      },
      {
        id: uuid4(),
        title: "What Does It Mean?",
        artist: "Solar Garlic",
        original: true,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=BYs4mrQrkFiErTW5&amp;start=4897",
      },
      {
        id: uuid4(),
        title: "Maybe",
        artist: "Solar Garlic",
        original: true,
        url: "https://youtube.com/embed/dnRlye4tEN8?si=oyNlQrBduPgmvogQ&amp;start=5326",
      },
    ],
  },
  {
    id: uuid4(),
    title: "Solar Garlic at The Lion's Lair",
    venue: "The Lion's Lair",
    show: "2025-07-18T03:00:00",
    timezone: "America/Denver",
    videos: [
      {
        id: uuid4(),
        title: "All Fall Down",
        artist: "John Hartford",
        original: false,
        url: "https://www.youtube.com/embed/7jgSNcS773E?si=T0f5Bhzkq3cfXbbk&amp",
      },
      {
        id: uuid4(),
        title: "Shining Lights",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/7jgSNcS773E?si=T0f5Bhzkq3cfXbbk&amp;start=321",
      },
      {
        id: uuid4(),
        title: "Everything's Right",
        artist: "Phish",
        original: false,
        url: "https://www.youtube.com/embed/7jgSNcS773E?si=T0f5Bhzkq3cfXbbk&amp;start=747",
      },
      {
        id: uuid4(),
        title: "What Does It Mean?",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/7jgSNcS773E?si=T0f5Bhzkq3cfXbbk&amp;start=1746",
      },
      {
        id: uuid4(),
        title: "17th Avenue",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/7jgSNcS773E?si=T0f5Bhzkq3cfXbbk&amp;start=2139",
      },
    ],
  },
  {
    id: uuid4(),
    title: "Solar Garlic Live at The Roxy",
    venue: "The Roxy on Broadway",
    show: "2024-11-30T04:00:00",
    timezone: "America/Denver",
    videos: [
      {
        id: uuid4(),
        title: "Turn On Your Love Light",
        artist: "Grateful Dead",
        original: false,
        url: "https://www.youtube.com/embed/rNgdOjsgs3Q?si=_eR9V5wC08z_H7Bz",
      },
      {
        id: uuid4(),
        title: "Measure of Love",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/rNgdOjsgs3Q?si=sOezmeCjiF4VXxG1&amp;start=435",
      },
      {
        id: uuid4(),
        title: "Funky Bitch",
        artist: "Phish",
        original: false,
        url: "https://www.youtube.com/embed/rNgdOjsgs3Q?si=QKpM_IOCoeotHeA0&amp;start=630",
      },
      {
        id: uuid4(),
        title: "Sweet Sunshine",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/rNgdOjsgs3Q?si=QKpM_IOCoeotHeA0&amp;start=960",
      },
      {
        id: uuid4(),
        title: "Spooky",
        artist: "Classics IV",
        original: false,
        url: "https://www.youtube.com/embed/rNgdOjsgs3Q?si=QKpM_IOCoeotHeA0&amp;start=1260",
      },
      {
        id: uuid4(),
        title: "Mountain",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/rNgdOjsgs3Q?si=QKpM_IOCoeotHeA0&amp;start=1785",
      },
      {
        id: uuid4(),
        title: "Chinacat Sunflower / I Know You Rider",
        artist: "Grateful Dead",
        original: false,
        url: "https://www.youtube.com/embed/rNgdOjsgs3Q?si=QKpM_IOCoeotHeA0&amp;start=2045",
      },
      {
        id: uuid4(),
        title: "Shining Lights",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/mAO2DMSR228?si=S0JNkbY1ROaAuXi9&amp;start=60",
      },
      {
        id: uuid4(),
        title: "Cat In The Window",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/mAO2DMSR228?si=S0JNkbY1ROaAuXi9&amp;start=695",
      },
      {
        id: uuid4(),
        title: "Show Me How",
        artist: "Men I Trust",
        original: false,
        url: "https://www.youtube.com/embed/mAO2DMSR228?si=S0JNkbY1ROaAuXi9&amp;start=1062",
      },
      {
        id: uuid4(),
        title: "Scarlet Begonias / Fire On The Mountain",
        artist: "Grateful Dead",
        original: false,
        url: "https://www.youtube.com/embed/mAO2DMSR228?si=S0JNkbY1ROaAuXi9&amp;start=1345",
      },
      {
        id: uuid4(),
        title: "Maybe",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/mAO2DMSR228?si=S0JNkbY1ROaAuXi9&amp;start=2400",
      },
      {
        id: uuid4(),
        title: "Music's Hot",
        artist: "Chris Robinson Brotherhood",
        original: false,
        url: "https://www.youtube.com/embed/64J5J2thvMU?si=Gqs6E2XK-c4emcuu&amp;start=0",
      },
      {
        id: uuid4(),
        title: "Blue Skies",
        artist: "Irving Berlin",
        original: false,
        url: "https://www.youtube.com/embed/64J5J2thvMU?si=Gqs6E2XK-c4emcuu&amp;start=450",
      },
      {
        id: uuid4(),
        title: "17th Avenue",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/64J5J2thvMU?si=Gqs6E2XK-c4emcuu&amp;start=850",
      },
      {
        id: uuid4(),
        title: "ACDC Bag / Come Together",
        artist: "Phish / Beatles",
        original: false,
        url: "https://www.youtube.com/embed/64J5J2thvMU?si=Gqs6E2XK-c4emcuu&amp;start=1370",
      },
      {
        id: uuid4(),
        title: "Part of the Process",
        artist: "Morcheeba",
        original: false,
        url: "https://www.youtube.com/embed/64J5J2thvMU?si=Gqs6E2XK-c4emcuu&amp;start=2005",
      },
      {
        id: uuid4(),
        title: "After Midnight / Funky Duck",
        artist: "Grateful Dead / Vulfpeck",
        original: false,
        url: "https://www.youtube.com/embed/64J5J2thvMU?si=Gqs6E2XK-c4emcuu&amp;start=2350",
      },
    ],
  },
  {
    id: uuid4(),
    title: "Solar Garlic Live at Fracos",
    venue: "Fracos",
    show: "2024-06-07T05:00:00",
    timezone: "America/Denver",
    videos: [
      {
        id: uuid4(),
        title: "ACDC Bag / Come Together",
        artist: "Phish / Beatles",
        original: false,
        url: "https://www.youtube.com/embed/kyRLgLgkq5A?si=T-5B9SG0po9j4TxW",
      },
      {
        id: uuid4(),
        title: "Franklin's Tower",
        artist: "Grateful Dead",
        original: false,
        url: "https://www.youtube.com/embed/eHtjRkWy2Mc?si=kFsNgLZFbZgSl2Mh",
      },
      {
        id: uuid4(),
        title: "Part of the Process",
        artist: "Morcheeba",
        original: false,
        url: "https://www.youtube.com/embed/VKwHHeYWgWI?si=IYdYQSzqSgKaQ548",
      },
      {
        id: uuid4(),
        title: "Doin' Things Right",
        artist: "Billy Strings",
        original: false,
        url: "https://www.youtube.com/embed/TYp2V7d76HQ?si=x-pVMT4ZHvetQHoX",
      },
      {
        id: uuid4(),
        title: "Spooky",
        artist: "Classics IV",
        original: false,
        url: "https://www.youtube.com/embed/UX8kohoSQvI?si=J9so3rs0C7rxk8ZN",
      },
      {
        id: uuid4(),
        title: "The Music's Hot",
        artist: "Chris Robinson Brotherhood",
        original: false,
        url: "https://www.youtube.com/embed/-E7zzIV2IRg?si=QHR_tL1phoELwL7c",
      },
      {
        id: uuid4(),
        title: "Sweet Sunshine",
        artist: "Solar Garlic",
        original: true,
        url: "https://www.youtube.com/embed/f-DuJ4H9Gb4?si=QZF85nPkFF3xttLu",
      },
      {
        id: uuid4(),
        title: "Chinacat Sunflower / I Know You Rider",
        artist: "Grateful Dead",
        original: false,
        url: "https://www.youtube.com/embed/Mp8zka2i8vI?si=mA_ZqBdi4FJknRU1",
      },
      {
        id: uuid4(),
        title: "After Midnight / Funky Duck",
        artist: "Grateful Dead / Vulfpeck",
        original: false,
        url: "https://www.youtube.com/embed/qa35_wDSwGw?si=bU6rFjVx-OE5oh6m",
      },
      {
        id: uuid4(),
        title: "Show Me How",
        artist: "Men I Trust",
        original: false,
        url: "https://www.youtube.com/embed/BlGxgeEysEE?si=Kn2_LegfsGSQlizO",
      },
    ],
  },
];
export const CONTACT_INFO = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    label: "Instagram",
    value: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
  },
  {
    label: "Facebook",
    value: FACEBOOK_ACCOUNT,
    href: FACEBOOK_URL,
  },
];
