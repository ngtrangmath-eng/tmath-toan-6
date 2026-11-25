// Kiểm thử đầu-cuối "Kiểm tra nhanh – Em đã hiểu bài chưa?" trên Bài 1 – Tập hợp:
// đề nháp chưa hiện → giáo viên duyệt → học sinh làm (bàn phím Toán, lưu nháp, tải lại, xác nhận nộp, câu bỏ trống)
// → kết quả (giải thích, gợi ý đáp số, tự chấm) → đăng nhập lại → giáo viên chấm, nhận xét → làm lại (giữ lần cũ) → báo cáo CSV.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-quick';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4185;
const BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((r) => setTimeout(r, 2500));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN', acceptDownloads: true });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  const go = (h) => page.goto(BASE + '#' + h);
  const shot = (n, full = true) => page.screenshot({ path: path.join(OUT, n + '.png'), fullPage: full });
  const logout = async () => { await page.click('.account-btn'); await page.click('button:has-text("Đăng xuất")'); await page.waitForSelector('.nav-login'); };
  const login = async (u, p) => { await go('/dang-nhap'); await page.fill('#l-user', u); await page.fill('#l-pass', p); await page.click('form button:has-text("Đăng nhập")'); await page.waitForSelector('.account-btn'); };
  const toast = (t) => page.waitForSelector(`.toast:has-text("${t}")`);

  // Chuẩn bị: quản trị (cô Trang) + lớp, học sinh đăng ký bằng mã lớp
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

  // 1. Chưa duyệt: học sinh chưa thấy đề
  await go('/tu-hoc/t6-c1-b1?muc=kiem-tra-nhanh');
  await page.waitForSelector('.quick-section');
  check('Mục “KIỂM TRA NHANH – EM ĐÃ HIỂU BÀI CHƯA?” ở cuối bài học', (await page.textContent('.quick-title')).trim() === 'KIỂM TRA NHANH – EM ĐÃ HIỂU BÀI CHƯA?' && (await page.textContent('.lesson-steps')).includes('Kiểm tra nhanh'));
  check('Đề chưa được giáo viên duyệt thì học sinh chưa làm được', (await page.textContent('.quick-section')).includes('đang chuẩn bị và duyệt'));
  await logout();

  // 2. Giáo viên xem và duyệt đề Bài 1
  await login('co.trang', 'matkhau123');
  await go('/quan-tri/kiem-tra-nhanh');
  await page.waitForSelector('table.data');
  check('Đủ 22 bài học kì I có đề 4 câu (bản nháp)', (await page.$$('table.data tbody tr')).length === 22 && (await page.$$('table.data tbody tr:has-text("Bản nháp")')).length === 22);
  await page.locator('table.data tbody tr').first().locator('button').click();
  await page.waitForSelector('.quick-slot');
  const slotText = await page.textContent('.stack');
  check('Màn hình duyệt: 4 câu, đáp án, điểm 1–1–3–5, nhãn “Trợ lý soạn”', (await page.$$('.quick-slot')).length === 4 && slotText.includes('Trợ lý soạn') && slotText.includes('10/10'));
  await page.fill('#pts-3', '4');
  check('Tổng khác 10 thì không duyệt được', (await page.textContent('ul.bad-text')).includes('Tổng điểm phải bằng 10') && await page.isDisabled('button:has-text("Duyệt và mở cho học sinh")'));
  await page.fill('#pts-3', '5');
  await page.click('.quick-slot >> nth=2 >> summary');
  check('Xem được lời giải, hướng dẫn chấm và đáp số tự chấm', (await page.textContent('.quick-slot >> nth=2')).includes('Hướng dẫn') || (await page.textContent('.quick-slot >> nth=2')).includes('Ý chấm'));
  await shot('q01-gv-duyet-de');
  await page.click('button:has-text("Duyệt và mở cho học sinh")');
  await toast('Đã duyệt');
  await logout();

  // 3. Học sinh làm bài
  await login('minhanh', 'hocsinh1');
  await go('/tu-hoc/t6-c1-b1?muc=kiem-tra-nhanh');
  await page.waitForSelector('.quick-structure');
  const struct = await page.$$eval('.quick-structure li', (l) => l.map((x) => x.textContent));
  check('Cấu trúc đề: 2 trắc nghiệm 1 điểm, tự luận 3 điểm và 5 điểm', struct.length === 4 && struct[0].includes('1 điểm') && struct[2].includes('3 điểm') && struct[3].includes('5 điểm'));
  await page.click('a:has-text("Bắt đầu kiểm tra nhanh")');
  await page.waitForSelector('.quick-take .quick-q');
  check('Trang làm bài: 4 câu, thanh tiến độ 0/4', (await page.$$('.quick-q')).length === 4 && (await page.textContent('.quick-progress')).includes('0/4'));
  check('Không lộ đáp án/lời giải trước khi nộp', !(await page.textContent('main')).includes('Lời giải mẫu') && !(await page.$('.is-correct')));
  await page.click('#cau-1 .q-option >> nth=0'); // A: 4 ∈ A (đúng)
  const ta3 = page.locator('#cau-3 textarea');
  await ta3.click();
  await ta3.type('B = {6; 7; 8; 9; 10}. Ta có 5 ');
  await page.click('#cau-3 button[aria-label="Chèn không thuộc"]');
  await ta3.press('End');
  await ta3.type(' B và 10 ');
  await page.click('#cau-3 button[aria-label="Chèn thuộc"]');
  await ta3.press('End');
  await ta3.type(' B. Viết $x^2$ thử công thức.');
  const work = await ta3.inputValue();
  const w1 = work.replace(/\s+/g, ' ');
  check('Bàn phím Toán học chèn kí hiệu ∉, ∈ vào lời giải', w1.includes('5 ∉ B') && w1.includes('10 ∈ B'), work);
  await page.waitForSelector('#cau-3 .math-preview .katex');
  check('Bài làm hiển thị công thức ngay khi gõ (không cần bấm Xem trước)', !!(await page.$('#cau-3 .math-preview .katex')));
  await page.fill('#cau-3 input[id$="-ds"]', '{10; 9; 8; 7; 6}');
  await page.waitForSelector('.save-state.saved');
  check('Tự lưu nháp', (await page.textContent('.save-state')).includes('Đã lưu nháp'));
  await page.reload();
  await page.waitForSelector('.quick-take .quick-q');
  check('Tải lại trang: bài nháp còn nguyên', (await page.locator('#cau-3 textarea').inputValue()).replace(/\s+/g, ' ').includes('10 ∈ B') && await page.isChecked('#cau-1 input[type=radio] >> nth=0') && (await page.textContent('.quick-progress')).includes('2/4'));
  await page.click('button:has-text("Nộp bài")');
  await page.waitForSelector('[role="alertdialog"]');
  check('Xác nhận trước khi nộp, báo câu chưa làm', (await page.textContent('[role="alertdialog"]')).includes('câu 2, 4'));
  await shot('q02-hs-xac-nhan-nop');
  await page.click('button:has-text("Quay lại làm tiếp")');
  await page.click('#cau-2 .q-option >> nth=1'); // B: sai
  await page.click('button:has-text("Nộp bài")');
  await page.click('button:has-text("Xác nhận nộp bài")');
  await page.waitForURL(/kiem-tra-nhanh\/ket-qua/);
  await page.waitForSelector('.quick-score');
  const score = await page.textContent('.quick-score');
  check('Kết quả: trắc nghiệm đã xác định 1/2', score.includes('1/2'));
  check('Kết quả: Câu 3 chờ chấm, Câu 4 bỏ trống, tổng chưa có', score.includes('Câu 3: Chờ chấm') && score.includes('Câu 4: Bỏ trống') && score.includes('…/10'));
  check('Hiện giải thích trắc nghiệm, đáp án đúng, lời giải mẫu tự luận', (await page.$$('.is-correct')).length === 2 && (await page.textContent('main')).includes('Lời giải mẫu'));
  check('Đáp số tự kiểm tra bằng quy tắc (không phân biệt thứ tự)', (await page.textContent('#kq-2 >> xpath=../..')).includes('Khớp đáp số mẫu'));
  check('Robot T động viên, không gây áp lực điểm', (await page.textContent('.robot-assistant')).length > 20);
  check('Có kiến thức cần ôn và gợi ý luyện tập', (await page.textContent('.quick-next')).includes('Kiến thức trọng tâm') && !!(await page.$('.quick-next a:has-text("Luyện tập thêm")')));
  await shot('q03-hs-ket-qua');
  // Tự chấm câu 3 (gợi ý đã điền ý đáp số)
  const sel3 = page.locator('#kq-2 >> xpath=../.. >> select');
  check('Gợi ý điểm cho ý gắn đáp số', (await sel3.first().inputValue()) === '1');
  await sel3.nth(1).selectOption('1'); await sel3.nth(2).selectOption('0.5'); await sel3.nth(3).selectOption('0.5');
  await page.click('button:has-text("Lưu phần tự chấm")');
  await toast('Đã lưu phần tự chấm');
  await page.waitForSelector('.qs-card.total:has-text("tạm tính")');
  check('Tự chấm xong: tổng tạm tính 4/10 (ghi rõ là tạm tính)', (await page.textContent('.qs-card.total')).includes('4/10'));

  // 4. Đăng nhập lại: kết quả còn, hồ sơ cập nhật
  await logout();
  await login('minhanh', 'hocsinh1');
  await go('/ho-so?tab=ket-qua');
  await page.waitForSelector('.tabs');
  const prof = await page.textContent('main');
  check('Hồ sơ: Kiểm tra nhanh theo bài, lưu theo tài khoản (mã TM.HS)', prof.includes('Kiểm tra nhanh theo bài') && prof.includes('Tập hợp') && prof.includes('TM.HS.001'));
  await logout();

  // 5. Giáo viên chấm chính thức + nhận xét
  await login('co.trang', 'matkhau123');
  await go('/quan-tri/kiem-tra-nhanh?tab=cham');
  await page.waitForSelector('table.data');
  check('Danh sách chờ chấm có bài của học sinh (kèm mã)', (await page.textContent('table.data')).includes('TM.HS.001'));
  await page.click('table.data a:has-text("Chấm")');
  await page.waitForURL(/kiem-tra-nhanh\/ket-qua/);
  await page.waitForSelector('.rubric');
  const tsel = page.locator('#kq-2 >> xpath=../.. >> select');
  await tsel.nth(0).selectOption('1'); await tsel.nth(1).selectOption('1'); await tsel.nth(2).selectOption('0.5'); await tsel.nth(3).selectOption('0.5');
  await page.fill('#kq-2 >> xpath=../.. >> textarea', 'Trình bày rõ ràng, đủ hai cách viết.');
  await page.click('#kq-2 >> xpath=../.. >> button:has-text("Lưu điểm (giáo viên)")');
  await toast('Đã lưu điểm chính thức');
  await page.waitForSelector('.qs-card.total:has-text("giáo viên đã chấm")');
  check('Giáo viên chấm xong: tổng 4/10 chính thức trong TMath', (await page.textContent('.qs-card.total')).includes('4/10'));
  await shot('q04-gv-cham');
  await go('/quan-tri/kiem-tra-nhanh?tab=ket-qua');
  await page.waitForSelector('table.data');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('button:has-text("Xuất CSV")')]);
  const csv = fs.readFileSync(await dl.path(), 'utf8');
  check('Xuất báo cáo CSV theo học sinh/bài (có mã HS)', csv.includes('TM.HS.001') && csv.includes('Tập hợp') && csv.includes('Giáo viên đã chấm'));
  await logout();

  // 6. Học sinh xem nhận xét, làm lại (lần cũ giữ nguyên)
  await login('minhanh', 'hocsinh1');
  await go('/tu-hoc/t6-c1-b1?muc=kiem-tra-nhanh');
  await page.waitForSelector('.quick-history');
  await page.click('.quick-history a:has-text("Xem")');
  await page.waitForSelector('.teacher-feedback');
  check('Học sinh thấy nhận xét của giáo viên, không sửa được điểm giáo viên', (await page.textContent('.teacher-feedback')).includes('Trình bày rõ ràng') && !(await page.$('#kq-2 >> xpath=../.. >> select')));
  await go('/kiem-tra-nhanh/t6-c1-b1');
  await page.waitForSelector('.quick-take .quick-q');
  check('Làm lại: lần mới, chưa có đáp án cũ', (await page.textContent('.quick-progress')).includes('0/4'));
  await page.click('#cau-1 .q-option >> nth=0'); await page.click('#cau-2 .q-option >> nth=2');
  await page.click('button:has-text("Nộp bài")'); await page.click('button:has-text("Xác nhận nộp bài")');
  await page.waitForURL(/kiem-tra-nhanh\/ket-qua/);
  await page.waitForSelector('.quick-score');
  check('Lần 2: trắc nghiệm 2/2', (await page.textContent('.quick-score')).includes('2/2'));
  await go('/tu-hoc/t6-c1-b1?muc=kiem-tra-nhanh');
  await page.waitForSelector('.quick-history');
  check('Lịch sử 2 lần, lần 1 giữ nguyên điểm 4/10', (await page.$$('.quick-history tbody tr')).length === 2 && (await page.textContent('.quick-history')).includes('4/10'));
  await go('/kiem-tra');
  await page.waitForSelector('.test-card');
  check('Truy cập lại từ thẻ Kiểm tra', (await page.textContent('main')).includes('Kiểm tra nhanh – Tập hợp'));
  await page.click('.test-card:has-text("Kiểm tra nhanh – Tập hợp") a:has-text("Làm")');
  await page.waitForURL(/kiem-tra-nhanh\/t6-c1-b1/);
  check('Từ thẻ Kiểm tra mở đúng trang làm bài', true);

  // 7. Điện thoại (cùng trình duyệt – dữ liệu lưu trên thiết bị)
  await page.setViewportSize({ width: 360, height: 780 });
  await go('/kiem-tra-nhanh/t6-c1-b1');
  await page.waitForSelector('.quick-take .quick-q');
  await page.waitForTimeout(400);
  check('Điện thoại 360px: trang làm bài không tràn ngang', (await page.evaluate(() => document.documentElement.scrollWidth)) <= 360);
  await page.screenshot({ path: path.join(OUT, 'q05-mobile-lam-bai.png'), fullPage: true });
  await page.setViewportSize({ width: 1280, height: 900 });

  check('Không có lỗi JavaScript', errors.length === 0, errors.join(' | '));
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
