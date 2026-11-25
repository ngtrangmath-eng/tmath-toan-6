// Kiểm thử giao diện Robot T 3D: ảnh linh vật tải đúng (AVIF/WebP, đủ độ nét), Robot T đồng hành ở các phân hệ,
// ẩn khi đang làm bài kiểm tra, Gia sư có đủ nút, nút trang chủ hoạt động, bố cục không tràn ở điện thoại/máy tính bảng.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-robot';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4184;
const BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((r) => setTimeout(r, 2500));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN', deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push('Tải lỗi: ' + r.url().slice(-60)));
  const go = (h) => page.goto(BASE + '#' + h);

  // 1. Trang chủ
  await go('/');
  await page.waitForSelector('.hero-robot img');
  await page.waitForFunction(() => { const i = document.querySelector('.hero-robot img'); return i && i.complete && i.naturalWidth > 0; });
  const img = await page.evaluate(() => { const i = document.querySelector('.hero-robot img'); return { w: i.naturalWidth, src: i.currentSrc, shown: i.getBoundingClientRect().width }; });
  check('Robot T tải được (AVIF/WebP)', /\.(avif|webp)/.test(img.src) || img.src.startsWith('data:image/'), img.src.slice(-40));
  check('Ảnh phòng học (cắt từ ảnh mẫu) không bị phóng to quá kích thước gốc', img.w >= img.shown, `${img.w}px gốc, hiển thị ${Math.round(img.shown)}px`);
  const h1 = (await page.textContent('.hero3 h1')).trim();
  const h1Style = await page.$eval('.hero3 h1', (e) => getComputedStyle(e).textTransform);
  check('Tiêu đề là chữ thật: HỌC TOÁN (theo ảnh mẫu)', h1 === 'Học Toán' && h1Style === 'uppercase');
  check('Dòng mô tả đúng nội dung (theo ảnh mẫu)', (await page.textContent('.hero3-lead')).includes('Cùng TMath khám phá kiến thức, rèn luyện kỹ năng, kiểm tra đánh giá và chinh phục môn Toán mỗi ngày!') && (await page.textContent('.hp-brush')).includes('Hiệu quả – Chủ động – Vững kiến thức'));
  const dock = await page.$$eval('.feature-dock .feature-card', (a) => a.map((x) => [x.querySelector('.fc-title').textContent, x.querySelector('.fc-tagline').textContent, x.getAttribute('href')]));
  check('6 thẻ chức năng có liên kết thật', dock.length === 6 && dock.every((d) => d[2] && d[2].startsWith('#/')), dock.map((d) => d[0] + ' – ' + d[1]).join(' | '));
  check('Không còn robot cũ (SVG tự vẽ)', !(await page.$('svg[aria-label*="Nhân vật TMath"]')));
  await page.click('.hero3 a:has-text("Bắt đầu học ngay")');
  await page.waitForURL(/hoc-thu/);
  check('Nút “Bắt đầu học ngay” (khách) mở học thử không cần đăng nhập', !!(await page.$('.journey')));
  await go('/');
  await page.click('a:has-text("Tham gia bằng mã lớp")');
  await page.waitForURL(/dang-ky/);
  check('Nút “Tham gia bằng mã lớp” mở đăng ký với ô mã lớp', !!(await page.waitForSelector('#r-code')));
  await go('/');
  await page.click('.feature-dock .feature-card:has-text("Tự học")');
  await page.waitForURL(/tu-hoc/);
  check('Thẻ chức năng là liên kết thật', true);

  // 2. Robot T đồng hành ở các phân hệ
  for (const [h, name] of [['/tu-hoc', 'Tự học'], ['/luyen-tap', 'Luyện tập'], ['/kiem-tra', 'Kiểm tra'], ['/tro-choi', 'Trò chơi'], ['/tu-hoc/t6-c1-b1?muc=muc-tieu', 'Bài học']]) {
    await go(h);
    await page.waitForSelector('.robot-assistant img');
    const text = await page.textContent('.robot-assistant');
    check(`Robot T đồng hành ở ${name}`, text.trim().length > 10);
  }
  await page.click('.tutor-fab');
  await page.waitForSelector('.tutor-panel');
  check('Gia sư: Robot T là nhân vật đại diện', !!(await page.$('.tutor-head .robot-head img')) && (await page.textContent('.tutor-head')).includes('Gia sư Robot T'));
  await page.click('.tutor-actions button:has-text("Giải thích")');
  const tutorBtns = await page.$$eval('.tutor-actions button', (b) => b.map((x) => x.textContent.trim()));
  check('Gia sư có nút Giải thích, Thử lại, Em đã hiểu', ['Giải thích', 'Thử lại', 'Em đã hiểu'].every((t) => tutorBtns.includes(t)), tutorBtns.join(' | '));
  await page.click('.tutor-actions button:has-text("Em đã hiểu")');
  check('Nút Em đã hiểu có phản hồi', (await page.textContent('.tutor-body')).includes('Em đã hiểu'));
  await page.click('.tutor-panel button:has-text("Đóng")');
  await page.screenshot({ path: path.join(OUT, 'r02-bai-hoc.png') });

  // 3. Kiểm tra: Robot T hướng dẫn trước, ẩn khi làm bài
  await go('/thiet-lap');
  await page.fill('#s-name', 'Cô Trang'); await page.fill('#s-user', 'co.trang'); await page.fill('#s-pass', 'matkhau123'); await page.fill('#s-again', 'matkhau123');
  await page.click('button:has-text("Tạo tài khoản quản trị")');
  await page.waitForSelector('#c-name');
  await page.click('.account-btn'); await page.click('button:has-text("Đăng xuất")');
  await go('/dang-ky');
  await page.fill('#r-name', 'Minh Anh'); await page.fill('#r-user', 'minhanh'); await page.fill('#r-pass', 'hocsinh1'); await page.fill('#r-again', 'hocsinh1');
  await page.check('#r-consent');
  await page.click('button:has-text("Tạo tài khoản")');
  await page.waitForURL(/chao-mung/);
  check('Thẻ chào mừng dùng Robot T', !!(await page.$('.wc-art img')));
  await go('/kiem-tra/gk1-a');
  await page.waitForSelector('.robot-assistant');
  check('Kiểm tra: Robot T hướng dẫn trước khi làm bài', (await page.textContent('.robot-assistant')).includes('Trước khi bắt đầu'));
  await page.click('button:has-text("Bắt đầu làm bài")');
  await page.waitForSelector('.test-working');
  const robotsDuringTest = await page.$$eval('.robot-assistant, .hero-robot', (e) => e.filter((x) => x.getBoundingClientRect().width > 0).length);
  check('Đang làm bài: không có Robot T chuyển động gây mất tập trung', robotsDuringTest === 0);
  await go('/ho-so');
  await page.waitForSelector('.profile-robot');
  check('Hồ sơ: Robot T báo tiến bộ, thẻ có mã TM.HS', (await page.textContent('.id-card')).includes('TM.HS.001') && (await page.textContent('.profile-robot')).length > 10);
  await go('/');
  await page.waitForSelector('.student-panel .robot-assistant');
  check('Trang chủ (đã đăng nhập): Robot T chào và gợi ý nhiệm vụ', true);
  await page.screenshot({ path: path.join(OUT, 'r01-trang-chu-hoc-sinh.png'), fullPage: true });

  // 4. Giảm chuyển động
  const rm = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const rp = await rm.newPage();
  await rp.goto(BASE + '#/');
  await rp.waitForSelector('.hero-robot');
  check('Tôn trọng chế độ giảm chuyển động', (await rp.$eval('.hero-robot', (e) => getComputedStyle(e).animationName)) === 'none');
  await rm.close();

  // 5. Bố cục điện thoại, máy tính bảng
  for (const [w, h, tag] of [[360, 780, 'dien-thoai'], [768, 1024, 'may-tinh-bang']]) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: w < 500, hasTouch: true });
    const p = await c.newPage();
    p.on('pageerror', (e) => errors.push(e.message));
    let worst = 0;
    for (const r of ['/', '/tu-hoc', '/luyen-tap', '/kiem-tra', '/tro-choi', '/hoc-thu']) {
      await p.goto(BASE + '#' + r);
      await p.waitForTimeout(500);
      worst = Math.max(worst, await p.evaluate(() => document.documentElement.scrollWidth));
    }
    check(`${tag} ${w}px: không tràn ngang trên 6 trang`, worst <= w, String(worst));
    await p.goto(BASE + '#/');
    await p.waitForSelector('.hero-robot img');
    await p.waitForTimeout(600);
    await p.screenshot({ path: path.join(OUT, `r03-${tag}.png`), fullPage: true });
    await c.close();
  }

  check('Không có lỗi JavaScript hay ảnh lỗi', errors.length === 0, errors.join(' | '));
} catch (e) {
  check('Kịch bản chạy hết', false, e.message);
} finally {
  await browser.close();
  server.kill();
  const ok = results.filter((r) => r.ok).length;
  fs.writeFileSync(path.join(OUT, 'ket-qua.json'), JSON.stringify(results, null, 2));
  console.log(`${ok}/${results.length} kiểm thử đạt.`);
  process.exit(ok === results.length ? 0 : 1);
}
