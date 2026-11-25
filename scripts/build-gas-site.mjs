// Dựng website học sinh thành MỘT tệp HTML để chính địa chỉ Web App (script.google.com/macros/s/…/exec) mở website.
//   npm run site   → dist-site/tmath-site.json (gói website), kiểm tra không lộ đáp án, chép sang ../tmath-gas/dist/TMath-site.json
// Tải lên máy chủ: cd ../tmath-admin && python -m tmath push-site   (tài khoản quản trị viên)
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
execSync('npx tsc -p tsconfig.json && npx vite build --mode gas-site', { cwd: root, stdio: 'inherit' });
const file = resolve(root, 'dist-site/index.html');
const html = readFileSync(file, 'utf8');
// Trang chạy trên https (khung của Google) nên giữ <script type="module"> – không cần chuyển như bản mở bằng file://.
if (/\bimport\(\s*["'`]\.{0,2}\//.test(html)) { console.error('✗ Còn import() tới tệp riêng – tệp website phải tự chứa.'); process.exit(1); }

const problems = [];
const keyFile = [resolve(root, 'src/content/data/private/answer-keys.json'), resolve(root, '../TMath-Data/private/answer-keys.json')].find((f) => existsSync(f));
const keys = keyFile ? JSON.parse(readFileSync(keyFile, 'utf8')).data : {};
let checked = 0;
for (const k of Object.values(keys)) {
  const p = (k.solution ?? []).find((b) => b.t === 'p' && b.text.length > 40);
  if (!p) continue;
  checked++;
  if (html.includes(p.text) || html.includes(JSON.stringify(p.text).slice(1, -1))) problems.push('lời giải: ' + p.text.slice(0, 40));
}
if (html.includes('tmath.v1.db')) problems.push('có LocalApi (dữ liệu lưu ở trình duyệt)');
if (html.includes('AdminQuickQuiz')) problems.push('có khu vực giáo viên');
if (!html.includes('tmApi')) problems.push('thiếu lời gọi google.script.run');
if (problems.length) {
  console.error('✗ Tệp website không an toàn:', problems.slice(0, 5).join('; '));
  process.exit(1);
}
// Gói website cho máy chủ: phần đầu/thân trang nhỏ + CSS + mã JS (máy chủ chia khúc, trang nạp ghép lại – xem tmath-gas/core/site.js).
const cut = (src, open, close) => {
  const a = src.indexOf(open);
  if (a < 0) throw new Error('Không thấy ' + open);
  const b = src.indexOf(close, a + open.length);
  return { inner: src.slice(a + open.length, b), rest: src.slice(0, a) + src.slice(b + close.length) };
};
const headAll = html.slice(html.indexOf('<head>') + 6, html.indexOf('</head>'));
const bodyAll = html.slice(html.indexOf('<body>') + 6, html.lastIndexOf('</body>'));
const js1 = cut(headAll, '<script type="module" crossorigin>', '</script>');
const css1 = cut(js1.rest, '<style rel="stylesheet" crossorigin>', '</style>');
const pkg = { format: 1, builtAt: new Date().toISOString(), head: css1.rest.trim(), body: bodyAll.trim(), css: css1.inner, js: js1.inner };
pkg.version = createHash('sha1').update(pkg.head + pkg.body + pkg.css + pkg.js).digest('hex').slice(0, 16);
if (pkg.head.length > 150000 || pkg.body.length > 150000) { console.error('✗ Phần đầu/thân trang quá lớn – kiểm tra lại bản dựng.'); process.exit(1); }
const pkgFile = resolve(root, 'dist-site/tmath-site.json');
writeFileSync(pkgFile, JSON.stringify(pkg));
const outDir = resolve(root, '../tmath-gas/dist');
if (existsSync(resolve(root, '../tmath-gas'))) {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(pkgFile, resolve(outDir, 'TMath-site.json'));
}
console.log(`✓ Gói website ${pkg.version} (${(statSync(pkgFile).size / 1e6).toFixed(1)} MB): không chứa đáp án (đã dò ${checked} lời giải), không có LocalApi, khu vực giáo viên.`);
console.log('  Đã chép sang ../tmath-gas/dist/TMath-site.json. Tải lên máy chủ: cd ../tmath-admin && .venv/bin/python -m tmath push-site');
