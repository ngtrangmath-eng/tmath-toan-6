// Nội dung học kì I đầy đủ: Chương III (Số nguyên, Bài 13–17 + ôn tập), Chương V (Tính đối xứng, Bài 21–22 + ôn tập).
// Kiểm tra: mục lục 5 chương, mở từng bài mới (công thức, hình vẽ, không lộ mã LaTeX), luyện tập theo chương,
// trò chơi với số nguyên âm (phím ±), Kiểm tra nhanh của bài mới là bản nháp chờ giáo viên duyệt, điện thoại.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-hk1';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4195;
const BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((r) => setTimeout(r, 2500));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];
const browser = await chromium.launch();
const NEW = [
  ['t6-c3-b13', 'Tập hợp các số nguyên'], ['t6-c3-b14', 'Phép cộng và phép trừ số nguyên'], ['t6-c3-b15', 'Quy tắc dấu ngoặc'],
  ['t6-c3-b16', 'Phép nhân số nguyên'], ['t6-c3-b17', 'Phép chia hết. Ước và bội của một số nguyên'], ['t6-c3-on-tap', 'Ôn tập Chương III'],
  ['t6-c5-b21', 'Hình có trục đối xứng'], ['t6-c5-b22', 'Hình có tâm đối xứng'], ['t6-c5-on-tap', 'Ôn tập Chương V'],
];
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push('Tải lỗi: ' + r.url().slice(-50)));
  const go = (h) => page.goto(BASE + '#' + h);

  // Học sinh đăng ký (để lượt chơi được lưu theo tài khoản)
  await go('/thiet-lap');
  await page.fill('#s-name', 'Cô Trang'); await page.fill('#s-user', 'co.trang'); await page.fill('#s-pass', 'matkhau123'); await page.fill('#s-again', 'matkhau123');
  await page.click('button:has-text("Tạo tài khoản quản trị")');
  await page.waitForSelector('#c-name');
  await page.click('.account-btn'); await page.click('button:has-text("Đăng xuất")'); await page.waitForSelector('.nav-login');
  await go('/dang-ky');
  await page.fill('#r-name', 'Minh Anh'); await page.fill('#r-user', 'minhanh'); await page.fill('#r-pass', 'hocsinh1'); await page.fill('#r-again', 'hocsinh1');
  await page.check('#r-consent');
  await page.click('button:has-text("Tạo tài khoản")');
  await page.waitForURL(/chao-mung/);

  // 1. Mục lục Tự học
  await go('/tu-hoc');
  await page.waitForSelector('main h1');
  await page.waitForTimeout(500);
  const main = await page.textContent('main');
  check('Tự học: đủ 5 chương học kì I (có Chương III Số nguyên, Chương V Tính đối xứng)', ['Tập hợp các số tự nhiên', 'Tính chia hết', 'Số nguyên', 'Một số hình phẳng trong thực tiễn', 'Tính đối xứng của hình phẳng trong tự nhiên'].every((t) => main.includes(t)));
  check('Tự học: có đủ 9 bài mới', NEW.every(([, t]) => main.includes(t)), NEW.filter(([, t]) => !main.includes(t)).map(([, t]) => t).join(', '));
  await page.screenshot({ path: path.join(OUT, 'h01-tu-hoc.png'), fullPage: true });

  // 2. Từng bài mới
  for (const [id, title] of NEW) {
    await go(`/tu-hoc/${id}`);
    await page.waitForSelector('main h1');
    await page.waitForSelector('main mjx-container', { timeout: 15000 }).catch(() => {});
    // mở tất cả các mục của bài (nếu bài chia mục)
    const tabs = await page.$$('.lesson-steps a, .lesson-steps button');
    let tex = 0, raw = false, imgs = 0, broken = 0, text = '';
    for (let i = 0; i < Math.max(1, tabs.length); i++) {
      if (tabs.length) { const t = (await page.$$('.lesson-steps a, .lesson-steps button'))[i]; await t.click().catch(() => {}); await page.waitForTimeout(250); }
      await page.waitForFunction(() => !document.querySelector('main .tex-pending') && [...document.querySelectorAll('main .blk-figure.tikz')].every((f) => f.querySelector('svg')), null, { timeout: 30000 }).catch(() => {});
      text += await page.textContent('main');
      tex += (await page.$$('main mjx-container, main .katex')).length;
      raw = raw || /\\(mtx|begin|end|frac|cdot|item)\b/.test(await page.innerText('main'));
      const im = await page.$$eval('main img, main .blk-figure.tikz', (xs) => xs.map((x) => x.tagName === 'IMG'
        ? { ok: x.complete && x.naturalWidth > 0, src: x.currentSrc.slice(-24) }
        : { ok: !!x.querySelector('svg') && x.querySelector('svg').getBoundingClientRect().width > 0, src: 'tikz' }));
      imgs += im.length; broken += im.filter((x) => !x.ok).length;
    }
    check(`Bài “${title}”: hiển thị, có công thức, không lộ mã LaTeX, hình tải được`, text.includes(title) && tex > 0 && !raw && broken === 0, `${tex} công thức, ${imgs} hình, ${tabs.length} mục`);
    if (id === 't6-c3-b14' || id === 't6-c5-b21') await page.screenshot({ path: path.join(OUT, `h02-${id}.png`), fullPage: false });
  }

  // 3. Luyện tập theo chương
  await go('/luyen-tap');
  await page.waitForTimeout(600);
  const lt = await page.textContent('main');
  check('Luyện tập: có bộ luyện Chương III và Chương V', /Chương III/.test(lt) && /Chương V\b/.test(lt));
  await go('/luyen-tap/lam?bo=luyen-chuong-3');
  await page.waitForSelector('.q-card');
  await page.waitForSelector('.q-card mjx-container', { timeout: 15000 }).catch(() => {});
  check('Luyện tập Chương III mở được câu hỏi số nguyên', (await page.textContent('.q-card')).length > 20 && (await page.$$('.q-card mjx-container, .q-card .katex')).length > 0);

  // 4. Trò chơi: số nguyên âm với phím ±
  await go('/tro-choi/duong-dua?bai=t6-c3-b14');
  await page.waitForSelector('button:has-text("Bắt đầu chơi")');
  await page.click('button:has-text("Bắt đầu chơi")');
  await page.waitForSelector('.gw-bar');
  let answeredNeg = false;
  for (let k = 0; k < 12 && !answeredNeg; k++) {
    const run = await page.evaluate(() => JSON.parse(localStorage.getItem('tmath.v1.db') ?? 'null')?.gameRuns?.filter((r) => r.outcome === 'dang-choi').pop()
      ?? null);
    const guest = run === null;
    const it = guest ? null : run.items.find((i) => !run.answers.some((a) => a.itemId === i.id));
    if (!it) break;
    const ans = String(it.answer);
    const input = page.locator('.gw-number-input').first();
    await input.fill('');
    if (ans.startsWith('-')) {
      for (const ch of ans.slice(1)) await page.click(`.gw-pad button[aria-label="Số ${ch}"]`);
      await page.click('.gw-pad button[aria-label^="Đổi dấu"]');
      check('Phím ± đổi dấu: ô nhập hiện số âm', (await input.inputValue()) === ans, await input.inputValue());
      answeredNeg = true;
    } else await input.fill(ans);
    await page.click('.gw-pad button[aria-label="Trả lời"]');
    await page.waitForSelector('.gw-feedback');
    const ok = !!(await page.$('.gw-feedback.ok'));
    if (answeredNeg) check('Trò chơi chấm đúng đáp số âm (Đường đua – Bài 14)', ok);
    else if (!ok) break;
    const next = page.locator('.gw-feedback .btn');
    if (await next.count()) await next.click();
  }
  if (!answeredNeg) check('Có câu đáp số âm trong lượt chơi', false, 'không gặp câu đáp số âm (khách chưa đăng nhập không đọc được đáp án)');

  // 5. Kiểm tra nhanh bài mới: bản nháp – học sinh chưa làm được cho tới khi giáo viên duyệt
  await go('/tu-hoc/t6-c3-b16?muc=kiem-tra-nhanh');
  await page.waitForSelector('.quick-section');
  check('Kiểm tra nhanh Bài 16: bản nháp chờ giáo viên duyệt (học sinh chưa làm được)', (await page.textContent('.quick-section')).includes('đang chuẩn bị và duyệt'));

  // 6. Trang chủ: số bài học cập nhật
  await go('/');
  await page.waitForSelector('.hp-stats');
  const st = await page.textContent('.hp-stats');
  check('Trang chủ: thống kê bài học, câu hỏi cập nhật theo nội dung mới', /2\d\+\s*Bài học/.test(st) && /8\d\+\s*Câu hỏi/.test(st), st.replace(/\s+/g, ' ').trim());

  // 7. Điện thoại
  const m = await browser.newContext({ viewport: { width: 360, height: 780 }, locale: 'vi-VN' });
  const p = await m.newPage();
  for (const id of ['t6-c3-b17', 't6-c5-b22']) {
    await p.goto(BASE + '#/tu-hoc/' + id);
    await p.waitForSelector('main h1');
    await p.waitForTimeout(400);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(`Điện thoại 360px: bài ${id} không tràn ngang`, ov <= 1, `tràn ${ov}px`);
  }
  await p.screenshot({ path: path.join(OUT, 'h03-dien-thoai.png') });
  await m.close();
  check('Không có lỗi JavaScript, không có tệp tải lỗi', errors.length === 0, errors.slice(0, 3).join(' | '));
} catch (e) {
  check('Kịch bản chạy hết', false, String(e?.message ?? e).split('\n')[0]);
} finally {
  await browser.close();
  server.kill();
}
const ok = results.filter((r) => r.ok).length;
console.log(`\n${ok}/${results.length} kiểm thử đạt.`);
process.exit(ok === results.length ? 0 : 1);
