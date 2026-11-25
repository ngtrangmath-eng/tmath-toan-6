// Dịch src/server/shared.ts (chấm bài, Kiểm tra nhanh, Game Engine) thành ../tmath-gas/core/shared.js cho Apps Script.
// Apps Script không có module: xuất ra một biến toàn cục TMShared, cú pháp ES2019 (V8 của Google).
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '../../tmath-gas/core/shared.js');

await build({
  entryPoints: [resolve(here, '../src/server/shared.ts')],
  bundle: true,
  format: 'iife',
  globalName: 'TMShared',
  target: 'es2019',
  platform: 'neutral',
  charset: 'utf8',
  legalComments: 'none',
  banner: { js: '// TỆP SINH TỰ ĐỘNG từ tmath-web/src/server/shared.ts (npm run gas-shared) – không sửa tay.' },
  outfile: out,
  logLevel: 'warning',
});
console.log('Đã tạo', out);
