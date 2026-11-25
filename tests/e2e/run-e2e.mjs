// Kiểm thử đầu-cuối bằng Playwright trên bản dựng (npm run build → npm run e2e).
// Chạy luồng: thiết lập quản trị → tạo lớp → học sinh đăng ký bằng mã lớp → học bài → luyện tập
// → kiểm tra (không lộ đáp án, nộp lặp) → trò chơi → hồ sơ → giáo viên xem báo cáo; chụp ảnh màn hình.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// Dùng Playwright cài trong dự án (npm i -D playwright) hoặc bản cài sẵn toàn cục.
const { chromium } = createRequire(import.meta.url)('playwright');

const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4179;
const BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((r) => setTimeout(r, 2500));

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 }, locale: 'vi-VN' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  const go = (h) => page.goto(BASE + '#' + h);
  const shot = (n) => page.screenshot({ path: path.join(OUT, n + '.png'), fullPage: true });

  // 1. Trang chủ khách: đủ 7 thẻ đúng thứ tự
  await go('/');
  await page.waitForSelector('.hero3 h1');
  check('Tiêu đề hero mới (theo ảnh mẫu)', (await page.textContent('.hero3 h1')).trim() === 'Học Toán');
  const homeText = await page.textContent('main');
  check('Trang chủ không hiện thông báo thiết lập quản trị', !/quản trị|thiết lập lần đầu/i.test(homeText));
  check('Trang chủ không dùng emoji làm biểu tượng', !/\p{Extended_Pictographic}/u.test(homeText));
  const stats = await page.$$eval('.hero2-stats strong', (e) => e.map((x) => parseInt(x.textContent, 10)));
  check('Số liệu hero lấy từ dữ liệu thật (>0)', stats.length >= 3 && stats.every((n) => n > 0), stats.join(','));
  check('Có 6 thẻ Khám phá TMath', (await page.$$('.feature-card')).length === 6);
  check('Có timeline 5 bước', (await page.$$('.timeline li')).length === 5);
  const tabs = await page.$$eval('#menu-chinh > a, #menu-chinh .account-btn', (els) => els.map((e) => e.textContent.trim()));
  check('Menu 7 thẻ đúng thứ tự', JSON.stringify(tabs) === JSON.stringify(['Trang chủ', 'Tự học', 'Luyện tập', 'Kiểm tra', 'Trò chơi', 'Hồ sơ cá nhân', 'Đăng nhập']), tabs.join(' | '));
  await shot('01-trang-chu-khach');

  // 2. Hồ sơ yêu cầu đăng nhập
  await go('/ho-so');
  await page.waitForURL(/dang-nhap/);
  check('Hồ sơ chuyển tới đăng nhập khi chưa xác thực', page.url().includes('dang-nhap'));

  // 3. Thông báo thiết lập nằm ở trang Đăng nhập; thiết lập quản trị + tạo lớp
  await go('/dang-nhap');
  await page.waitForSelector('a[href="#/thiet-lap"]');
  check('Trang Đăng nhập có lối vào thiết lập lần đầu', true);
  await go('/thiet-lap');
  await page.fill('#s-name', 'Cô Trang');
  await page.fill('#s-user', 'co.trang');
  await page.fill('#s-pass', 'matkhau123');
  await page.fill('#s-again', 'matkhau123');
  await page.click('button:has-text("Tạo tài khoản quản trị")');
  await page.waitForSelector('#c-name');
  await page.fill('#c-name', '6A1');
  await page.click('button:has-text("Tạo lớp")');
  await page.waitForSelector('.join-code .code-word');
  const code = (await page.textContent('.join-code .code-word')).trim();
  check('Giáo viên tạo lớp, có mã tham gia', /^[A-Z0-9]{6}$/.test(code), code);
  await shot('02-quan-tri-lop-hoc');

  // 4. Giáo viên thêm mục tiêu và mở rộng cho Bài 1
  await go('/quan-tri/bai-hoc/t6-c1-b1');
  await page.waitForSelector('#l-obj');
  await page.fill('#l-obj', '- Nhận biết tập hợp và phần tử.\n- Sử dụng đúng kí hiệu $\\in$, $\\notin$.\n- Viết tập hợp bằng hai cách.');
  await page.click('button:has-text("Thêm mục mở rộng")');
  await page.fill('.expansion-item input[type=text]', 'Thử thách nhỏ');
  await page.fill('.expansion-item textarea', 'Có bao nhiêu tập hợp con gồm 2 phần tử của $\\{1;2;3\\}$? (Nội dung kiểm thử)');
  await page.click('button:has-text("Lưu bài học")');
  const savedToast = await page.waitForSelector('.toast:has-text("Đã lưu bài học")', { timeout: 5000 }).catch(() => null);
  check('Giáo viên lưu mục tiêu + mở rộng không cần sửa mã', !!savedToast);

  // 5. Đăng xuất, học sinh đăng ký
  await page.click('.account-btn');
  await page.click('button:has-text("Đăng xuất")');
  // Luồng mới: Đăng ký (không cần mã lớp) → cấp mã TM.HS → thẻ chào mừng → tham gia lớp khi cần
  await go('/dang-ky');
  check('Trang đăng ký không bắt buộc mã lớp', !(await page.$('#r-code')));
  await page.fill('#r-name', 'Minh Anh');
  await page.fill('#r-user', 'minhanh');
  await page.fill('#r-pass', 'hocsinh1');
  await page.fill('#r-again', 'hocsinh1');
  await page.click('button:has-text("Tạo tài khoản")');
  check('Chưa xác nhận đồng ý của bố mẹ thì chưa tạo tài khoản', (await page.textContent('.alert-error')).includes('bố mẹ'));
  await page.check('#r-consent');
  await page.click('button:has-text("Tạo tài khoản")');
  await page.waitForURL(/chao-mung/);
  await page.waitForSelector('.welcome-card');
  const wc = await page.textContent('.welcome-card');
  check('Thẻ chào mừng + mã học sinh TM.HS.001', wc.includes('Chào mừng em đến với TMath!') && wc.includes('Mã học sinh của em: TM.HS.001'));
  const wcBtns = await page.$$eval('.wc-actions > *', (e) => e.map((x) => x.textContent.trim()));
  check('Có nút Sao chép mã, Bắt đầu tự học, Tham gia lớp học', JSON.stringify(wcBtns) === JSON.stringify(['Sao chép mã học sinh', 'Bắt đầu tự học', 'Tham gia lớp học']), wcBtns.join(' | '));
  const rcode = (await page.textContent('.recovery-box .code-word')).trim();
  check('Hiện mã khôi phục một lần', /^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(rcode));
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.click('.wc-actions button:has-text("Sao chép mã học sinh")');
  await page.waitForSelector('.toast:has-text("Đã sao chép mã TM.HS.001")');
  check('Sao chép mã học sinh vào bộ nhớ tạm', (await page.evaluate(() => navigator.clipboard.readText())) === 'TM.HS.001');
  await shot('02b-chao-mung');
  await page.click('.wc-actions a:has-text("Tham gia lớp học")');
  await page.waitForSelector('#j-code');
  await page.fill('#j-code', 'SAIMA9');
  await page.click('button:has-text("Kiểm tra mã lớp")');
  await page.waitForSelector('.alert-error');
  check('Mã lớp sai bị từ chối', (await page.textContent('.alert-error')).includes('Mã lớp'));
  await page.fill('#j-code', code.toLowerCase());
  await page.click('button:has-text("Kiểm tra mã lớp")');
  await page.waitForSelector('.class-preview');
  const pv = await page.textContent('.class-preview');
  check('Xem trước thông tin lớp trước khi xác nhận', pv.includes('6A1') && pv.includes('Cô Trang'));
  await shot('02c-tham-gia-lop');
  await page.click('button:has-text("Xác nhận tham gia")');
  await page.waitForURL(/ho-so/);
  await page.waitForSelector('.id-card');
  const idc = await page.textContent('.id-card');
  check('Hồ sơ hiện mã TM.HS.001 (không sửa được) và lớp 6A1', idc.includes('TM.HS.001') && idc.includes('Lớp 6A1') && !(await page.$('.id-card input')));
  check('Học sinh đăng ký rồi tham gia lớp bằng mã lớp', true);
  const acct = await page.textContent('.account-btn');
  check('Sau đăng nhập, thẻ 7 thành menu tài khoản', acct.includes('Minh Anh') && !(await page.$('#menu-chinh a.nav-login')));

  // 6. Học Bài 1 đủ các mục, tự đánh giá → hoàn thành
  await go('/tu-hoc/t6-c1-b1');
  await page.waitForSelector('.section-title');
  check('Mục tiêu giáo viên hiển thị cho học sinh', (await page.textContent('.lesson-body')).includes('Nhận biết tập hợp'));
  await page.waitForSelector('.lesson-body mjx-container', { timeout: 15000 }).catch(() => {});
  const katexCount = await page.$$eval('.lesson-body mjx-container, .lesson-body .katex', (e) => e.length);
  check('Công thức (MathJax) hiển thị', katexCount > 0, `${katexCount} công thức ở mục 1`);
  await page.fill('#personal-goal', 'Em viết được tập hợp bằng hai cách');
  await page.click('button:has-text("Lưu mục tiêu")');
  for (const label of ['Kiến thức trọng tâm', 'Ví dụ minh họa', 'Tổng kết bài học']) {
    await page.click(`.lesson-steps button:has-text("${label}")`);
    await page.waitForSelector(`.section-title:has-text("${label}")`);
  }
  await page.click('.lesson-steps button:has-text("Kiến thức trọng tâm")');
  await page.waitForFunction(() => [...document.querySelectorAll('.lesson-body .blk-figure')].every((f) => f.querySelector('img, svg')), null, { timeout: 30000 }).catch(() => {});
  const figs = await page.$$eval('.lesson-body .blk-figure', (fs) => fs.map((f) => { const i = f.querySelector('img'); if (i) return i.naturalWidth; const s = f.querySelector('svg'); return s ? s.getBoundingClientRect().width : 0; }));
  check('Hình vẽ (TikZJax / SVG dựng sẵn) hiển thị', figs.length > 0 && figs.every((w) => w > 0), `${figs.length} hình`);
  const katexErr = await page.$$eval('.katex-error, mjx-merror', (e) => e.map((x) => x.getAttribute('data-mjx-error') || x.textContent));
  check('Không có công thức lỗi trong Bài 1', katexErr.length === 0, katexErr.slice(0, 3).join(' | '));
  await shot('03-bai-hoc-trong-tam');
  await page.click('.lesson-steps button:has-text("Ví dụ minh họa")');
  const solBtns = await page.$$('button:has-text("Xem lời giải")');
  check('Ví dụ ẩn lời giải cho tới khi bấm', solBtns.length > 0, `${solBtns.length} ví dụ`);
  await page.click('.lesson-steps button:has-text("Mở rộng kiến thức")');
  check('Mở rộng kiến thức hiển thị nhãn tự chọn', (await page.textContent('.lesson-body')).includes('không bắt buộc'));
  await page.click('.lesson-steps button:has-text("Tự đánh giá")');
  await page.click('.rating-opt:has-text("Đã hiểu")');
  await page.click('button:has-text("Lưu tự đánh giá")');
  await page.waitForSelector('.next-steps');
  await shot('04-tu-danh-gia');

  // 7. Luyện tập Bài 1 → có lỗi sai rồi kết thúc
  await page.click('button:has-text("Chuyển sang Luyện tập")');
  await page.waitForSelector('.q-card');
  check('Nút Luyện tập mang đúng bài', page.url().includes('bai=t6-c1-b1'));
  await page.click('.q-option >> nth=1');
  await page.click('button:has-text("Kiểm tra")');
  await page.waitForSelector('.feedback');
  const fb = await page.textContent('.feedback h4');
  check('Phản hồi ngay sau khi kiểm tra', /Chính xác|Chưa đúng/.test(fb), fb.trim());
  await shot('05-luyen-tap-phan-hoi');
  await page.click('button:has-text("Kết thúc và xem kết quả")');
  await page.waitForSelector('.result-line');
  check('Lưu lượt luyện tập vào hồ sơ', (await page.textContent('.panel')).includes('Đã lưu vào Hồ sơ'));

  // 8. Kiểm tra giữa kì: không lộ đáp án, nộp bài
  await go('/kiem-tra/gk1-a');
  await page.click('button:has-text("Bắt đầu làm bài")');
  await page.waitForSelector('.test-bar');
  const leaked = await page.$$('.verdict, .solution');
  check('Không hiện đáp án/lời giải khi đang làm', leaked.length === 0);
  await page.click('.tutor-fab');
  check('Gia sư khóa trong giờ kiểm tra', (await page.textContent('.tutor-panel')).includes('tạm nghỉ'));
  await page.click('.tutor-panel button:has-text("Đóng")');
  await page.click('#cau-0 .q-option >> nth=1');
  await page.fill('#cau-12 textarea', 'Chu vi 26 cm, diện tích 40 cm2');
  await page.waitForSelector('.test-bar:has-text("Đã lưu bài làm")');
  await shot('06-kiem-tra-dang-lam');
  await page.reload();
  await page.click('button:has-text("Làm tiếp bài đang dở")');
  await page.waitForSelector('#cau-12 textarea');
  check('Khôi phục bài làm dở sau khi tải lại trang', (await page.inputValue('#cau-12 textarea')).includes('Chu vi 26'));
  await page.click('button:has-text("Nộp bài")');
  await page.click('button:has-text("Vẫn nộp bài")');
  await page.waitForURL(/ket-qua/);
  await page.waitForSelector('.result-score');
  check('Nộp bài và chấm phần khách quan', true, (await page.textContent('.result-score')).trim());
  await page.click('.review-item:has(.ma-readonly) button:has-text("Đúng một phần")');
  await page.waitForTimeout(300);
  await shot('07-kiem-tra-ket-qua');

  // 9. Trò chơi (kiểm thử chi tiết ở run-e2e-game.mjs)
  await go('/tro-choi/ruong-bi-mat?chuong=chuong-1');
  await page.waitForSelector('.chest-setup');
  await page.click('button:has-text("Mở rương")');
  await page.waitForSelector('.chest-stage');
  await page.click('button:has-text("Đoán từ khóa")');
  await page.fill('#guess-input', 'khong phai');
  await page.click('.guess-form button:has-text("Đoán")');
  await page.waitForSelector('.guess-msg');
  check('Trò chơi Cái rương bí mật mở được từ chương học', (await page.textContent('.guess-msg')).includes('còn 2 lượt'));
  await shot('08-tro-choi');

  // 10. Hồ sơ: nhật ký + mục tiêu
  await go('/ho-so?tab=nhat-ky');
  await page.fill('#j-learned', 'Em biết dùng kí hiệu thuộc và không thuộc.');
  await page.fill('#j-diff', 'Hay nhầm dấu chấm phẩy.');
  await page.click('button:has-text("Lưu nhật ký")');
  await page.waitForSelector('.journal');
  await go('/ho-so?tab=muc-tieu');
  await page.fill('#g-text', 'Học xong Bài 1 và Bài 2, làm đúng 4/5 câu luyện tập.');
  await page.check('.lesson-picks input >> nth=0');
  await page.click('button:has-text("Lưu mục tiêu")');
  await page.waitForSelector('.goal');
  await go('/ho-so?tab=tong-quan');
  await page.waitForSelector('.tabs');
  check('Hồ sơ ghi nhận hoàn thành bài và minh chứng tự học', (await page.textContent('[role=tabpanel]')).includes('Đã hoàn thành 1/'));
  await shot('09-ho-so-tong-quan');
  await go('/ho-so?tab=thanh-tich');
  await page.waitForSelector('.badges');
  const earned = await page.$$eval('.badge.earned', (e) => e.length);
  check('Huy hiệu tính từ dữ liệu thật', earned >= 1, `${earned} huy hiệu`);

  // 11. Học sinh không vào được khu quản trị
  await go('/quan-tri');
  check('Học sinh bị chặn khỏi khu giáo viên', (await page.textContent('main')).includes('dành cho giáo viên'));

  // 12. Giáo viên xem báo cáo
  await page.click('.account-btn');
  await page.click('button:has-text("Đăng xuất")');
  await go('/dang-nhap');
  await page.fill('#l-user', 'co.trang');
  await page.fill('#l-pass', 'matkhau123');
  await page.click('form button:has-text("Đăng nhập")');
  await page.waitForURL(/quan-tri/);
  await go('/quan-tri/bao-cao');
  await page.waitForSelector('table.data');
  const rep = await page.textContent('main');
  check('Báo cáo lớp hiển thị học sinh (ẩn danh mặc định)', rep.includes('HS01'));
  await shot('10-bao-cao-lop');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('button:has-text("Tải CSV")')]);
  const csvPath = path.join(OUT, 'bao-cao.csv');
  await dl.saveAs(csvPath);
  check('Xuất CSV báo cáo', fs.readFileSync(csvPath, 'utf8').includes('HS01'));
  await go('/quan-tri/cau-hoi/t6-c1-on-tap-c1');
  await page.waitForSelector('.question-preview');
  await shot('11-sua-cau-hoi');

  // 13. Điện thoại 360px
  const m = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const mp = await m.newPage();
  mp.on('pageerror', (e) => errors.push(e.message));
  for (const [h, n] of [['/', '12-mobile-trang-chu'], ['/tu-hoc/t6-c2-b9?muc=trong-tam', '13-mobile-bai-hoc'], ['/luyen-tap/lam?bo=luyen-chuong-2', '14-mobile-luyen-tap'], ['/tro-choi/ruong-bi-mat?chuong=chuong-2', '15-mobile-tro-choi']]) {
    await mp.goto(BASE + '#' + h);
    await mp.waitForTimeout(700);
    const overflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(`Không tràn ngang ở 360px: ${h}`, overflow <= 1, `lệch ${overflow}px`);
    await mp.screenshot({ path: path.join(OUT, n + '.png'), fullPage: false });
  }
  await mp.goto(BASE + '#/');
  await mp.click('.menu-toggle');
  await mp.waitForTimeout(200);
  await mp.screenshot({ path: path.join(OUT, '16-mobile-menu.png') });

  // 14. Rà toàn bộ bài học: không có công thức lỗi
  let bad = [];
  for (const id of ['t6-c1-b1','t6-c1-b2','t6-c1-b3','t6-c1-b4','t6-c1-b5','t6-c1-b6','t6-c1-b7','t6-c1-on-tap','t6-c2-b8','t6-c2-b9','t6-c2-b10','t6-c2-b11','t6-c2-b12','t6-c2-on-tap','t6-c4-b18','t6-c4-b19','t6-c4-b20']) {
    for (const s of ['trong-tam', 'vi-du', 'tong-ket']) {
      await mp.goto(BASE + `#/tu-hoc/${id}?muc=${s}`);
      await mp.waitForSelector('.section-title');
      const e = await mp.$$eval('.katex-error', (x) => x.map((y) => y.getAttribute('title') || y.textContent));
      if (e.length) bad.push(`${id}/${s}: ${e[0]}`);
    }
  }
  check('Toàn bộ 17 bài: không có công thức lỗi', bad.length === 0, bad.slice(0, 5).join(' || '));
  check('Không có lỗi JavaScript trên trang', errors.length === 0, errors.slice(0, 3).join(' | '));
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
