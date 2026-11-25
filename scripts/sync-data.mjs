// Chép học liệu schema 3 từ ../TMath-Data vào src/content/data cho chế độ chạy trên máy (LocalApi, Học thử ngoại tuyến, kiểm thử).
// Bản dùng máy chủ Apps Script (VITE_TMATH_BACKEND=gas) KHÔNG đóng gói thư mục này: học liệu tải từ máy chủ, đáp án ở lại máy chủ.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const from = resolve(here, '../../TMath-Data');
const to = resolve(here, '../src/content/data');
if (!existsSync(resolve(from, 'content/manifest.json'))) {
  console.error('Không thấy ../TMath-Data – chạy "python -m tmath build" trong tmath-admin trước.');
  process.exit(1);
}
rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });
for (const rel of ['system/config.json', 'content', 'private/answer-keys.json', 'private/question-history.json']) {
  cpSync(resolve(from, rel), resolve(to, rel), { recursive: true });
}
console.log('Đã chép học liệu vào', to);
