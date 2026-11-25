// Kiểm thử đầu-cuối mô hình tài khoản mới:
// Đăng ký → Cấp mã TM.HS → Tạo hồ sơ → Tự học → Lưu kết quả → Cập nhật hồ sơ → Tham gia/chuyển lớp,
// đăng ký đồng thời (2 thẻ), đăng nhập lại, khôi phục tài khoản, chặn truy cập trái phép, chuyển đổi dữ liệu cũ.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-accounts';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4183;
const BASE = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((r) => setTimeout(r, 2500));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' – ' + detail : ''}`); };
const errors = [];
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'vi-VN' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  const go = (p, h) => p.goto(BASE + '#' + h);
  const shot = (n, p = page) => p.screenshot({ path: path.join(OUT, n + '.png'), fullPage: true });
  const logout = async (p = page) => { await p.click('.account-btn'); await p.click('button:has-text("Đăng xuất")'); await p.waitForSelector('.nav-login'); };
  const login = async (u, pw, p = page) => {
    await go(p, '/dang-nhap'); await p.fill('#l-user', u); await p.fill('#l-pass', pw);
    await p.click('form button:has-text("Đăng nhập")'); await p.waitForSelector('.account-btn');
  };
  const fillRegister = async (p, name, user) => {
    await go(p, '/dang-ky'); await p.waitForSelector('#r-name');
    await p.fill('#r-name', name); await p.fill('#r-user', user); await p.fill('#r-pass', 'hocsinh1'); await p.fill('#r-again', 'hocsinh1');
    await p.check('#r-consent');
  };

  // 0. Quản trị + lớp X; giáo viên B + lớp Y
  await go(page, '/thiet-lap');
  await page.fill('#s-name', 'Cô Trang'); await page.fill('#s-user', 'co.trang'); await page.fill('#s-pass', 'matkhau123'); await page.fill('#s-again', 'matkhau123');
  await page.click('button:has-text("Tạo tài khoản quản trị")');
  await page.waitForSelector('#c-name');
  await page.fill('#c-name', '6A1'); await page.click('button:has-text("Tạo lớp")');
  await page.waitForSelector('.join-code .code-word');
  const codeX = (await page.textContent('.join-code .code-word')).trim();
  await go(page, '/quan-tri/nguoi-dung');
  await page.fill('#t-name', 'Thầy Bình'); await page.fill('#t-user', 'thay.binh'); await page.fill('#t-pass', 'matkhau123');
  await page.click('form button:has-text("Tạo tài khoản")');
  await page.waitForSelector('td:has-text("Thầy Bình")');
  const usersText = await page.textContent('main');
  check('Trang quản trị: giáo viên chỉ do quản trị viên cấp, không qua mã công khai', usersText.includes('KHÔNG cấp qua mã công khai'));
  await logout();
  await login('thay.binh', 'matkhau123');
  await go(page, '/quan-tri/lop-hoc');
  await page.fill('#c-name', '6A2'); await page.click('button:has-text("Tạo lớp")');
  await page.waitForSelector('.join-code .code-word');
  const codeY = (await page.textContent('.join-code .code-word')).trim();
  await logout();

  // 1. Đăng ký đồng thời từ 2 thẻ cùng trình duyệt
  const p2 = await ctx.newPage();
  await fillRegister(page, 'Lan', 'hs.lan');
  await fillRegister(p2, 'Huệ', 'hs.hue');
  await Promise.all([page.click('button:has-text("Tạo tài khoản")'), p2.click('button:has-text("Tạo tài khoản")')]);
  await Promise.all([page.waitForURL(/chao-mung/), p2.waitForURL(/chao-mung/)]);
  await p2.close();
  await page.reload();
  await logout();
  await login('co.trang', 'matkhau123');
  await go(page, '/quan-tri/nguoi-dung');
  await page.waitForSelector('td:has-text("Lan")');
  const codes = await page.$$eval('table.data tbody tr', (rows) => rows.map((r) => r.querySelector('td code')?.textContent?.trim()).filter((c) => c && c.startsWith('TM.')));
  check('Đăng ký đồng thời 2 thẻ: đủ 2 tài khoản, 2 mã khác nhau', codes.length === 2 && new Set(codes).size === 2 && codes.every((c) => /^TM\.HS\.00[12]$/.test(c)), codes.join(', '));
  await logout();

  // 2. Học sinh chính: đăng ký không mã lớp → thẻ chào mừng
  await fillRegister(page, 'Minh Anh', 'minhanh');
  await page.click('.seg button:has-text("Lớp 7")');
  await page.click('button:has-text("Tạo tài khoản")');
  await page.waitForURL(/chao-mung/);
  await page.waitForSelector('.welcome-card');
  const wc = await page.textContent('.welcome-card');
  const myCode = wc.match(/TM\.HS\.\d{3,}/)?.[0];
  check('Cấp mã TM.HS.003 cho học sinh thứ ba', myCode === 'TM.HS.003', myCode);
  const recovery = (await page.textContent('.recovery-box .code-word')).trim();
  await shot('a01-chao-mung');

  // 3. Tự học ngay → kết quả tự cập nhật hồ sơ
  await page.click('.wc-actions a:has-text("Bắt đầu tự học")');
  await page.waitForURL(/tu-hoc/);
  await go(page, '/tu-hoc/t6-c1-b1?muc=muc-tieu');
  await page.waitForSelector('.section-title');
  await go(page, '/ho-so?tab=tong-quan');
  await page.waitForSelector('.id-card');
  const ov = await page.textContent('main');
  check('Hồ sơ tự tạo, tự cập nhật sau khi học (không nhập lại)', ov.includes('Tập hợp') && ov.includes(myCode) && ov.includes('Khối 7') && ov.includes('Đang tự học'));
  check('Hồ sơ không có ô sửa mã học sinh', !(await page.$('.id-card input')));
  await shot('a02-ho-so');

  // 4. Thông tin cá nhân: ảnh đại diện, khối lớp; mã chỉ đọc
  await go(page, '/ho-so?tab=thong-tin');
  await page.waitForSelector('.avatar-picker');
  await page.click('.avatar-picker button[aria-label="Hình chóp"]');
  await page.click('button:has-text("Lưu thông tin")');
  await page.waitForSelector('.toast:has-text("Đã lưu thông tin")');
  const info = await page.textContent('.info-list');
  check('Thông tin: mã do hệ thống cấp, không sửa được', info.includes(myCode) && info.includes('không sửa được'));

  // 5. Đăng nhập lại: mã giữ nguyên
  await logout();
  await login('minhanh', 'hocsinh1');
  check('Đăng nhập lại: menu tài khoản hiện mã học sinh', (await (async () => { await page.click('.account-btn'); return page.textContent('.account-menu'); })()).includes(myCode));
  await page.keyboard.press('Escape');

  // 6. Tham gia lớp X rồi chuyển sang lớp Y
  await go(page, '/tham-gia-lop');
  await page.fill('#j-code', codeX); await page.click('button:has-text("Kiểm tra mã lớp")');
  await page.waitForSelector('.class-preview');
  await page.click('button:has-text("Xác nhận tham gia")');
  await page.waitForURL(/ho-so/);
  await go(page, '/tham-gia-lop');
  await page.fill('#j-code', codeY); await page.click('button:has-text("Kiểm tra mã lớp")');
  await page.waitForSelector('.class-preview');
  const warn = await page.textContent('.class-preview');
  check('Chuyển lớp: cảnh báo rõ, giữ mã và kết quả', warn.includes('chuyển') && warn.includes('mã học sinh và kết quả học tập giữ nguyên'));
  await shot('a03-chuyen-lop');
  await page.click('button:has-text("Xác nhận tham gia")');
  await page.waitForURL(/ho-so/);
  await go(page, '/ho-so?tab=thong-tin');
  await page.waitForSelector('.class-history');
  const hist = await page.$$eval('.class-history li', (l) => l.map((x) => x.textContent));
  check('Lịch sử lớp: 6A2 (đang học), 6A1 (đã rời)', hist.length === 2 && hist[0].includes('6A2') && hist[0].includes('Đang học') && hist[1].includes('6A1'));
  await go(page, '/ho-so?tab=tong-quan');
  await page.waitForSelector('.id-card');
  check('Sau chuyển lớp: mã và kết quả học tập giữ nguyên', (await page.textContent('main')).includes(myCode) && (await page.textContent('main')).includes('Tập hợp'));
  await logout();

  // 7. Phân quyền theo lớp
  await login('thay.binh', 'matkhau123');
  await go(page, '/quan-tri/lop-hoc');
  await page.waitForSelector(`td:has-text("${myCode}")`);
  const href = await page.getAttribute(`tr:has-text("${myCode}") a`, 'href');
  check('Giáo viên lớp mới thấy học sinh kèm mã', !!href);
  await logout();
  await login('co.trang', 'matkhau123');
  await go(page, '/quan-tri/lop-hoc');
  await page.waitForSelector('.class-head');
  // quản trị viên thấy mọi lớp: kiểm tra riêng khung lớp 6A1
  const old = await page.textContent('section.panel:has(h2:has-text("6A1"))');
  check('Lớp cũ (6A1) không còn học sinh đã chuyển', !old.includes(myCode));
  await logout();
  await login('hs.lan', 'hocsinh1');
  await page.goto(BASE + href);
  await page.waitForTimeout(600);
  const tamper = await page.textContent('main');
  check('Học sinh khác đổi định danh trên URL không xem được hồ sơ', !tamper.includes('Minh Anh') && !tamper.includes(myCode));
  await logout();

  // 8. Khôi phục tài khoản bằng mã khôi phục
  await go(page, '/quen-mat-khau');
  await page.fill('#f-user', 'minhanh'); await page.fill('#f-code', 'AAAA-BBBB-CCCC'); await page.fill('#f-pass', 'matkhaumoi'); await page.fill('#f-again', 'matkhaumoi');
  await page.click('button:has-text("Đặt mật khẩu mới")');
  await page.waitForSelector('.alert-error');
  check('Mã khôi phục sai bị từ chối', (await page.textContent('.alert-error')).includes('chưa đúng'));
  await page.fill('#f-code', recovery.toLowerCase());
  await page.click('button:has-text("Đặt mật khẩu mới")');
  await page.waitForSelector('.recovery-box');
  const newRecovery = (await page.textContent('.recovery-box .code-word')).trim();
  check('Khôi phục thành công, cấp mã khôi phục mới', newRecovery !== recovery);
  await shot('a04-khoi-phuc');
  await go(page, '/dang-nhap'); await page.fill('#l-user', 'minhanh'); await page.fill('#l-pass', 'hocsinh1'); await page.click('form button:has-text("Đăng nhập")');
  await page.waitForSelector('.alert-error');
  check('Mật khẩu cũ hết hiệu lực', true);
  await login('minhanh', 'matkhaumoi');
  check('Đăng nhập bằng mật khẩu mới, mã học sinh giữ nguyên', (await (async () => { await go(page, '/ho-so'); await page.waitForSelector('.id-card'); return page.textContent('.id-card'); })()).includes(myCode));
  await logout();

  // 9. Chuyển đổi dữ liệu cũ (schema 1) ngay trong trình duyệt
  const before = await page.evaluate(() => localStorage.getItem('tmath.v1.db'));
  const beforeDb = JSON.parse(before);
  const counts = (db) => ({ users: db.users.length, progress: db.progress.length, attempts: db.attempts.length, journals: db.journals.length });
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('tmath.v1.db'));
    db.schema = 1;
    for (const k of ['counters', 'registrations', 'failures', 'migrations']) delete db[k];
    for (const u of db.users) for (const k of ['studentCode', 'grade', 'avatar', 'classHistory', 'consentAt', 'recoveryHash', 'recoverySalt']) delete u[k];
    localStorage.setItem('tmath.v1.db', JSON.stringify(db));
  });
  const oldRaw = await page.evaluate(() => localStorage.getItem('tmath.v1.db'));
  await page.reload();
  await login('co.trang', 'matkhau123');
  await go(page, '/quan-tri/nguoi-dung');
  await page.waitForSelector('td:has-text("Minh Anh")');
  const after = JSON.parse(await page.evaluate(() => localStorage.getItem('tmath.v1.db')));
  const sameCodes = beforeDb.users.every((u) => after.users.find((x) => x.id === u.id)?.studentCode === u.studentCode);
  check('Chuyển đổi: mã cấp lại theo ngày tạo trùng mã cũ, không trùng/không mất', sameCodes);
  check('Chuyển đổi: không mất tài khoản, tiến độ, bài làm, nhật ký', JSON.stringify(counts(after)) === JSON.stringify(counts(beforeDb)), JSON.stringify(counts(after)));
  const mig = after.migrations?.[0];
  check('Chuyển đổi: có bản sao lưu dữ liệu cũ nguyên vẹn', !!mig?.backupKey && (await page.evaluate((k) => localStorage.getItem(k), mig.backupKey)) === oldRaw);
  check('Trang quản trị báo cáo chuyển đổi', (await page.textContent('main')).includes('chuyển đổi dữ liệu 1 → 2'));
  await shot('a05-quan-tri-du-lieu');
  await logout();

  // 10. Điện thoại
  const m = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const mp = await m.newPage();
  mp.on('pageerror', (e) => errors.push(e.message));
  await fillRegister(mp, 'Bảo', 'hs.bao');
  await mp.screenshot({ path: path.join(OUT, 'a06-mobile-dang-ky.png'), fullPage: true });
  await mp.click('button:has-text("Tạo tài khoản")');
  await mp.waitForURL(/chao-mung/);
  await mp.waitForSelector('.welcome-card');
  const ow = await mp.evaluate(() => document.documentElement.scrollWidth);
  check('Điện thoại 360px: thẻ chào mừng không tràn ngang', ow <= 360, String(ow));
  await mp.screenshot({ path: path.join(OUT, 'a07-mobile-chao-mung.png'), fullPage: true });
  await mp.goto(BASE + '#/ho-so?tab=thong-tin');
  await mp.waitForSelector('.id-card');
  check('Điện thoại 360px: hồ sơ không tràn ngang', (await mp.evaluate(() => document.documentElement.scrollWidth)) <= 360);
  await mp.screenshot({ path: path.join(OUT, 'a08-mobile-ho-so.png'), fullPage: true });
  await m.close();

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
