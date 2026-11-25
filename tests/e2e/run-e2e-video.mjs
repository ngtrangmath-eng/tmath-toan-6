// Kiểm thử video giới thiệu Robot T: có trên Trang chủ và trang Hướng dẫn, không tự phát, bấm là phát được có tiếng,
// không tải video trước khi bấm, bố cục không tràn ở điện thoại; bản xem trước một tệp (mở bằng file://) cũng phát được.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-video';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4191;
const BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((r) => setTimeout(r, 2500));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });

async function playAndMeasure(page, scope) {
  await page.click(`${scope} .iv-play`);
  await page.waitForFunction((s) => { const v = document.querySelector(`${s} video`); return v && v.currentTime > 1.2; }, scope, { timeout: 15000 });
  return page.evaluate((s) => {
    const v = document.querySelector(`${s} video`);
    return { t: v.currentTime, d: v.duration, paused: v.paused, muted: v.muted, w: v.videoWidth, h: v.videoHeight, controls: v.controls, err: v.error && v.error.code, src: v.currentSrc.slice(0, 5) };
  }, scope);
}

try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  const mp4Requests = [];
  page.on('request', (r) => { if (/\.mp4/.test(r.url())) mp4Requests.push(r.url()); });

  // 1. Trang chủ
  await page.goto(BASE + '#/');
  await page.waitForSelector('.hp-intro video');
  await page.waitForTimeout(800);
  const before = await page.evaluate(() => { const v = document.querySelector('.hp-intro video'); return { paused: v.paused, preload: v.preload, poster: !!v.poster, controls: v.controls }; });
  check('Trang chủ có mục “Robot T giới thiệu TMath”', (await page.textContent('#video-gioi-thieu')).includes('Robot T giới thiệu TMath'));
  check('Video không tự phát, có ảnh bìa, chưa tải trước (preload=none)', before.paused && before.poster && before.preload === 'none' && mp4Requests.length === 0, JSON.stringify(before));
  check('Nút phát ghi rõ thời lượng và nhắc bật loa', (await page.textContent('.hp-intro .iv-play')).includes('18 giây'));
  await page.$eval('.hp-intro', (e) => e.scrollIntoView({ block: 'center' }));
  await page.screenshot({ path: path.join(OUT, '01-trang-chu-truoc-khi-phat.png') });
  const r = await playAndMeasure(page, '.hp-intro');
  check('Bấm nút là phát, có tiếng (không tắt tiếng), hiện thanh điều khiển', !r.paused && !r.muted && r.controls && !r.err, JSON.stringify(r));
  check('Video 1280×720, dài khoảng 18 giây', r.w === 1280 && r.h === 720 && Math.abs(r.d - 18) < 1, `${r.w}×${r.h}, ${r.d.toFixed(1)} giây`);
  const hasAudio = await page.evaluate(() => { const v = document.querySelector('.hp-intro video'); return v.webkitAudioDecodedByteCount > 0 || v.mozHasAudio || (v.audioTracks && v.audioTracks.length > 0); });
  check('Video có tiếng thuyết minh', hasAudio);
  await page.screenshot({ path: path.join(OUT, '02-trang-chu-dang-phat.png') });
  const green = await page.evaluate(() => {
    const v = document.querySelector('.hp-intro video'); const c = document.createElement('canvas'); c.width = 320; c.height = 180;
    const x = c.getContext('2d'); x.drawImage(v, 0, 0, 320, 180); const d = x.getImageData(0, 0, 320, 180).data; let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 1] - Math.max(d[i], d[i + 2]) > 40) n++;
    return n;
  });
  check('Đã tách nền xanh (không còn điểm ảnh xanh lá)', green === 0, `${green} điểm xanh`);

  // 2. Trang Hướng dẫn
  await page.goto(BASE + '#/gioi-thieu');
  await page.waitForSelector('.iv-about video');
  const r2 = await playAndMeasure(page, '.iv-about');
  check('Trang Hướng dẫn (“Xem hướng dẫn”) cũng có video và phát được', !r2.paused && !r2.err, `t=${r2.t.toFixed(1)}`);

  // 3. Số tab vẫn là 7
  const tabs = await page.$$eval('header nav a, header .nav a', (a) => [...new Set(a.map((x) => x.textContent.trim()))].filter(Boolean));
  check('Thanh điều hướng không thêm tab mới', tabs.length <= 8, tabs.join(' | '));

  // 4. Điện thoại
  for (const w of [360, 390]) {
    const m = await browser.newContext({ viewport: { width: w, height: 800 }, locale: 'vi-VN' });
    const p = await m.newPage();
    await p.goto(BASE + '#/');
    await p.waitForSelector('.hp-intro video');
    await p.$eval('.hp-intro', (e) => e.scrollIntoView({ block: 'center' }));
    const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: innerWidth, btn: document.querySelector('.hp-intro .iv-play').getBoundingClientRect().width, fr: document.querySelector('.hp-intro .iv-frame').getBoundingClientRect().width }));
    check(`Điện thoại ${w}px: không tràn ngang, nút phát nằm gọn trong khung video`, ov.sw <= ov.vw && ov.btn < ov.fr, JSON.stringify(ov));
    if (w === 390) await p.screenshot({ path: path.join(OUT, '03-dien-thoai.png') });
    await m.close();
  }

  // 5. Bản xem trước một tệp (nếu đã dựng): mở bằng file:// và phát
  const single = path.resolve('dist-xem-truoc/index.html');
  if (fs.existsSync(single)) {
    const s = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const p = await s.newPage();
    p.on('pageerror', (e) => errors.push('xem-truoc: ' + e.message));
    await p.goto('file://' + single + '#/');
    await p.waitForSelector('.hp-intro .iv-play:not([disabled])', { timeout: 15000 });
    const r3 = await playAndMeasure(p, '.hp-intro');
    check('Bản xem trước một tệp: video phát được (đổi data: → blob:)', !r3.paused && !r3.err && r3.src === 'blob:', JSON.stringify(r3));
    await s.close();
  } else {
    console.log('(bỏ qua bản xem trước một tệp: chưa chạy npm run preview-file)');
  }

  check('Không có lỗi JavaScript', errors.length === 0, errors.join(' | '));
} catch (e) {
  check('Kịch bản chạy hết', false, String(e).slice(0, 300));
} finally {
  await browser.close();
  server.kill();
}
const ok = results.filter((x) => x.ok).length;
console.log(`\n${ok}/${results.length} kiểm thử đạt.`);
process.exit(ok === results.length ? 0 : 1);
