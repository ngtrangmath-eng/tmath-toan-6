// Website mở thẳng từ địa chỉ Web App của Google (script.google.com/macros/s/…/exec), chạy trên máy Apps Script giả lập:
//   ../tmath-gas/tools/gas-sim.mjs chạy ĐÚNG tệp dist/Code.gs sẽ dán lên Google; tmath-admin (Python) cài quản trị viên,
//   đẩy học liệu và gói website (push-site) như cô sẽ làm thật.
// Cần trước: npm run site (gói website) và python3 ../tmath-gas/tools/bundle.py (Code.gs).
import { createRequire } from 'node:module';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-google';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 8797;
const BASE = `http://localhost:${PORT}/`;
const drive = fs.mkdtempSync(path.join(os.tmpdir(), 'tmath-drive-'));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };

// 1. Máy chủ giả lập + cài đặt như hướng dẫn triển khai
const sim = spawn(process.execPath, ['../tmath-gas/tools/gas-sim.mjs', '--port', String(PORT), '--drive', drive], { stdio: ['ignore', 'pipe', 'inherit'] });
let simOut = '';
await new Promise((resolve, reject) => {
  sim.stdout.on('data', (d) => { simOut += d; if (/Hàm gọi được/.test(simOut)) resolve(); });
  setTimeout(() => reject(new Error('Máy giả lập không khởi động: ' + simOut)), 15000);
});
const setupKey = simOut.match(/Mã cài đặt: (\w+)/)[1];
const publicFns = simOut.match(/Hàm gọi được từ trang web: (.*)/)[1].split(', ');
check('Trang web chỉ gọi được 8 hàm ngoài cùng (không lộ hàm nội bộ như tmDeps)', publicFns.length === 8 && !publicFns.includes('tmDeps') && !publicFns.includes('tmHandle'), publicFns.join(', '));

const seed = spawnSync('python3', ['-c', `
import sys, shutil, tempfile, json
from pathlib import Path
sys.path.insert(0, '../tmath-admin')
from tmath.remote import Remote, push, publish_site, RemoteError
r = Remote('${BASE}')
r.setup_admin('${setupKey}', 'co.trang', 'Cô Trang', 'matkhau123')
tmp = Path(tempfile.mkdtemp()) / 'TMath-Data'
shutil.copytree('../TMath-Data', tmp, ignore=shutil.ignore_patterns('.sync.json'))
push(r, tmp)
r.call('createClass', {'name': '6A1'})
t = r.create_teacher('gv.lan', 'Cô Lan', 'matkhau456')
publish_site(r, Path('dist-site/tmath-site.json'))
# giáo viên (không phải quản trị) không được thay website
g = Remote('${BASE}'); g.login('gv.lan', 'matkhau456')
try:
    publish_site(g, Path('dist-site/tmath-site.json')); print('TEACHER_OK')
except RemoteError as e:
    print('TEACHER_DENIED', e.code)
print('SEEDED')
`], { encoding: 'utf8' });
check('Cài đặt: quản trị viên, đẩy học liệu, tải website (push-site)', /SEEDED/.test(seed.stdout), (seed.stderr || '').split('\n').filter(Boolean).slice(-2).join(' | '));
check('Giáo viên thường KHÔNG được thay website (chỉ quản trị viên)', /TEACHER_DENIED forbidden/.test(seed.stdout));

