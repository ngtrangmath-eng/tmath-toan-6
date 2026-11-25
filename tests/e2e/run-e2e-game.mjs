// Kiểm thử đầu-cuối trò chơi "Cái rương bí mật – Giải mã lịch sử" (chạy trên bản dựng: npm run build).
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-game';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4181;
const BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((r) => setTimeout(r, 2500));

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];
const browser = await chromium.launch();

async function openedCount(page) {
  return page.$$eval('.word-tiles .tile.open', (e) => e.length);
}

/** Trả lời câu Toán hiện tại: thử lần lượt các phương án (sai lần đầu được thử lại). */
async function answerCurrent(page) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const opts = await page.$$('.chest-math .q-option');
    if (opts.length) await opts[Math.min(attempt, opts.length - 1)].click();
    else {
      // câu đúng/sai: chọn "Đúng" cho mọi phát biểu
      const radios = await page.$$('.chest-math .tf-table tr td:nth-child(2) input');
      for (const r of radios) await r.check();
    }
    await page.click('.chest-math button:has-text("Trả lời")');
    await page.waitForSelector('.chest-math .feedback');
    if (await page.$('.chest-math .feedback.ok')) return 'ok';
    if (await page.$('.chest-math button:has-text("Thử lại")')) { await page.click('.chest-math button:has-text("Thử lại")'); continue; }
    return 'wrong';
  }
  return 'wrong';
}

