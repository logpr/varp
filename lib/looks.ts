import type { Shape } from "@/components/sculpture/shapes";

/** The colour field and the object that stand for a project, everywhere it appears. */
export interface Look {
  ground: string;
  ink: string;
  shape: Shape;
}

const BLACK = "#000000";

const LOOKS: Record<string, Look> = {
  pass2key: { ground: "#3a2ff0", ink: "#ffffff", shape: "drive" },
  omasnitch: { ground: "#ff4f2e", ink: BLACK, shape: "tower" },
  repodrop: { ground: "#cdf244", ink: BLACK, shape: "drop" },
  "clipboard-history": { ground: "#a5daf0", ink: BLACK, shape: "stack" },
  "chat-viewer": { ground: "#e3e4e6", ink: BLACK, shape: "bubble" },
};

export function lookOf(slug: string): Look | undefined {
  return LOOKS[slug];
}