const errors = [];
const browser = await chromium.launch();
try {
  const ping = await (await fetch(BASE + '?ping=1')).json();
  check('Địa chỉ Web App + ?ping=1 vẫn trả JSON kiểm tra máy chủ', ping.ok === true && ping.data.ready === true);

  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  const calls = [];
  page.on('request', (r) => { if (r.url().includes('/__run/')) calls.push(r.postData() ?? ''); });
  const responses = [];
  page.on('response', async (r) => { if (r.url().includes('/__run/')) responses.push(await r.text().catch(() => '')); });

  // 2. Mở địa chỉ Web App → website
  const t0 = Date.now();
  await page.goto(BASE);
  await page.waitForSelector('.hp-stats', { timeout: 60000 });
  check('Mở địa chỉ Web App là vào trang chủ TMath', (await page.textContent('main')).includes('Học Toán'), `${Date.now() - t0} ms`);
  const parts = calls.filter((c) => c.includes('getSitePart')).length;
  check('Trang nạp lấy đủ các khúc website qua google.script.run', parts >= 5, `${parts} khúc`);
  check('Không còn khung "đang mở website…"', !(await page.$('#tm-boot')));
  await page.screenshot({ path: path.join(OUT, 'g01-trang-chu.png') });
  const navText = await page.textContent('header');
  check('Đủ 7 thẻ', ['Trang chủ', 'Tự học', 'Luyện tập', 'Kiểm tra', 'Trò chơi', 'Hồ sơ'].every((t) => navText.includes(t)));

  // 3. Lần mở sau: dùng bản đã nhớ (IndexedDB), không tải lại khúc
  calls.length = 0;
  await page.reload();
  await page.waitForSelector('.hp-stats', { timeout: 60000 });
  check('Mở lại: dùng bản website đã nhớ, không tải lại 6 MB', calls.filter((c) => c.includes('getSitePart')).length === 0);

  // 4. Học sinh đăng ký (máy chủ), học bài Chương III, công thức MathJax
  await page.goto(BASE + '#/dang-ky');
  await page.waitForSelector('#r-name', { timeout: 30000 });
  await page.fill('#r-name', 'Minh Anh'); await page.fill('#r-user', 'minhanh'); await page.fill('#r-pass', 'hocsinh1'); await page.fill('#r-again', 'hocsinh1');
  if (await page.$('#r-consent')) await page.check('#r-consent');
  await page.click('button:has-text("Tạo tài khoản")');
  await page.waitForURL(/chao-mung|tu-hoc|\/$/, { timeout: 60000 });
  await page.waitForTimeout(1500);
  const users = JSON.parse(fs.readFileSync(path.join(drive, 'TMath-Data/accounts/users.json'), 'utf8')).data;
  check('Tài khoản học sinh lưu trên "Drive" (máy chủ), không ở trình duyệt', users.some((u) => u.username === 'minhanh' && u.role === 'student'));
  const passLeak = JSON.stringify(users).includes('hocsinh1');
  check('Mật khẩu không gửi đi / không lưu dạng chữ', !passLeak && !calls.some((c) => c.includes('hocsinh1')));

  await page.goto(BASE + '#/tu-hoc/t6-c3-b14');
  await page.waitForSelector('main h1', { timeout: 30000 });
  let mjx = 0;
  for (const label of ['Kiến thức trọng tâm', 'Ví dụ minh họa']) {
    await page.click(`.lesson-steps button:has-text("${label}")`).catch(() => {});
    await page.waitForSelector('main mjx-container', { timeout: 20000 }).catch(() => {});
    mjx += (await page.$$('main mjx-container')).length;
  }
  check('Bài 14 (Chương III) hiển thị, công thức MathJax dựng được', (await page.textContent('main h1')).includes('Phép cộng và phép trừ số nguyên') && mjx > 0, `${mjx} công thức`);
  await page.screenshot({ path: path.join(OUT, 'g02-bai-14.png') });
  const hash = await page.evaluate(() => window.__gasHash);
  check('Đường dẫn trang (#/tu-hoc/…) được giữ trên thanh địa chỉ của Google', typeof hash === 'string' && hash.includes('/tu-hoc/'), String(hash));

  // 5. Thám tử mật mã chạy trên máy chủ: từ khóa không gửi xuống trình duyệt
  responses.length = 0;
  await page.goto(BASE + '#/tro-choi/tham-tu?bai=t6-c3-b13');
  await page.waitForSelector('button:has-text("Bắt đầu chơi")', { timeout: 30000 });
  await page.click('button:has-text("Bắt đầu chơi")');
  await page.waitForSelector('.gw-case2, .gw-bar', { timeout: 30000 });
  await page.waitForTimeout(1000);
  const leaked = responses.some((t) => t.includes('SỐ NGUYÊN') || t.includes('S\\u1ed0 NGUY\\u00caN'));
  check('Thám tử mật mã (máy chủ): từ khóa không có trong dữ liệu gửi xuống', responses.length > 0 && !leaked, `${responses.length} phản hồi`);
  await page.screenshot({ path: path.join(OUT, 'g03-tham-tu.png') });

  // 6. Điện thoại
  const m = await browser.newContext({ viewport: { width: 360, height: 780 }, locale: 'vi-VN' });
  const mp = await m.newPage();
  await mp.goto(BASE);
  await mp.waitForSelector('.hp-stats', { timeout: 60000 });
  const ov = await mp.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check('Điện thoại 360px: trang chủ không tràn ngang', ov <= 1, `tràn ${ov}px`);
  await mp.screenshot({ path: path.join(OUT, 'g04-dien-thoai.png') });
  await m.close();
  check('Không có lỗi JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
} catch (e) {
  check('Kịch bản chạy hết', false, String(e?.message ?? e).split('\n')[0]);
} finally {
  await browser.close();
  sim.kill();
  fs.rmSync(drive, { recursive: true, force: true });
}
const ok = results.filter((r) => r.ok).length;
console.log(`\n${ok}/${results.length} kiểm thử đạt.`);
process.exit(ok === results.length ? 0 : 1);
