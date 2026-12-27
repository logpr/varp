/*
  Everything the home page lists, in the order it lists it.
*/

import { featuredProjects } from "./projects";

export interface Line {
  name: string;
  note?: string;
  href: string;
  external?: boolean;
}

export const work: Line[] = [
  {
    name: "Weond, Inc.",
    note: "Co-Founder",
    href: "/work#weond",
  },
  {
    name: "OMNIVEEN",
    note: "Founder Developer",
    href: "/work#omniveen",
  },
  {
    name: "BK Law",
    note: "IT Support",
    href: "/work#bk-law",
  },
  {
    name: "DF Advertising agency",
    note: "Frontend Developer",
    href: "/work#df-advertising",
  },
];

export const software: Line[] = featuredProjects().map((project) => ({
  name: project.title,
  note: project.note || undefined,
  href: `/projects/${project.slug}`,
}));

export const elsewhere: Line[] = [
  {
    name: "GitHub",
    note: "@logpr",
    href: "https://github.com/logpr",
    external: true,
  },
  {
    name: "X",
    note: "@whyvarp",
    href: "https://x.com/whyvarp",
    external: true,
  },
  {
    name: "YouTube",
    note: "@whoisvarp",
    href: "https://www.youtube.com/@whoisvarp",
    external: true,
  },
];

export const EMAIL = "hello@varp.dev";
