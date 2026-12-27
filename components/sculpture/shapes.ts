/*
  Solids, described by how far a point is from their surface: negative
  inside, positive outside. y runs from -1 (floor) to 1 (top), z faces the
  reader. Nothing here is drawn; sculpture.tsx cuts them into slices.
*/

export type Solid = (x: number, y: number, z: number) => number;

function box(x: number, y: number, z: number, w: number, h: number, d: number, round = 0): number {
  const qx = Math.abs(x) - w + round;
  const qy = Math.abs(y) - h + round;
  const qz = Math.abs(z) - d + round;
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0));
  return outside + Math.min(Math.max(qx, qy, qz), 0) - round;
}

/** Rounded in the plane the reader sees, flat front to back. */
function plate(x: number, y: number, z: number, w: number, h: number, d: number, round: number): number {
  return Math.max(box(x, y, 0, w, h, 1, round), Math.abs(z) - d);
}

function tube(x: number, z: number, radius: number): number {
  return Math.hypot(x, z) - radius;
}

function between(y: number, low: number, high: number): number {
  return Math.max(low - y, y - high);
}

/** A USB drive, standing on its end. */
const drive: Solid = (x, y, z) => {
  const body = box(x, y + 0.42, z, 0.46, 0.58, 0.24, 0.12);
  const core = box(x, 0, z, 0.41, 1, 0.19, 0.08);
  const groove = Math.max(Math.abs(y + 0.02) - 0.03, -core);
  const plug = box(x, y - 0.5, z, 0.32, 0.46, 0.15, 0.03);
  const holes = box(Math.abs(x) - 0.15, y - 0.62, z, 0.07, 0.08, 1);
  return Math.min(Math.max(body, -groove), Math.max(plug, -holes));
};

/** A round tower with a gate: the wall in "firewall". */
const tower: Solid = (x, y, z) => {
  const slope = 0.5 + Math.max(0, -0.55 - y) * 0.35;
  const shaft = Math.max(tube(x, z, slope), between(y, -1, 0.42));
  const crown = Math.max(tube(x, z, 0.64), between(y, 0.34, 0.92));
  const well = Math.max(tube(x, z, 0.46), 0.5 - y);
  const gaps = Math.max(0.68 - y, -Math.sin(Math.atan2(z, x) * 7) * 0.2);
  const gate = Math.max(Math.min(box(x, y + 0.85, 0, 0.17, 0.3, 1), Math.hypot(x, y + 0.55) - 0.17), 0.12 - z);
  const slit = Math.max(box(x, y - 0.05, 0, 0.04, 0.16, 1), 0.2 - z);
  return Math.max(Math.min(shaft, crown), -well, -gaps, -gate, -slit);
};

/** An arrow coming down into an open tray. */
const drop: Solid = (x, y, z) => {
  const shaft = Math.max(tube(x, z, 0.2), between(y, 0.2, 1));
  const head = Math.max(tube(x, z, Math.max(0, (y + 0.5) * 0.78)), between(y, -0.5, 0.24));
  const outer = box(x, y + 0.82, z, 0.86, 0.18, 0.86, 0.06);
  const inner = box(x, y + 0.6, z, 0.72, 0.3, 0.72, 0.04);
  return Math.min(shaft, head, Math.max(outer, -inner));
};

/** What was copied, one sheet on top of the other. */
const stack: Solid = (x, y, z) => {
  const pitch = 0.29;
  const index = Math.min(6, Math.max(0, Math.round((y + 0.88) / pitch)));
  const turn = index * 0.2 - 0.5;
  const px = x * Math.cos(turn) - z * Math.sin(turn);
  const pz = x * Math.sin(turn) + z * Math.cos(turn);
  return box(px, y + 0.88 - index * pitch, pz, 0.6, 0.095, 0.6, 0.05);
};

/** A speech bubble with three dots pressed into it. */
const bubble: Solid = (x, y, z) => {
  const body = plate(x, y - 0.24, z, 0.92, 0.58, 0.24, 0.3);
  const reach = (y + 0.86) * 0.62;
  const tail = Math.max(between(y, -0.86, -0.1), -0.62 - x, x + 0.62 - reach, Math.abs(z) - 0.24);
  const dots = Math.min(...[-0.42, 0, 0.42].map((at) => Math.hypot(x - at, y - 0.24) - 0.115));
  return Math.max(Math.min(body, tail), -dots);
};

export const SHAPES = { drive, tower, drop, stack, bubble };

export type Shape = keyof typeof SHAPES;
