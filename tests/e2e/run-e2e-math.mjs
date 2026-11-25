// Kiểm thử ô trả lời tự luận có bảng kí hiệu Toán kiểu MathType trong mục Kiểm tra:
// gõ chữ, chèn kí hiệu đơn, chèn mẫu công thức qua khung công thức (phân số, lũy thừa, căn), báo ô trống,
// sửa công thức đã chèn, lưu nháp – tải lại, nộp bài, xem lại bài làm hiển thị công thức; điện thoại 360px.
// Chạy thêm trên bản xem trước một tệp: SINGLE=1 node tests/e2e/run-e2e-math.mjs
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const SINGLE = !!process.env.SINGLE;
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-math';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4192;
const BASE = SINGLE ? 'file://' + path.resolve('dist-xem-truoc/index.html') : `http://localhost:${PORT}/`;
const server = SINGLE ? null : spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
if (!SINGLE) await new Promise((r) => setTimeout(r, 2500));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];
const browser = await chromium.launch();
const TA = '#q-kttx-1-a-c1-a';
const CARD = '#cau-0 .q-part:nth-of-type(1)';
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) errors.push('console: ' + m.text().slice(0, 160)); });
  const go = (h) => page.goto(BASE + '#' + h);
  const shot = (n, full = false) => page.screenshot({ path: path.join(OUT, (SINGLE ? 'file-' : '') + n + '.png'), fullPage: full });
  const logout = async () => { await page.click('.account-btn'); await page.click('button:has-text("Đăng xuất")'); await page.waitForSelector('.nav-login'); };
  const taValue = () => page.locator(TA).inputValue();
  // MathLive có thể viết gọn (\\frac34); so sánh sau khi đưa về dạng đầy đủ như lúc chèn vào bài làm.
