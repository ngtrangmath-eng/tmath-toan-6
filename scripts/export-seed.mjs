// Xuất dữ liệu trò chơi ban đầu của website (cặp ghép đôi, từ khóa mật mã) cho bộ dựng dữ liệu
// ../tmath-admin (python -m tmath build gieo vào TMath-Data một lần; sau đó giáo viên quản lý ở đó).
import { build } from 'esbuild';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const seed = resolve(here, '../../tmath-admin/seed');
const tmp = mkdtempSync(join(tmpdir(), 'tmath-seed-'));
try {
  const out = join(tmp, 'data.mjs');
  await build({ entryPoints: [resolve(here, '../src/games/engine/data.ts')], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'warning' });
  const { DEFAULT_PAIRS, DEFAULT_WORDS } = await import(pathToFileURL(out).href);
  writeFileSync(join(seed, 'game-world.json'), JSON.stringify({ pairs: DEFAULT_PAIRS, cipherWords: DEFAULT_WORDS }, null, 1) + '\n');
  console.log(`Đã xuất ${DEFAULT_PAIRS.length} cặp ghép đôi, ${DEFAULT_WORDS.length} từ khóa mật mã → ${seed}`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
