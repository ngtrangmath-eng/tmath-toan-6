// Kiểm tra bản dựng dùng máy chủ (dist-gas): KHÔNG được chứa đáp án, lời giải, LocalApi hay khu vực giáo viên.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(here, '../dist-gas/assets');
const js = readdirSync(dist).filter((f) => f.endsWith('.js')).map((f) => readFileSync(join(dist, f), 'utf8')).join('\n');
// Đáp án để dò: bản sao ở máy (npm run data) hoặc thư mục TMath-Data bên cạnh. Máy dựng không có đáp án nào thì không có gì để lọt.
const keyFile = [resolve(here, '../src/content/data/private/answer-keys.json'), resolve(here, '../../TMath-Data/private/answer-keys.json')].find((f) => existsSync(f));
const keys = keyFile ? JSON.parse(readFileSync(keyFile, 'utf8')).data : {};
const texts = [];
for (const k of Object.values(keys)) {
  const p = k.solution.find((b) => b.t === 'p' && b.text.length > 40);
  if (p) texts.push(p.text);
}
const leaked = texts.filter((t) => js.includes(JSON.stringify(t).slice(1, -1)) || js.includes(t));
const problems = [];
if (leaked.length) problems.push(`${leaked.length}/${texts.length} lời giải nằm trong bản dựng`);
if (js.includes('tmath.v1.db')) problems.push('có LocalApi');
if (js.includes('AdminQuickQuiz')) problems.push('có khu vực giáo viên');
if (problems.length) {
  console.error('✗ Bản dựng dùng máy chủ không an toàn:', problems.join('; '));
  process.exit(1);
}
console.log(`✓ dist-gas không chứa đáp án (đã dò ${texts.length} lời giải), không có LocalApi và khu vực giáo viên.`);
