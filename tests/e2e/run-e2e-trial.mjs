// Kiểm thử đầu-cuối "Học thử miễn phí": trang chủ → học thử 4 hoạt động → lời mời → đăng ký bằng mã lớp → ghép kết quả.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-trial';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4182;
const BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((r) => setTimeout(r, 2500));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];
const INVITE = 'Em đã hoàn thành phần học thử! Hãy tham gia lớp học để lưu kết quả, nhận nhiệm vụ và theo dõi sự tiến bộ của mình.';
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  const go = (h) => page.goto(BASE + '#' + h);
  const shot = (n, full = true) => page.screenshot({ path: path.join(OUT, n + '.png'), fullPage: full });
  const progressText = async () => (await page.textContent('.trial-meter-n')).replace(/\s/g, '');

  // Giáo viên tạo lớp để có mã
  await go('/thiet-lap');
  await page.fill('#s-name', 'Cô Trang'); await page.fill('#s-user', 'co.trang'); await page.fill('#s-pass', 'matkhau123'); await page.fill('#s-again', 'matkhau123');
  await page.click('button:has-text("Tạo tài khoản quản trị")');
  await page.waitForSelector('#c-name');
  await page.fill('#c-name', '6A1'); await page.click('button:has-text("Tạo lớp")');
  await page.waitForSelector('.join-code .code-word');
  const code = (await page.textContent('.join-code .code-word')).trim();
  await page.click('.account-btn'); await page.click('button:has-text("Đăng xuất")');

  // 1. Trang chủ: nút chính "Học thử miễn phí", nút phụ "Tham gia bằng mã lớp", Đăng nhập nổi bật trên menu
  await go('/');
  await page.waitForSelector('.hero2-actions');
  const btns = await page.$$eval('.hero2-actions a', (a) => a.map((x) => x.textContent.trim()));
  check('Hero có nút chính và nút phụ đúng thứ tự (theo ảnh mẫu)', JSON.stringify(btns) === JSON.stringify(['Bắt đầu học ngay', 'Xem hướng dẫn']), btns.join(' | '));
  check('Nút Đăng nhập nổi bật trên menu', (await page.textContent('#menu-chinh .nav-login')).trim() === 'Đăng nhập');
  check('Trang chủ vẫn có lối tham gia bằng mã lớp', (await page.getAttribute('a:has-text("Tham gia bằng mã lớp")', 'href')).includes('dang-ky'));
  await shot('t01-trang-chu', false);
  await page.click('.hero2-actions a:has-text("Bắt đầu học ngay")');
  await page.waitForSelector('.journey');
  check('Học thử mở ngay, không cần đăng nhập', page.url().includes('hoc-thu') && (await progressText()) === '0/4');
  check('Hành trình 5 bước', (await page.$$('.journey-step')).length === 5);
  await shot('t02-hanh-trinh');

  // 2. Khám phá kiến thức – Bài 1 đủ 5 mục + tự đánh giá
  await page.click('.journey-step:has-text("Khám phá kiến thức") a');
  await page.waitForSelector('.section-title');
  for (const l of ['Kiến thức trọng tâm', 'Ví dụ minh họa', 'Mở rộng kiến thức', 'Tổng kết bài học', 'Tự đánh giá']) {
    await page.click(`.lesson-steps button:has-text("${l}")`);
    await page.waitForSelector(`.section-title:has-text("${l}")`);
  }
  await page.click('.rating-opt:has-text("Đã hiểu")');
  await page.click('button:has-text("Lưu tự đánh giá (học thử)")');
  await page.waitForSelector('.trial-invite');
  check('Lời mời đúng nội dung sau khi hoàn thành bài học thử', (await page.textContent('.trial-invite-text')).trim() === INVITE);
  check('Lời mời có 2 nút', (await page.$$eval('.trial-invite a', (a) => a.map((x) => x.textContent.trim()))).join('|') === 'Nhập mã lớp và đăng ký|Tiếp tục khám phá');
  await shot('t03-loi-moi', false);
  await page.click('.trial-invite a:has-text("Tiếp tục khám phá")');
  await page.waitForSelector('.journey');
  check('Bước 1 được ghi nhận (1/4)', (await progressText()) === '1/4');

  // 3. Luyện tập thử + Gia sư giới hạn lượt
  await page.click('.journey-step:has-text("Thử sức cùng bài tập") a');
  await page.waitForSelector('.q-card');
  const nQ = await page.$$eval('.progress-dots button', (b) => b.length);
  check('Bộ luyện tập thử có 5–10 câu', nQ >= 5 && nQ <= 10, `${nQ} câu`);
  await page.click('button:has-text("Gợi ý 1")');
  check('Có gợi ý khi gặp khó', (await page.textContent('.feedback.neutral')).includes('Đề cho biết gì'));
  await page.click('.q-option >> nth=0');
  await page.click('button:has-text("Kiểm tra")');
  await page.waitForSelector('.feedback h4');
  check('Chấm ngay, phản hồi đúng/sai và lời giải', /Chính xác|Chưa đúng/.test(await page.textContent('.feedback h4')) && !!(await page.$('.solution')));
  // Gia sư
  await page.click('.tutor-fab');
  await page.waitForSelector('.tutor-panel');
  check('Gia sư ghi rõ hướng dẫn theo kịch bản', (await page.textContent('.tutor-panel')).includes('Hướng dẫn theo kịch bản – chưa kết nối AI'));
  for (let i = 0; i < 10; i++) {
    await page.fill('#tutor-text', 'tập hợp là gì ' + i);
    await page.click('.tutor-input button');
  }
  check('Còn 0/10 lượt sau 10 lần hỏi', (await page.textContent('.tutor-head')).includes('còn 0/10'));
  await page.fill('#tutor-text', 'thêm một câu');
  await page.click('.tutor-input button');
  check('Hết lượt: báo rõ, mời tham gia lớp', (await page.textContent('.tutor-body')).includes('dùng hết 10 lượt'));
  await page.click('.tutor-panel button:has-text("Đóng")');
  await page.click('button:has-text("Kết thúc sớm")');
  await page.waitForSelector('.result-line');
  check('Kết thúc luyện tập: lưu tạm trên thiết bị', (await page.textContent('main')).includes('lưu tạm trên thiết bị'));
  check('Không hiện lời mời quá dày (vừa hiện ở bài học)', !(await page.$('.trial-invite')));

  // 4. Kiểm tra thử
  await go('/hoc-thu');
  await page.click('.journey-step:has-text("Kiểm tra bản thân") a');
  await page.waitForSelector('.q-card');
  check('Kiểm tra thử: không hiện đáp án khi đang làm', !(await page.$('.verdict, .solution')));
  await page.click('.q-card >> nth=0 >> .q-option >> nth=0');
  await page.click('button:has-text("Nộp bài")');
  await page.click('button:has-text("Vẫn nộp bài")');
  await page.waitForSelector('.result-score');
  const res = await page.textContent('main');
  check('Kết quả + kiến thức cần ôn + nhãn không chính thức', res.includes('Kiến thức cần ôn') && res.includes('không phải điểm đánh giá chính thức'));
  await shot('t04-kiem-tra-thu');

  // 5. Trò chơi thử: đoán sai 3 lần → khám phá
  await go('/hoc-thu');
  await page.click('.journey-step:has-text("Chinh phục trò chơi") a');
  await page.waitForSelector('.chest-setup');
  await page.click('button:has-text("Mở rương")');
  await page.waitForSelector('.chest-stage');
  for (const g of ['sai mot', 'sai hai', 'sai ba']) {
    if (!(await page.$('#guess-input'))) await page.click('button:has-text("Đoán từ khóa")');
    await page.fill('#guess-input', g);
    await page.click('.guess-form button:has-text("Đoán")');
    await page.waitForTimeout(120);
  }
  await page.click('button:has-text("Xem đáp án và khám phá")');
  await page.waitForSelector('.discovery');
  check('Trò chơi thử chạy được không cần tài khoản', (await page.textContent('.discovery')).includes('lưu tạm trên thiết bị'));

  // 6. Hoàn thành hành trình
  await go('/hoc-thu');
  await page.waitForSelector('.journey');
  check('Hoàn thành 4/4 hoạt động', (await progressText()) === '4/4');
  check('Hiện lời mời cuối hành trình', !!(await page.$('.trial-invite')));
  await shot('t05-hoan-thanh');

  // 7. Khách không vào được khu vực chính thức
  for (const h of ['/kiem-tra/gk1-a', '/ho-so', '/quan-tri']) {
    await go(h);
    await page.waitForURL(/dang-nhap/, { timeout: 5000 }).catch(() => {});
    check(`Khách bị chuyển tới đăng nhập: ${h}`, page.url().includes('dang-nhap'));
  }

  // 8. Đăng ký bằng mã lớp + đồng ý chuyển kết quả
  await go('/hoc-thu');
  await page.click('.trial-invite a:has-text("Nhập mã lớp và đăng ký")');
  await page.waitForSelector('#r-code');
  check('Trang đăng ký hỏi ý kiến chuyển kết quả học thử (mặc định chưa chọn)', !!(await page.$('.trial-consent')) && !(await page.isChecked('.trial-consent input')));
  await page.fill('#r-code', code); await page.fill('#r-name', 'Minh Anh'); await page.fill('#r-user', 'minhanh'); await page.fill('#r-pass', 'hocsinh1'); await page.fill('#r-again', 'hocsinh1');
  await page.check('.trial-consent input');
  await page.check('#r-consent');
  await shot('t06-dang-ky');
  await page.click('button:has-text("Tạo tài khoản")');
  await page.waitForURL(/chao-mung/);
  await page.waitForSelector('.welcome-card');
  const wcT = await page.textContent('.welcome-card');
  check('Thẻ chào mừng: mã học sinh, đã vào lớp, đã chuyển kết quả học thử', /TM\.HS\.\d{3}/.test(wcT) && wcT.includes('Em đã tham gia lớp') && wcT.includes('Đã chuyển kết quả học thử'));
  await go('/ho-so?tab=tong-quan');
  await page.waitForSelector('.tabs');
  const ov = await page.textContent('main');
  check('Sau đăng ký: bài học thử được tính vào hồ sơ', ov.includes('Đã hoàn thành 1/'));
  await go('/ho-so?tab=ket-qua');
  await page.waitForSelector('table.data');
  const kq = await page.textContent('table.data');
  check('Kết quả học thử chuyển sang tài khoản, ghi “học thử”', kq.includes('(học thử)') && kq.includes('Kiểm tra thử'));
  check('Dữ liệu học thử trên máy được xóa sau khi chuyển', await page.evaluate(() => localStorage.getItem('tmath.v1.trial') === null));
  await shot('t07-ho-so');

  // 9. Điện thoại
  const m = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const mp = await m.newPage();
  for (const [h, n] of [['/', 't08-mobile-trang-chu'], ['/hoc-thu', 't09-mobile-hoc-thu'], ['/hoc-thu/kiem-tra', 't10-mobile-kiem-tra']]) {
    await mp.goto(BASE + '#' + h);
    await mp.waitForTimeout(700);
    const over = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(`Không tràn ngang 360px: ${h}`, over <= 1, `lệch ${over}px`);
    await mp.screenshot({ path: path.join(OUT, n + '.png'), fullPage: false });
  }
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
