/* The documentary on the home page. Chapter times are the film's own title cards. */

export interface Chapter {
  title: string;
  /** Seconds from the start. */
  at: number;
}

const ID = "xDPf2CcQlxk";

export const FILM = {
  id: ID,
  url: `https://www.youtube.com/watch?v=${ID}`,
  title: "The AI Revolution: Welcome to the Future",
  description:
    "A four-minute documentary about what AI has already changed, from web traffic to cancer screening. I created and wrote it; the visuals, music and voice were made with AI.",
  published: "2026-12-26T05:36:27-08:00",
  seconds: 238,
  still: "/film/still.webp",
  chapters: [
    { title: "The rush", at: 10 },
    { title: "The copies", at: 36 },
    { title: "The decisions", at: 107 },
    { title: "The other half", at: 156 },
    { title: "Our turn", at: 180 },
  ] satisfies Chapter[],
};

/** 107 → "1:47" */
export function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
