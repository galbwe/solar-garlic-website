export interface AccordionGroup<G, O> {
  id: string;
  title: string;
  subtext: string;
  options: Array<AccordionOption<O>>;
  data?: G;
}

export interface AccordionOption<O> {
  id: string;
  title: string;
  subtext: string;
  data?: O;
}

export interface TicketInfoLink {
  text: string;
  url: string;
}

export interface TicketInfo {
  text: string;
  links: Array<TicketInfoLink>;
}

export interface Event {
  id: string;
  title: string;
  venue: string;
  venueUrl?: string;
  address?: string;
  addressUrl?: string;
  bands?: Array<string>;
  doors?: string;
  show: string;
  timezone?: string;
  cover?: number;
  videos?: Array<Video>;
  ticketsUrl?: string;
  extraText?: string;
  ticketInfo?: TicketInfo;
}

export interface NavItem {
  title: string;
  href: string;
}

export interface Video {
  id: string;
  title: string;
  artist?: string;
  original?: boolean;
  url: string;
}

export interface AudioDownload {
  id: string;
  title: string;
  date: string;
  file: string;
  /** Where a live recording was made; absent for studio singles */
  venue?: string;
  spotify?: string;
  isDefault?: boolean;
}
