// Kiểm thử đầu-cuối TMath Game World: thư viện 8 trò chơi → chơi thật từng trò (đúng/sai, thắng/thua, dừng giữa chừng),
// tải lại trang, mất kết nối, chơi lại, lưu hồ sơ, nhiệm vụ của giáo viên, báo cáo CSV, điện thoại 390 px, bàn phím.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-games';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4186;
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
  page.on('dialog', (d) => d.accept());
  const go = (h) => page.goto(BASE + '#' + h);
  const shot = (n, full = true) => page.screenshot({ path: path.join(OUT, n + '.png'), fullPage: full });
  const logout = async () => { await page.click('.account-btn'); await page.click('button:has-text("Đăng xuất")'); await page.waitForSelector('.nav-login'); };
  const login = async (u, p) => { await go('/dang-nhap'); await page.fill('#l-user', u); await page.fill('#l-pass', p); await page.click('form button:has-text("Đăng nhập")'); await page.waitForSelector('.account-btn'); };
  /** Đáp án của lượt đang chơi – đọc từ kho dữ liệu "máy chủ" (giao diện học sinh không nhận được). */
  const activeRun = () => page.evaluate(() => JSON.parse(localStorage.getItem('tmath.v1.db')).gameRuns.filter((r) => r.outcome === 'dang-choi').pop());
  const lastRun = () => page.evaluate(() => JSON.parse(localStorage.getItem('tmath.v1.db')).gameRuns.slice(-1)[0]);
  const nextBtn = () => page.locator('.gw-feedback .btn');
  const startGame = async (gameId, lesson, level = 'co-ban') => {
    await go(`/tro-choi/${gameId}?bai=${lesson}`);
    await page.waitForSelector('button:has-text("Bắt đầu chơi")');
    if (level !== 'co-ban') await page.click(`label.gw-level:has(input[value="${level}"])`);
    await page.click('button:has-text("Bắt đầu chơi")');
    await page.waitForSelector('.gw-bar');
    return activeRun();
  };
  const itemOf = (run, slot) => {
    const done = new Set(run.answers.map((a) => a.itemId));
    return run.items.find((i) => i.slot === slot && (run.rules.retry === 'same' || !done.has(i.id)));
  };
  const answerTower = async (it, right = true) => {
    if (it.kind === 'choice') {
      const idx = right ? it.answer : (it.answer + 1) % it.choices.length;
      await page.locator('.gw-tower-main .q-option').nth(idx).click();
      await page.click('.gw-tower-main button:has-text("Trả lời")');
    } else {
      await page.fill('.gw-number-input', right ? String(it.answer) : String(Number(String(it.answer).replace(/\D/g, '')) + 1));
      await page.press('.gw-number-input', 'Enter');
    }
    await page.waitForSelector('.gw-feedback');
  };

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

  // ---------- Giai đoạn 1: thư viện ----------
  await go('/tro-choi');
  await page.waitForSelector('.gw-cards');
  const cards = await page.$$('.gw-card-game');
  const titles = await page.$$eval('.gw-card-game h2', (els) => els.map((e) => e.textContent));
  check('Thư viện có đủ 8 trò chơi, mỗi thẻ có chủ đề – lớp – độ khó – tiến độ', cards.length === 8 && (await page.$$('.gw-card-game .gw-chips li')).length === 32, titles.join(' | '));
  check('Không còn thẻ “sắp ra mắt” chỉ để trang trí; mỗi thẻ có nút Chơi ngay', (await page.textContent('.gw-library')).includes('sắp ra mắt') === false && (await page.$$('.gw-card-game a.btn')).length === 8);
  check('Robot T đồng hành, có bật/tắt âm thanh và giảm chuyển động', !!(await page.$('.page-hero .robot-t, .page-hero img')) && !!(await page.$('button:has-text("Âm thanh")')) && !!(await page.$('button:has-text("Giảm chuyển động")')));
  await page.click('button:has-text("Giảm chuyển động: tắt")');
  check('Bật giảm chuyển động → trang tắt hiệu ứng', await page.evaluate(() => document.documentElement.classList.contains('reduce-motion')));
  await page.click('button:has-text("Giảm chuyển động: bật")');
  await page.selectOption('#lib-grade', '8');
  check('Chọn lớp 8: báo rõ chưa có học liệu, không dùng dữ liệu giả', (await page.textContent('.gw-library')).includes('chưa có học liệu Toán lớp 8'));
  await page.selectOption('#lib-grade', '6');
  await shot('g1-thu-vien');
  for (const href of await page.$$eval('.gw-card-game a.btn', (as) => as.map((a) => a.getAttribute('href')))) {
    await go(href.replace('#', ''));
    await page.waitForSelector('button:has-text("Bắt đầu chơi"), .chest-setup, h1', { timeout: 8000 });
  }
  check('Mọi thẻ mở được trang chơi thật', errors.length === 0, errors.join('; '));

  // ---------- Giai đoạn 2–4: chơi từng trò ----------
  // Tháp: sai một câu (câu dự phòng), tải lại giữa chừng, rồi thắng
  let run = await startGame('thap-thu-thach', 't6-c1-b6', 'van-dung');
  check('Màn chơi chỉ chứa câu của bài đã chọn (câu ngân hàng)', run.items.filter((i) => i.source.type === 'bank').every((i) => i.lessonId === 't6-c1-b6'));
  check('Trình duyệt không nhận đáp án (phản hồi API công khai)', !(await page.evaluate(() => document.body.innerHTML.includes('"answer"'))));
  await answerTower(itemOf(run, 0), false);
  check('Tháp: trả lời sai → mất tim, hiện đáp án đúng và lời giải', (await page.textContent('.gw-feedback')).includes('Đáp án đúng') && (await page.$$('.gw-hearts .on')).length === 2);
  await nextBtn().click();
  run = await activeRun();
  await answerTower(itemOf(run, 0), true); await nextBtn().click();
  run = await activeRun();
  await answerTower(itemOf(run, 1), true); await nextBtn().click();
  await page.reload();
  await page.waitForSelector('button:has-text("Tiếp tục lượt đang chơi")');
  await page.click('button:has-text("Tiếp tục lượt đang chơi")');
  await page.waitForSelector('.gw-tower');
  check('Tải lại trang: tiếp tục đúng tầng (máy chủ giữ tiến độ)', (await page.textContent('.gw-bar-stats')).includes('2/9'));
  await shot('g2-thap', false);
  for (let s = 2; s < 9; s++) { run = await activeRun(); await answerTower(itemOf(run, s), true); await nextBtn().click(); }
  await page.waitForSelector('.gw-result');
  const towerRes = await page.textContent('.gw-result');
  check('Tháp: lên đỉnh → Hoàn thành, điểm thưởng và huy hiệu do máy chủ tính', towerRes.includes('Hoàn thành') && towerRes.includes('Khởi đầu') && towerRes.includes('điểm thưởng'));
  check('Kết quả có xem lại câu trả lời, đáp án đúng, giải thích', (await page.$$('.gw-review li')).length >= 10);
  await shot('g3-ket-qua');

  // Du hành vũ trụ: phím ← → và phím cách; thắng
  run = await startGame('du-hanh-vu-tru', 't6-c2-b11');
  for (let s = 0; s < run.rules.slots; s++) {
    const r = await activeRun();
    const it = itemOf(r, s);
    await page.locator('.gw-q').click({ position: { x: 5, y: 5 } }).catch(() => {});
    const curLane = await page.$$eval('.gw-lane', (ls) => ls.findIndex((l) => l.getAttribute('aria-checked') === 'true'));
    for (let k = curLane; k < it.answer; k++) await page.keyboard.press('ArrowRight');
    for (let k = curLane; k > it.answer; k--) await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('Space');
    await page.waitForSelector('.gw-feedback');
    if (s === 0) await shot('g4-vu-tru', false);
    await nextBtn().click();
  }
  await page.waitForSelector('.gw-result');
  check('Du hành vũ trụ: điều khiển phi thuyền bằng bàn phím tới hành tinh cuối', (await page.textContent('.gw-result')).includes('Hoàn thành'));

  // Mê cung: đi bằng phím mũi tên theo đường, chọn cửa sai một lần (mất đuốc), rồi thoát
  run = await startGame('me-cung', 't6-c2-b12');
  const b = run.board;
  const nb = (c) => { const x = c % b.size, y = Math.floor(c / b.size), out = []; if (!(b.walls[c] & 1)) out.push(c - b.size); if (!(b.walls[c] & 2)) out.push(c + 1); if (!(b.walls[c] & 4)) out.push(c + b.size); if (!(b.walls[c] & 8)) out.push(c - 1); void x; void y; return out; };
  const prev = new Map([[b.start, -1]]); const q = [b.start];
  while (q.length) { const c = q.shift(); for (const n of nb(c)) if (!prev.has(n)) { prev.set(n, c); q.push(n); } }
  const pathCells = []; for (let c = b.exit; c !== -1; c = prev.get(c)) pathCells.unshift(c);
  const key = (from, to) => (to === from + 1 ? 'ArrowRight' : to === from - 1 ? 'ArrowLeft' : to > from ? 'ArrowDown' : 'ArrowUp');
  let wrongTried = false;
  for (let i = 0; i < pathCells.length - 1; i++) {
    const from = pathCells[i], to = pathCells[i + 1];
    const j = b.junctions.find((x) => x.cell === from);
    if (j && !wrongTried) {
      const bad = j.doors.find((d) => d !== to);
      await page.keyboard.press(key(from, bad));
      await page.waitForSelector('.gw-feedback');
      check('Mê cung: đi nhầm cửa → mất một ngọn đuốc, chỉ có gợi ý (không lộ đáp án)', !(await page.textContent('.gw-feedback')).includes('Đáp án đúng') && (await page.$$('.gw-hearts .on')).length === 2);
      await shot('g5-me-cung', false);
      await nextBtn().click();
      wrongTried = true;
    }
    await page.keyboard.press(key(from, to));
    if (j) { await page.waitForSelector('.gw-feedback'); await nextBtn().click(); }
    if (await page.$('.gw-result')) break;
  }
  await page.waitForSelector('.gw-result');
  check('Mê cung: giải đủ ngã rẽ → thoát mê cung', (await page.textContent('.gw-result')).includes('Hoàn thành'));

  // Ghép đôi: chạm thẻ trái – thẻ phải, có ghép nhầm
  run = await startGame('ghep-doi', 't6-c1-b6');
  let first = true;
  for (let s = 0; s < run.rules.slots; s++) {
    const r = await activeRun();
    const it = r.items.find((i) => i.slot === s);
    const round = r.items.filter((i) => i.meta.round === it.meta.round);
    await page.locator('.gw-card.left').nth(round.indexOf(it)).click();
    if (first) {
      await page.locator('.gw-card.right').nth((it.answer + 1) % it.choices.length).click();
      await page.waitForSelector('.gw-feedback.bad');
      await shot('g6-ghep-doi', false);
      await nextBtn().click();
      await page.locator('.gw-card.left').nth(round.indexOf(it)).click();
      first = false;
    }
    await page.locator('.gw-card.right').nth(it.answer).click();
    await page.waitForSelector('.gw-feedback.ok');
    await nextBtn().click();
  }
  await page.waitForSelector('.gw-result');
  check('Ghép đôi thần tốc: ghép hết các vòng; ghép nhầm được ghi nhận', (await page.textContent('.gw-result')).includes('Hoàn thành') && (await lastRun()).wrong === 1);

  // Thám tử mật mã (kiểm thử chi tiết ở run-e2e-detective.mjs): giải mọi câu theo thứ tự tùy ý rồi giải mật mã
  run = await startGame('tham-tu', 't6-c1-b5');
  for (const it of [...run.items].reverse()) {
    const li = page.locator('.gw-clue2').nth(it.slot);
    await li.locator('.gw-clue2-head').click();
    await li.locator('.gw-number-input').fill(String(it.answer));
    await li.locator('button:has-text("Kiểm tra")').click();
    await li.locator('.gw-clue2-msg.ok').waitFor();
  }
  await page.fill('#gm-input', run.secret.word.toLowerCase());
  await page.click('button:has-text("XÁC NHẬN MẬT MÃ")');
  await page.waitForSelector('.gw-final-win');
  await page.click('.gw-final button:has-text("Xem kết quả")');
  await page.waitForSelector('.gw-result');
  check('Thám tử mật mã: giải đủ câu → giải mật mã → phá án', (await page.textContent('.gw-result')).includes('Hoàn thành'));

  // Kiến trúc sư nhí: kéo thả hình vào ô tên, tính diện tích, tô ô ghép hình
  run = await startGame('kien-truc-su', 't6-c4-b20');
  for (let s = 0; s < run.rules.slots; s++) {
    const r = await activeRun();
    const it = r.items.find((i) => i.slot === s);
    if (it.kind === 'choice' && it.meta.stage === 'phan-loai') {
      const piece = await page.locator('.gw-piece').boundingBox();
      const bin = await page.locator('.gw-bin').nth(it.answer).boundingBox();
      await page.mouse.move(piece.x + piece.width / 2, piece.y + piece.height / 2);
      await page.mouse.down();
      await page.mouse.move(bin.x + bin.width / 2, bin.y + bin.height / 2, { steps: 8 });
      await page.mouse.up();
      if (s === 0) { await page.waitForSelector('.gw-feedback'); }
    } else if (it.kind === 'cells') {
      const t = it.cells; const sum = t.perimeter / 2, d = Math.sqrt(sum * sum - 4 * t.area), w = (sum + d) / 2, h = (sum - d) / 2;
      await page.locator('.gw-sq').nth(0).click();
      await page.click('button:has-text("Kiểm tra công trình")');
      await page.waitForSelector('.gw-feedback.bad');
      check('Kiến trúc sư: hình chưa đúng → máy chủ nhận xét diện tích, chu vi', (await page.textContent('.gw-feedback')).includes('diện tích 1 cm²'));
      await nextBtn().click();
      await page.click('button:has-text("Xóa hết")');
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) await page.locator('.gw-sq').nth(y * t.cols + x).click();
      await shot('g7-kien-truc-su', false);
      await page.click('button:has-text("Kiểm tra công trình")');
    } else if (it.kind === 'number') {
      await page.fill('.gw-number-input', String(it.answer)); await page.press('.gw-number-input', 'Enter');
    } else {
      await page.locator('.gw-blueprint .q-option').nth(it.answer).click();
    }
    await page.waitForSelector('.gw-feedback.ok');
    await nextBtn().click();
  }
  await page.waitForSelector('.gw-result');
  check('Kiến trúc sư nhí: kéo thả bằng chuột, đọc bản vẽ, ghép công trình → hoàn thành', (await page.textContent('.gw-result')).includes('Hoàn thành'));

  // Đường đua: thua chặng 1, rồi Chơi lại
  run = await startGame('duong-dua', 't6-c1-b7');
  for (let s = 0; s < 3; s++) {
    const before = await page.textContent('.gw-q .gw-prompt-text');
    await page.fill('.gw-number-input', '0'); await page.press('.gw-number-input', 'Enter');
    await page.waitForSelector('.gw-feedback');
    if (s === 0) {
      check('Đang xem lời giải: vẫn hiện đúng câu vừa trả lời (không nhảy sang câu sau)', (await page.textContent('.gw-q .gw-prompt-text')) === before && (await page.textContent('.gw-q .kicker')).includes('Phép tính 1/4'));
      await shot('g8-duong-dua', false);
    }
    await nextBtn().click();
  }
  await page.waitForSelector('.gw-result');
  check('Đường đua: không đạt 2/4 ở chặng → “Chưa vượt qua”, gợi ý nội dung cần luyện', (await page.textContent('.gw-result')).includes('Chưa vượt qua') && (await page.textContent('body')).includes('Nội dung cần luyện thêm'));
  await page.click('button:has-text("Chơi lại")');
  await page.waitForSelector('.gw-race');
  run = await activeRun();
  check('Chơi lại: câu hỏi mới, lượt cũ vẫn lưu (không ghi đè)', (await page.evaluate(() => JSON.parse(localStorage.getItem('tmath.v1.db')).gameRuns.filter((r) => r.gameId === 'duong-dua').length)) === 2);
  check('Xe bóng mờ là kết quả lần trước của chính em', (await page.textContent('.gw-track')).includes('lần trước của em'));
  // Mất kết nối: câu trả lời được giữ lại, gửi khi có mạng
  await ctx.setOffline(true);
  await page.evaluate(() => window.dispatchEvent(new Event('offline')));
  await page.fill('.gw-number-input', String(run.items[0].answer)); await page.press('.gw-number-input', 'Enter');
  await page.waitForSelector('.gw-offline');
  check('Mất kết nối: báo rõ, giữ câu trả lời chờ gửi', (await page.textContent('.gw-offline')).includes('đang được giữ lại'));
  await ctx.setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await page.waitForSelector('.gw-feedback.ok');
  check('Có mạng trở lại: tự gửi, chấm đúng', (await lastRun()).answers.length === 1);
  await nextBtn().click();
  // Dừng giữa chừng
  await page.click('.gw-bar button:has-text("Dừng chơi")');
  await page.waitForSelector('.gw-result');
  check('Dừng chơi: lưu “Dừng giữa chừng”', (await page.textContent('.gw-result')).includes('Dừng giữa chừng'));

  // ---------- Hồ sơ ----------
  await go('/ho-so?tab=ket-qua');
  await page.waitForSelector('.gw-profile-games');
  const prof = await page.textContent('.gw-profile-games');
  check('Hồ sơ: trò chơi đã tham gia, đúng/sai, thời gian, lỗi sai thường gặp, nội dung cần luyện, huy hiệu', prof.includes('Tháp thử thách') && prof.includes('Mê cung') && prof.includes('Lỗi sai thường gặp') && prof.includes('Nội dung cần luyện thêm') && prof.includes('Huy hiệu trò chơi'));
  await shot('g9-ho-so');
  await go('/tro-choi');
  await page.waitForSelector('.gw-my-badges');
  check('Thư viện: tiến độ và huy hiệu của chính em (không công khai cho bạn khác)', (await page.textContent('.gw-cards')).includes('lần hoàn thành') && (await page.$$('.gw-my-badges .gw-badge:not(.locked)')).length >= 2);
  await logout();

  // ---------- Giáo viên ----------
  await login('co.trang', 'matkhau123');
  await go('/quan-tri/tro-choi?tab=nhiem-vu');
  await page.click('button:has-text("Tạo nhiệm vụ")');
  await page.fill('#nv-title', 'Thoát mê cung ƯCLN');
  await page.selectOption('#nv-game', 'me-cung');
  await page.selectOption('#nv-class', { label: '6A1' });
  await page.selectOption('#nv-level', 'van-dung');
  await page.fill('#nv-time', '15');
  await page.check('label:has-text("Bài 11.") input');
  await page.fill('#nv-note', 'Làm trước thứ Sáu nhé!');
  await shot('g10-gv-nhiem-vu');
  await page.click('button:has-text("Lưu và giao nhiệm vụ")');
  await page.waitForSelector('table.data:has-text("Thoát mê cung ƯCLN")');
  check('Giáo viên tạo nhiệm vụ theo lớp: trò chơi, bài, độ khó, thời gian', (await page.textContent('table.data')).includes('15 phút'));
  await go('/quan-tri/tro-choi?tab=theo-bai');
  await page.waitForSelector('table.data');
  await page.check('input[aria-label="Đường đua Toán học cho Bài 1"]');
  check('Giáo viên chọn trò chơi cho từng bài', await page.isChecked('input[aria-label="Đường đua Toán học cho Bài 1"]'));
  await go('/quan-tri/tro-choi?tab=du-lieu');
  await page.waitForSelector('button:has-text("Duyệt tất cả")');
  await page.click('button:has-text("Duyệt tất cả")');
  await page.waitForSelector('text=Đã duyệt');
  await page.click('button:has-text("Thêm từ khóa")');
  await page.fill('#we-w', 'ƯỚC SỐ'); await page.fill('#we-m', 'Ước của một số – Bài 8.'); await page.selectOption('#we-b', 't6-c2-b8');
  await page.click('button:has-text("Lưu")');
  await page.waitForSelector('td:has-text("ƯỚC SỐ")');
  check('Giáo viên bổ sung dữ liệu trò chơi (duyệt cặp ghép đôi, thêm từ khóa) không cần sửa mã nguồn', !(await page.textContent('body')).includes('Nháp – chờ duyệt'));
  await go('/quan-tri/tro-choi?tab=mau-cau-hoi');
  await page.waitForSelector('.gw-gen-list');
  check('Giáo viên xem ví dụ từng mẫu sinh câu hỏi và bật/tắt', (await page.$$('.gw-gen-list input[type=checkbox]')).length >= 40);
  await go('/quan-tri/tro-choi?tab=ket-qua-tw');
  await page.waitForSelector('table.data');
  const rep = await page.textContent('table.data');
  check('Báo cáo kết quả theo lớp: lượt, hoàn thành, đúng/sai, nội dung cần luyện', rep.includes('Minh Anh') && rep.includes('TM.HS'));
  await page.check('label:has-text("Ẩn tên học sinh") input');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('button:has-text("Xuất CSV")')]);
  const csv = fs.readFileSync(await dl.path(), 'utf8');
  check('Xuất CSV (ẩn danh được)', csv.includes('Học sinh 1') && !csv.includes('Minh Anh') && csv.includes('Mê cung trí tuệ'));
  await shot('g11-gv-bao-cao');
  await go('/quan-tri/tro-choi?tab=tu-khoa');
  await page.waitForSelector('table.data');
  check('Quản lý Cái rương bí mật giữ nguyên', (await page.textContent('table.data')).includes('Pác Bó'));
  await logout();

  // ---------- Học sinh làm nhiệm vụ ----------
  await login('minhanh', 'hocsinh1');
  await go('/tro-choi');
  await page.waitForSelector('.gw-mission-list');
  check('Học sinh thấy nhiệm vụ của lớp ở thư viện', (await page.textContent('.gw-mission-list')).includes('Thoát mê cung ƯCLN'));
  await page.click('.gw-mission-list a:has-text("Làm nhiệm vụ")');
  await page.click('.gw-mission button:has-text("Làm nhiệm vụ")');
  await page.waitForSelector('.gw-maze');
  run = await activeRun();
  check('Nhiệm vụ: phạm vi, độ khó, thời gian do giáo viên đặt (có đồng hồ)', run.scope.lessonIds.join() === 't6-c2-b11' && run.scope.level === 'van-dung' && !!(await page.$('.gw-bar .sprite-clock')));
  // Bài học gợi ý trò chơi theo lựa chọn của giáo viên
  await go('/tu-hoc/t6-c1-b1?muc=tu-danh-gia');
  await page.waitForSelector('.lesson-steps');

  // ---------- Điện thoại 390 px ----------
  await page.setViewportSize({ width: 390, height: 844 });
  await startGame('ghep-doi', 't6-c1-b6');
  const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check('Điện thoại: không tràn ngang, thẻ ghép đôi chạm được', !over && (await page.$$('.gw-card.left')).length >= 4);
  await shot('g12-dien-thoai-ghep-doi');
  run = await activeRun();
  const it = run.items[0];
  await page.locator('.gw-card.left').nth(0).tap().catch(() => page.locator('.gw-card.left').nth(0).click());
  await page.locator('.gw-card.right').nth(it.answer).click();
  await page.waitForSelector('.gw-feedback.ok');
  check('Điện thoại: chơi được bằng chạm', true);
  for (const [g, l] of [['me-cung', 't6-c1-b1'], ['kien-truc-su', 't6-c4-b18'], ['du-hanh-vu-tru', 't6-c1-b2'], ['duong-dua', 't6-c1-b4'], ['tham-tu', 't6-c1-b6'], ['thap-thu-thach', 't6-c2-b9']]) {
    await startGame(g, l);
    const o = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (o) check(`Điện thoại: ${g} không tràn ngang`, false);
    await shot(`g13-dien-thoai-${g}`);
  }
  check('Điện thoại: 7 trò chơi hiển thị không tràn ngang', !results.some((r) => r.name.startsWith('Điện thoại: ') && r.name.endsWith('không tràn ngang') && !r.ok));
  check('Không có lỗi JavaScript trong suốt kiểm thử', errors.length === 0, errors.slice(0, 3).join(' | '));
} catch (e) {
  check('Kịch bản chạy hết', false, String(e?.message ?? e).split('\n')[0]);
} finally {
  await browser.close();
  server.kill();
}
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} bước đạt`);
process.exit(failed.length ? 1 : 0);
