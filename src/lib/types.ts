export type Link = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  caption: string;
};

export type Screenshot = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Mono kicker parts, e.g. ["dubhacks 2026", "frontend owner"]. */
  kicker: string[];
  dates: string;
  summary: string;
  stack: string[];
  stats?: Stat[];
  image?: Screenshot;
  /** The first link is the card's primary destination. */
  links: Link[];
};

export type MinorProject = {
  date: string;
  name: string;
  note: string;
  href?: string;
};

/** An organization's logo (path under /public), or initials when there's no logo. */
export type OrgMark = {
  logo?: string;
  initials?: string;
  /** The logo is white/light, so show it on a dark tile instead of the default white one. */
  darkTile?: boolean;
};

export type Role = OrgMark & {
  title: string;
  org: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  bullets: string[];
  href?: string;
};

export type EarlierRole = OrgMark & {
  date: string;
  title: string;
  org: string;
  note: string;
};

export type ShipLogEntry = {
  date: string;
  slug: string;
  note: string;
};