const full = (t) => t.replace(/\s/g, '').replace(/\\frac(\w)(\w)/g, '\\frac{$1}{$2}').replace(/\\sqrt(\w)/g, '\\sqrt{$1}');
  const mfValue = async () => full(await page.$eval(`${CARD} math-field`, (m) => m.getValue('latex-expanded')));
  const key = (name) => page.click(`${CARD} button[aria-label="Chèn ${name}"]`);
  const tab = (label) => page.click(`${CARD} .ma-tab:has-text("${label}")`);

  // Chuẩn bị: quản trị + lớp, học sinh đăng ký bằng mã lớp
  await go('/thiet-lap');
  await page.fill('#s-name', 'Cô Trang'); await page.fill('#s-user', 'co.trang'); await page.fill('#s-pass', 'matkhau123'); await page.fill('#s-again', 'matkhau123');
  await page.click('button:has-text("Tạo tài khoản quản trị")');
  await page.waitForSelector('#c-name');
  await page.fill('#c-name', '6A1'); await page.click('button:has-text("Tạo lớp")');
  await page.waitForSelector('.join-code .code-word');
  const code = (await page.textContent('.join-code .code-word')).trim();
  await logout();
  await go('/dang-ky?co-ma-lop=1');
  await page.fill('#r-code', code); await page.fill('#r-name', 'Minh Anh'); await page.fill('#r-user', 'minhanh'); await page.fill('#r-pass', 'hocsinh1'); await page.fill('#r-again', 'hocsinh1');
  await page.check('#r-consent');
  await page.click('button:has-text("Tạo tài khoản")');
  await page.waitForURL(/chao-mung/);

  // 1. Mở đề có câu tự luận
  await go('/kiem-tra/kttx-1-a');
  await page.waitForSelector('button:has-text("Bắt đầu làm bài")');
  check('Hướng dẫn trước khi làm nói rõ: trình bày bài làm ngay trong ô trả lời, có bảng kí hiệu', (await page.textContent('main')).includes('Bảng kí hiệu Toán'));
  await page.click('button:has-text("Bắt đầu làm bài")');
  await page.waitForSelector(`${CARD} .ma-toolbar`);
  const tabs = await page.$$eval(`${CARD} .ma-tab`, (b) => b.map((x) => x.textContent));
  check('Bảng kí hiệu có 7 nhóm như MathType', tabs.length === 7, tabs.join(' | '));
  const keys = await page.$$eval(`${CARD} .ma-grid .ma-key .katex`, (k) => k.length);
  check('Nút kí hiệu vẽ bằng công thức thật (KaTeX)', keys >= 16, `${keys} nút`);
  const layout = await page.evaluate(() => {
    const card = document.querySelector('#cau-0');
    const parts = [...card.querySelectorAll('.q-part')];
    const ok = parts.every((p, i) => {
      const stem = p.querySelector('.q-part-stem').getBoundingClientRect();
      const tb = p.querySelector('.ma-toolbar').getBoundingClientRect();
      const ta = p.querySelector('textarea').getBoundingClientRect();
      const next = parts[i + 1]?.querySelector('.q-part-stem').getBoundingClientRect();
      return stem.bottom <= tb.top && tb.bottom <= ta.top && (!next || ta.bottom < next.top);
    });
    return { n: parts.length, letters: parts.map((p) => p.querySelector('label').textContent), ok, single: document.querySelectorAll('#cau-2 textarea').length };
  });
  check('Mỗi ý a), b) có khung làm bài ngay bên dưới (ý → bảng kí hiệu → ô bài làm → ý tiếp theo)', layout.n === 2 && layout.ok, JSON.stringify(layout));
  check('Câu không chia ý vẫn có một khung làm bài ngay dưới câu', layout.single === 1);
  await page.locator('#cau-0').screenshot({ path: path.join(OUT, (SINGLE ? 'file-' : '') + '00-cau-1-moi-y-mot-khung.png') });
  check('Chưa tải bộ soạn công thức khi chưa cần (trang nhẹ)', !(await page.$('math-field')));

  // 2. Gõ chữ + kí hiệu đơn
  await page.click(TA);
  await page.keyboard.type('a) 125 + 75 = 200 nên x');
  await tab('Tập hợp');
  await key('thuộc');
  await key('tập số tự nhiên');
  check('Kí hiệu đơn chèn thẳng vào bài làm tại con trỏ', (await taValue()).endsWith('nên x ∈ ℕ'), await taValue());
  await page.keyboard.type('. Ta có ');

  // 3. Mẫu phân số → khung công thức
  await tab('Phân số – Lũy thừa');
  await key('phân số');
  await page.waitForSelector(`${CARD} math-field`, { timeout: 15000, state: 'attached' }).catch(async (e) => { console.log('BOX:', await page.textContent(`${CARD} .ma-box`).catch(() => '-'), 'ERR:', errors.join(' | ')); const bb = await page.$eval(`${CARD} math-field`, (m) => JSON.stringify(m.getBoundingClientRect())).catch(() => 'none'); console.log('BB', bb); throw e; });
  check('Bấm mẫu công thức thì mở khung công thức trực quan', (await page.textContent(`${CARD} .ma-box`)).includes('Khung công thức'));
  await page.waitForTimeout(150);
  await page.keyboard.type('3');
  await page.keyboard.press('Tab');
  await page.keyboard.type('4');
  check('Điền tử và mẫu vào ô trống của phân số', (await mfValue()).replace(/\s/g, '') === '\\frac{3}{4}', await mfValue());
  await shot('01-khung-cong-thuc');
  await page.click(`${CARD} button:has-text("Chèn vào bài làm")`);
  await page.waitForSelector(`${CARD} .ma-box`, { state: 'detached' });
  check('Chèn phân số vào bài làm dạng công thức', (await taValue()).includes('Ta có $\\frac{3}{4}$'), await taValue());

  // 4. Lũy thừa: báo ô trống, rồi điền đủ
  await page.click(TA); await page.keyboard.press('End');
  await page.keyboard.type(' và ');
  await key('lũy thừa');
  await page.waitForSelector(`${CARD} math-field`);
  await page.waitForTimeout(150);
  await page.keyboard.type('2');
  await page.click(`${CARD} button:has-text("Chèn vào bài làm")`);
  check('Còn ô trống thì báo, không chèn công thức dở', (await page.textContent(`${CARD} .ma-msg`)).includes('Còn ô trống'));
  await page.keyboard.type('3'); // con trỏ đã được đưa tới ô trống
  await page.click(`${CARD} button:has-text("Chèn vào bài làm")`);
  await page.waitForSelector(`${CARD} .ma-box`, { state: 'detached' });
  check('Chèn lũy thừa 2³', (await taValue()).includes('$2^{3}$'), await taValue());

  // 5. Công thức mới: căn + bấm kí hiệu khi khung đang mở thì vào khung
  await page.click(TA); await page.keyboard.press('End');
  await page.keyboard.type(', ');
  await page.click(`${CARD} button:has-text("Công thức mới")`);
  await page.waitForSelector(`${CARD} math-field`);
  await key('căn bậc hai');
  await page.keyboard.type('9');
  await page.keyboard.press('ArrowRight');
  await tab('Thường dùng');
  await key('nhân');
  await page.keyboard.type('2');
  const v5 = (await mfValue()).replace(/\s/g, '');
  check('Khi khung đang mở, bấm kí hiệu thì chèn vào khung (√9·2)', v5.includes('\\sqrt{9}') && v5.includes('\\cdot'), v5);
  await page.click(`${CARD} button:has-text("Chèn vào bài làm")`);
  await page.waitForSelector(`${CARD} .ma-box`, { state: 'detached' });

  // 6. Bài làm hiển thị
  const fr = await page.$$eval(`${CARD} .ma-preview .ma-formula`, (b) => b.length);
  check('Phần “Bài làm hiển thị” vẽ công thức (phân số, lũy thừa, căn)', fr === 3 && !!(await page.$(`${CARD} .ma-preview .mfrac`)) && !!(await page.$(`${CARD} .ma-preview .sqrt`)), `${fr} công thức`);
  await shot('02-bai-lam-hien-thi');

  // 7. Sửa công thức đã chèn
  await page.click(`${CARD} .ma-preview .ma-formula >> nth=0`);
  await page.waitForSelector(`${CARD} math-field`);
  check('Bấm vào công thức để mở lại đúng công thức', (await page.textContent(`${CARD} .ma-box`)).includes('Sửa công thức') && (await mfValue()).replace(/\s/g, '') === '\\frac{3}{4}');
  await page.waitForTimeout(150);
  await page.keyboard.press('Control+a');
  await page.keyboard.type('5/6');
  await page.click(`${CARD} button:has-text("Cập nhật công thức")`);
  await page.waitForSelector(`${CARD} .ma-box`, { state: 'detached' });
  const after = await taValue();
  check('Cập nhật công thức thay đúng chỗ cũ', after.includes('Ta có $\\frac{5}{6}$') && !after.includes('\\frac{3}{4}'), after);

  // 7b. Ý b) có bài làm riêng
  await page.click('#q-kttx-1-a-c1-b');
  await page.keyboard.type('180 − [72 : 8 + 18] = 180 − 27 = 153');
  check('Ý b) lưu bài làm riêng, không lẫn với ý a)', (await page.inputValue('#q-kttx-1-a-c1-b')).startsWith('180') && !(await taValue()).includes('153'));

  // 8. Câu khác: thêm vài dòng, lưu nháp và tải lại
  await page.click('#q-kttx-1-a-c2-a');
  await page.keyboard.type('a) x = 125 − 48\nx = 77');
  await page.waitForSelector('.test-bar :text("Đã lưu bài làm")');
  const before = await taValue();
  await page.reload();
  await page.click('button:has-text("Làm tiếp bài đang dở")');
  await page.waitForSelector(TA);
  check('Tải lại trang: bài làm từng ý còn nguyên', (await taValue()) === before && (await page.inputValue('#q-kttx-1-a-c1-b')).includes('153'));

  // 9. Nộp bài, xem lại
  await page.click('button:has-text("Nộp bài")');
  const still = await page.$('button:has-text("Vẫn nộp bài")');
  if (still) await still.click();
  await page.waitForURL(/ket-qua/);
  await page.waitForSelector('.ma-readonly');
  const review = await page.$$eval('.review-item', (r) => r.map((x) => ({ ro: !!x.querySelector('.ma-readonly'), frac: !!x.querySelector('.ma-readonly .mfrac'), ta: !!x.querySelector('textarea'), parts: x.querySelectorAll('.q-part .ma-readonly').length })));
  check('Trang kết quả: bài làm hiện ngay dưới từng ý', review[0].parts === 2 && (await page.textContent('.review-item >> nth=0')).includes('Bài làm ý b)'), JSON.stringify(review.map((x) => x.parts)));
  check('Trang kết quả hiện bài làm có công thức như trên giấy (không còn mã $…$)', review[0].ro && review[0].frac && !review.some((x) => x.ta), JSON.stringify(review[0]));
  const raw = await page.textContent('.review-item >> nth=0');
  check('Không lộ mã LaTeX trong phần xem lại', !raw.includes('\\frac') && !raw.includes('$'));
  await shot('03-ket-qua', true);
  await page.locator('.review-item >> nth=0').screenshot({ path: path.join(OUT, (SINGLE ? 'file-' : '') + '05-ket-qua-cau-1.png') });

  // 10. Điện thoại 360px
  if (!SINGLE) {
    const m = await browser.newContext({ viewport: { width: 360, height: 780 }, locale: 'vi-VN', storageState: await ctx.storageState() });
    const p = await m.newPage();
    p.on('pageerror', (e) => errors.push('dt: ' + e.message));
    await p.goto(BASE + '#/kiem-tra/kttx-1-b');
    await p.click('button:has-text("Bắt đầu làm bài")');
    await p.waitForSelector('#cau-0 .ma-toolbar');
    await p.click('#cau-0 button[aria-label="Chèn phân số"]');
    await p.waitForSelector('#cau-0 math-field');
    await p.$eval('#cau-0', (e) => e.scrollIntoView());
    const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: innerWidth, keys: [...document.querySelectorAll('#cau-0 .ma-key')].every((k) => k.getBoundingClientRect().right <= innerWidth) }));
    check('Điện thoại 360px: không tràn ngang, các nút nằm trong màn hình', ov.sw <= ov.vw && ov.keys, JSON.stringify(ov));
    await p.screenshot({ path: path.join(OUT, '04-dien-thoai.png') });
    await m.close();
  }

  check('Không có lỗi JavaScript', errors.length === 0, errors.join(' | '));
} catch (e) {
  check('Kịch bản chạy hết', false, String(e).slice(0, 400));
} finally {
  await browser.close();
  server?.kill();
}
const ok = results.filter((x) => x.ok).length;
console.log(`\n${ok}/${results.length} kiểm thử đạt.`);
process.exit(ok === results.length ? 0 : 1);