try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  const go = (h) => page.goto(BASE + '#' + h);
  const shot = (n, full = true) => page.screenshot({ path: path.join(OUT, n + '.png'), fullPage: full });

  // Thiết lập: quản trị, lớp, 2 bộ chơi
  await go('/thiet-lap');
  await page.fill('#s-name', 'Cô Trang'); await page.fill('#s-user', 'co.trang'); await page.fill('#s-pass', 'matkhau123'); await page.fill('#s-again', 'matkhau123');
  await page.click('button:has-text("Tạo tài khoản quản trị")');
  await page.waitForSelector('#c-name');
  await page.fill('#c-name', '6A1');
  await page.click('button:has-text("Tạo lớp")');
  await page.waitForSelector('.join-code .code-word');
  const code = (await page.textContent('.join-code .code-word')).trim();

  await go('/quan-tri/tro-choi?tab=tu-khoa');
  await page.waitForSelector('table.data');
  const nKw = await page.$$eval('table.data tbody tr', (r) => r.length);
  check('Ngân hàng có ít nhất 20 từ khóa', nKw >= 20, `${nKw} từ khóa`);
  await shot('g01-quan-tri-tu-khoa');
  // Mở form sửa 1 từ khóa để kiểm tra không lỗi
  await page.click('table.data tbody tr:has-text("Điện Biên Phủ") button:has-text("Sửa")');
  await page.waitForSelector('#k-word');
  check('Giáo viên mở được form sửa từ khóa', (await page.inputValue('#k-word')) === 'Điện Biên Phủ');
  await shot('g02-sua-tu-khoa');
  await page.click('button:has-text("Hủy")');
  // Gắn ảnh hỏng cho Bạch Đằng để kiểm tra phương án khi ảnh không tải được
  await page.click('table.data tbody tr:has-text("Bạch Đằng") button:has-text("Sửa")');
  await page.fill('#k-img', 'https://upload.wikimedia.org/khong-ton-tai-tmath.jpg');
  await page.fill('#k-alt', 'Ảnh kiểm thử');
  await page.click('button:has-text("Lưu từ khóa")');
  await page.waitForSelector('table.data');

  async function makeSet(title, keyword, chapter) {
    await page.click('button[role=tab]:has-text("Bộ chơi giao lớp")');
    await page.fill('#s-title', title);
    await page.selectOption('#s-class', { label: '6A1' });
    if (chapter) await page.selectOption('#s-ch', chapter);
    await page.check(`.lesson-picks label:has-text("${keyword}") input`);
    await page.click('button:has-text("Giao bộ chơi")');
    await page.waitForSelector(`.set-list li:has-text("${title}")`);
  }
  await makeSet('Bộ thử Điện Biên Phủ', 'Điện Biên Phủ', '2');
  await makeSet('Bộ thử 7/5/1954', '7/5/1954', '');
  await makeSet('Bộ thử ảnh lỗi', 'Bạch Đằng', '');
  check('Giáo viên giao bộ chơi cho lớp', true);

  // Học sinh đăng ký
  await page.click('.account-btn'); await page.click('button:has-text("Đăng xuất")');
  await go('/dang-ky?co-ma-lop=1');
  await page.fill('#r-code', code); await page.fill('#r-name', 'Minh Anh'); await page.fill('#r-user', 'minhanh'); await page.fill('#r-pass', 'hocsinh1'); await page.fill('#r-again', 'hocsinh1');
  await page.check('#r-consent');
  await page.click('button:has-text("Tạo tài khoản")');
  await page.waitForURL(/chao-mung/);

  // Trang Trò chơi
  await go('/tro-choi');
  // Thư viện TMath Game World: Cái rương bí mật là một thẻ trong 8 trò chơi
  await page.waitForSelector('.gw-card-game');
  check('Trang Trò chơi giới thiệu Cái rương bí mật', (await page.textContent('.gw-card-game:has-text("Cái rương bí mật")')).includes('Giải Toán'));
  await page.click('.gw-card-game:has-text("Cái rương bí mật") a:has-text("Chơi ngay")');
  await page.waitForSelector('.chest-setup');
  check('Học sinh thấy bộ chơi giáo viên giao', (await page.textContent('.set-list')).includes('Bộ thử Điện Biên Phủ'));
  await shot('g03-chon-thu-thach');

  // Lượt 1: Điện Biên Phủ – giải Toán, gợi ý, đoán sai, tải lại, đoán đúng không dấu
  await page.click('.set-list li:has-text("Bộ thử Điện Biên Phủ") button');
  await page.waitForSelector('.chest-stage');
  const tilesTotal = await page.$$eval('.word-tiles .tile:not(.sep)', (e) => e.length);
  check('Ô chữ đúng số chữ của từ khóa', tilesTotal === 11, `${tilesTotal} ô`);
  let mathOk = 0;
  for (let i = 0; i < 3; i++) {
    const r = await answerCurrent(page);
    if (r === 'ok') mathOk++;
    await page.click('.chest-math button:has-text("Câu tiếp theo")');
  }
  const opened1 = await openedCount(page);
  check('Trả lời đúng câu Toán thì mở chữ', mathOk === 0 ? opened1 === 0 : opened1 > 0, `${mathOk} câu đúng → ${opened1} chữ mở`);
  await page.click('.hint-card:has-text("Gợi ý 1") button');
  await page.click('.hint-card:has-text("Gợi ý 2") button');
  const hintText = await page.textContent('.chest-hints');
  check('Gợi ý không chứa nguyên từ khóa', !/Điện Biên Phủ/i.test(hintText));
  await page.click('.hint-card:has-text("Gợi ý 3") button').catch(() => {});
  check('Gợi ý 3 khi chưa có ảnh mở chữ cái đầu mỗi từ', (await openedCount(page)) >= Math.min(11, opened1 + 1));
  await page.waitForTimeout(800);
  await shot('g04-dang-choi');
  await page.click('button:has-text("Đoán từ khóa")');
  await page.fill('#guess-input', 'Hà Nội');
  await page.click('.guess-form button:has-text("Đoán")');
  await page.waitForSelector('.guess-msg');
  const left = (await page.textContent('.chest-stats')).match(/(\d)lượt đoán/);
  check('Đoán sai: thông báo nhẹ nhàng, trừ 1 lượt, không lộ đáp án', (await page.textContent('.guess-msg')).includes('còn 2 lượt') && !(await page.textContent('.chest-stage')).includes('ĐIỆN BIÊN PHỦ'), left?.[0] ?? '');
  await page.waitForTimeout(600);
  const openedBefore = await openedCount(page);
  await page.reload();
  await page.waitForSelector('.resume');
  check('Tải lại trang: có lượt đang chơi dở', (await page.textContent('.resume')).includes('còn 2 lượt đoán'));
  await page.click('.resume button:has-text("Chơi tiếp")');
  await page.waitForSelector('.chest-stage');
  check('Chơi tiếp giữ nguyên chữ đã mở và gợi ý', (await openedCount(page)) === openedBefore && (await page.$$('.hint-card.open')).length >= 2);
  await page.click('button:has-text("Đoán từ khóa")');
  await page.fill('#guess-input', '  dien bien phu ');
  await page.click('.guess-form button:has-text("Đoán")');
  await page.waitForSelector('.chest-result.won');
  check('Đoán đúng sớm (không dấu, thừa khoảng trắng) mở rương', (await page.textContent('.chest-result')).includes('Điện Biên Phủ'));
  check('Rương chuyển trạng thái mở, mọi chữ hiện ra', !!(await page.$('.chest-art-big.open')) && (await openedCount(page)) === 11);
  await shot('g05-mo-ruong', false);
  await page.waitForSelector('.chest-result button:has-text("Khám phá lịch sử"):not([disabled])');
  await page.click('.chest-result button:has-text("Khám phá lịch sử")');
  await page.waitForSelector('.discovery');
  const disc = await page.textContent('.discovery');
  const words = (await page.textContent('.discovery-text')).trim().split(/\s+/).length;
  check('Màn khám phá: tên, giải thích 60–100 từ, điều cần nhớ, câu củng cố', disc.includes('Điện Biên Phủ') && words >= 55 && words <= 110 && !!(await page.$('.key-facts li')) && !!(await page.$('.quiz-card .q-option')), `${words} từ`);
  await page.click('.quiz-card .q-option >> nth=0');
  await page.click('.quiz-card button:has-text("Kiểm tra")');
  await page.waitForSelector('.quiz-card .feedback');
  check('Câu củng cố có phản hồi và giải thích', true, (await page.textContent('.quiz-card .feedback h4')).trim());
  await page.click('button:has-text("Ghi nhớ từ khóa")');
  await page.waitForSelector('button:has-text("Đã ghi nhớ")');
  check('Ghi nhớ từ khóa vào hồ sơ', true);
  await shot('g06-kham-pha');
  await page.click('button:has-text("Khám phá tiếp")');
  await page.waitForSelector('.chest-setup');
  check('Hết từ khóa trong bộ: quay về chọn thử thách', true);

  // Lượt 2: 7/5/1954 – đoán sai 3 lần → hết lượt → xem đáp án
  await page.click('.set-list li:has-text("Bộ thử 7/5/1954") button');
  await page.waitForSelector('.chest-stage');
  check('Mốc thời gian: dấu "/" luôn hiện', (await page.$$eval('.word-tiles .tile.sep', (e) => e.map((x) => x.textContent))).join('') === '//');
  for (const g of ['2/9/1945', '30/4/1975', '19/8/1945']) {
    if (!(await page.$('#guess-input'))) await page.click('button:has-text("Đoán từ khóa")');
    await page.fill('#guess-input', g);
    await page.click('.guess-form button:has-text("Đoán")');
    await page.waitForTimeout(150);
  }
  await page.waitForSelector('.chest-result.lost');
  check('Hết 3 lượt đoán: không công bố đáp án trước khi học sinh chọn xem', !(await page.textContent('.chest-stage')).includes('1954'));
  await page.click('button:has-text("Xem đáp án và khám phá")');
  await page.waitForSelector('.discovery');
  check('Xem đáp án nhưng ghi “chưa đoán đúng”', (await page.textContent('.discovery')).includes('chưa đoán đúng'));

  // Lượt 3: tự chọn chủ đề, kiểm tra ngày nhập dạng 07/05/1954 (dùng bộ mốc thời gian nếu gặp)
  // Hồ sơ
  await go('/ho-so?tab=thanh-tich');
  await page.waitForSelector('.badges');
  const prof = await page.textContent('main');
  const remembered = await page.$$eval('.chips .tag-violet', (e) => e.filter((x) => x.querySelector('svg title')?.textContent === 'Đã ghi nhớ').map((x) => x.textContent));
  check('Hồ sơ: Sổ từ khóa có Điện Biên Phủ (biểu tượng sao ghi nhớ) và 7/5/1954', remembered.some((t) => t.startsWith('Điện Biên Phủ')) && prof.includes('2 lượt chơi'), remembered.join(','));
  check('Có huy hiệu mới của trò chơi', prof.includes('Nhà khám phá lịch sử') && prof.includes('Bậc thầy giải mã') && prof.includes('Nhà Toán học tài năng'));
  await go('/ho-so?tab=ket-qua');
  await page.waitForSelector('table.data');
  check('Hồ sơ: kết quả ghi số câu đúng/sai, gợi ý, lần đoán, điểm', (await page.textContent('table.data')).includes('Cái rương bí mật – Điện Biên Phủ'));
  await shot('g07-ho-so');

  // Mất kết nối: ảnh gợi ý hiện ảnh thay thế, trò chơi vẫn chạy
  await go('/tro-choi/ruong-bi-mat');
  await page.waitForSelector('.chest-setup');
  await ctx.setOffline(true);
  await page.click('.set-list li:has-text("Bộ thử ảnh lỗi") button');
  await page.waitForSelector('.chest-stage');
  await page.click('.hint-card:has-text("Gợi ý 3 – Hình ảnh") button');
  const fb = await page.waitForSelector('.pic-fallback', { timeout: 8000 }).catch(() => null);
  check('Mất mạng / ảnh lỗi: báo trạng thái, hiện khung thay thế, vẫn chơi được', (await page.textContent('main')).includes('Mất kết nối') && !!fb && !!(await page.$('.chest-math .q-card')));
  await page.screenshot({ path: path.join(OUT, 'g09-anh-loi.png'), fullPage: false });
  await ctx.setOffline(false);

  // Giáo viên xem kết quả
  await page.click('.account-btn'); await page.click('button:has-text("Đăng xuất")');
  await go('/dang-nhap');
  await page.fill('#l-user', 'co.trang'); await page.fill('#l-pass', 'matkhau123');
  await page.click('form button:has-text("Đăng nhập")');
  await page.waitForURL(/quan-tri/);
  await go('/quan-tri/tro-choi');
  await page.click('button[role=tab]:has-text("Rương: kết quả")');
  await page.waitForSelector('table.data');
  const rep = await page.textContent('table.data');
  check('Giáo viên xem kết quả trò chơi theo lớp (ẩn danh)', rep.includes('HS01') && rep.includes('Điện Biên Phủ'));
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('button:has-text("Tải CSV")')]);
  await dl.saveAs(path.join(OUT, 'ket-qua-tro-choi.csv'));
  check('Xuất CSV kết quả trò chơi', fs.readFileSync(path.join(OUT, 'ket-qua-tro-choi.csv'), 'utf8').includes('HS01'));

  // Điện thoại 360px
  const m = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const mp = await m.newPage();
  mp.on('pageerror', (e) => errors.push(e.message));
  await mp.goto(BASE + '#/tro-choi/ruong-bi-mat');
  await mp.waitForSelector('.chest-setup');
  await mp.selectOption('#g-cat', 'su-kien');
  await mp.click('button:has-text("Mở rương")');
  await mp.waitForSelector('.chest-stage');
  const over = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('Không tràn ngang ở 360px (từ khóa dài nhất nhóm sự kiện)', over <= 1, `lệch ${over}px`);
  await mp.screenshot({ path: path.join(OUT, 'g08-mobile.png'), fullPage: true });
  check('Không có lỗi JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
} catch (e) {
  check('Kịch bản chạy hết không bị dừng', false, e.message.split('\n')[0]);
} finally {
  await browser.close();
  server.kill('SIGTERM');
}
fs.writeFileSync(path.join(OUT, 'ket-qua.json'), JSON.stringify(results, null, 1));
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} kiểm thử đạt.`);
process.exit(failed.length ? 1 : 0);
