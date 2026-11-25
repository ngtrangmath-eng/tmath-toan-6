// Chạy kiểm thử trên máy không vào được cdn.jsdelivr.net (MathJax, TikZJax): phục vụ các tệp đó từ một thư mục npm ở máy.
//   TMATH_CDN_MIRROR=/đường/dẫn/có/node_modules node --import ./tests/e2e/cdn-mirror.mjs tests/e2e/run-e2e.mjs
// Không đặt biến môi trường thì không làm gì (máy có mạng tải thẳng từ CDN như học sinh).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const dir = process.env.TMATH_CDN_MIRROR;
if (dir) {
  const pw = createRequire(path.join(process.cwd(), 'package.json'))('playwright');
  const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.gz': 'application/gzip', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json', '.wasm': 'application/wasm' };
  const route = (ctx) => ctx.route('https://cdn.jsdelivr.net/npm/**', (r) => {
    const u = new URL(r.request().url());
    // /npm/@scope/pkg@ver/đường/dẫn  hoặc  /npm/pkg@ver/đường/dẫn  → node_modules/@scope/pkg/đường/dẫn
    const m = u.pathname.match(/^\/npm\/((?:@[^/]+\/)?[^/@]+)(?:@[^/]+)?\/(.*)$/);
    const file = m && path.join(dir, 'node_modules', m[1], decodeURIComponent(m[2]));
    if (!file || !fs.existsSync(file)) return r.fulfill({ status: 404, body: 'không có trong bản sao' });
    return r.fulfill({ status: 200, body: fs.readFileSync(file), headers: { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'access-control-allow-origin': '*' } });
  });
  const launch = pw.chromium.launch.bind(pw.chromium);
  pw.chromium.launch = async (...a) => {
    const b = await launch(...a);
    const nc = b.newContext.bind(b);
    b.newContext = async (...x) => { const c = await nc(...x); await route(c); return c; };
    b.newPage = async (...x) => { const c = await b.newContext(...x); const p = await c.newPage(); p.on('close', () => c.close().catch(() => {})); return p; };
    return b;
  };
}
