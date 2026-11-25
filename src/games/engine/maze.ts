// Sinh mê cung hoàn hảo (mọi ô nối với nhau, đúng một đường đi giữa hai ô) bằng thuật toán "growing tree" có seed.
import { makeRng } from './rng';

export const WALL = { N: 1, E: 2, S: 4, W: 8 } as const;
const DIRS = [
  { bit: WALL.N, dx: 0, dy: -1, opp: WALL.S },
  { bit: WALL.E, dx: 1, dy: 0, opp: WALL.W },
  { bit: WALL.S, dx: 0, dy: 1, opp: WALL.N },
  { bit: WALL.W, dx: -1, dy: 0, opp: WALL.E },
];

export interface Maze {
  size: number;
  walls: number[];
  start: number;
  exit: number;
  path: number[];
  /** Ngã rẽ trên đường đúng: các cửa (ô kề có thể đi) trừ ô vừa đi qua; `next` là ô đúng tiếp theo. */
  junctions: { cell: number; doors: number[]; next: number }[];
}

export function openNeighbors(size: number, walls: number[], c: number): number[] {
  const x = c % size, y = Math.floor(c / size);
  return DIRS.filter((d) => !(walls[c] & d.bit)).map((d) => (y + d.dy) * size + (x + d.dx));
}

function carve(size: number, seed: string): number[] {
  const r = makeRng(seed);
  const walls = Array(size * size).fill(15);
  const seen = new Set([0]);
  const st = [0];
  while (st.length) {
    // "Growing tree": lúc lấy ô mới nhất, lúc lấy ô ngẫu nhiên → nhiều ngã rẽ, nhiều ngõ cụt ngắn.
    const idx = r.chance(0.35) ? st.length - 1 : r.int(0, st.length - 1);
    const c = st[idx];
    const x = c % size, y = Math.floor(c / size);
    const opts = r.shuffle(DIRS).filter((d) => {
      const nx = x + d.dx, ny = y + d.dy;
      return nx >= 0 && ny >= 0 && nx < size && ny < size && !seen.has(ny * size + nx);
    });
    if (!opts.length) { st.splice(idx, 1); continue; }
    const d = opts[0];
    const n = (y + d.dy) * size + (x + d.dx);
    walls[c] &= ~d.bit;
    walls[n] &= ~d.opp;
    seen.add(n);
    st.push(n);
  }
  return walls;
}

function findPath(size: number, walls: number[], from: number, to: number): number[] {
  const prev = new Map<number, number>([[from, -1]]);
  const q = [from];
  while (q.length) {
    const c = q.shift()!;
    if (c === to) break;
    for (const n of openNeighbors(size, walls, c)) if (!prev.has(n)) { prev.set(n, c); q.push(n); }
  }
  const path: number[] = [];
  for (let c = to; c !== -1; c = prev.get(c)!) path.unshift(c);
  return path;
}

/** Tạo mê cung có ít nhất `slots` ngã rẽ trên đường đúng; chọn `slots` ngã rẽ dàn đều làm "cửa câu hỏi". */
export function generateMaze(seed: string, size: number, slots: number): Maze {
  for (let attempt = 0; attempt < 80; attempt++) {
    const walls = carve(size, `${seed}#${attempt}`);
    const start = 0, exit = size * size - 1;
    const path = findPath(size, walls, start, exit);
    const all = path.slice(0, -1).map((cell, i) => {
      const prev = i > 0 ? path[i - 1] : -1;
      return { cell, doors: openNeighbors(size, walls, cell).filter((n) => n !== prev), next: path[i + 1] };
    }).filter((j) => j.doors.length >= 2);
    if (all.length < slots) continue;
    const picked = Array.from({ length: slots }, (_, k) => all[Math.floor(((k + 0.5) * all.length) / slots)]);
    return { size, walls, start, exit, path, junctions: picked };
  }
  throw new Error('Không tạo được mê cung phù hợp');
}
