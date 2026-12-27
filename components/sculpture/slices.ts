import type { Solid } from "./shapes";

/** One level of a solid: its height and the outlines found there, as x, z pairs. */
export interface Slice {
  y: number;
  outlines: Float32Array[];
}

const GRID = 84;
const SPAN = 1.08;

/*
  Marching squares. Corners of a cell are numbered 1, 2, 4, 8 clockwise from
  the top left and its sides 0 to 3 clockwise from the top. For each mix of
  corners inside the solid: from which side the outline enters and by which
  it leaves, always with the solid on its left.
*/
const CROSSINGS: [number, number][][] = [
  [], [[3, 0]], [[0, 1]], [[3, 1]],
  [[1, 2]], [[3, 0], [1, 2]], [[0, 2]], [[3, 2]],
  [[2, 3]], [[2, 0]], [[0, 1], [2, 3]], [[2, 1]],
  [[1, 3]], [[1, 0]], [[0, 3]], [],
];

function outlinesAt(solid: Solid, y: number): Float32Array[] {
  const size = GRID + 1;
  const at = (index: number) => (index / GRID) * 2 * SPAN - SPAN;
  const field = new Float32Array(size * size);
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const edge = row === 0 || column === 0 || row === GRID || column === GRID;
      field[row * size + column] = edge ? 1 : solid(at(column), y, at(row));
    }
  }

  const next = new Map<number, number>();
  const points = new Map<number, [number, number]>();

  /** The point where the surface crosses a side of a cell, shared by both cells that have it. */
  function cross(column: number, row: number, side: number): number {
    const upright = side === 1 || side === 3;
    const c = side === 1 ? column + 1 : column;
    const r = side === 2 ? row + 1 : row;
    const key = (r * size + c) * 2 + (upright ? 1 : 0);
    if (!points.has(key)) {
      const from = field[r * size + c];
      const to = upright ? field[(r + 1) * size + c] : field[r * size + c + 1];
      const along = from / (from - to);
      points.set(key, upright ? [at(c), at(r + along)] : [at(c + along), at(r)]);
    }
    return key;
  }

  for (let row = 0; row < GRID; row++) {
    for (let column = 0; column < GRID; column++) {
      const corner = row * size + column;
      const mix =
        (field[corner] < 0 ? 1 : 0) |
        (field[corner + 1] < 0 ? 2 : 0) |
        (field[corner + size + 1] < 0 ? 4 : 0) |
        (field[corner + size] < 0 ? 8 : 0);
      for (const [enter, leave] of CROSSINGS[mix]) {
        next.set(cross(column, row, enter), cross(column, row, leave));
      }
    }
  }

  const outlines: Float32Array[] = [];
  while (next.size > 0) {
    const path: number[] = [];
    let key: number | undefined = next.keys().next().value;
    while (key !== undefined && next.has(key)) {
      const [x, z] = points.get(key)!;
      path.push(x, z);
      const following: number | undefined = next.get(key);
      next.delete(key);
      key = following;
    }
    if (path.length > 6) outlines.push(new Float32Array(path));
  }
  return outlines;
}

export function slice(solid: Solid, levels: number): Slice[] {
  return Array.from({ length: levels }, (_, index) => {
    const y = -0.995 + (index / (levels - 1)) * 1.99;
    return { y, outlines: outlinesAt(solid, y) };
  }).filter((level) => level.outlines.length > 0);
}
