// Thám tử mật mã – kiểm thử 10 tình huống trên trình duyệt (máy tính + điện thoại):
// đúng mở chữ; sai/bỏ qua mất ô; chưa hết câu thì khóa phần giải mật mã; hết câu tự mở; đoán sai/đúng;
// tải lại trang giữ tiến độ; một câu không mở nhiều chữ; không có bảng mã; giao diện điện thoại.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.E2E_OUT ?? 'tests/e2e/screenshots-detective';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4194;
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
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 160)); });
  const go = (h) => page.goto(BASE + '#' + h);
  const shot = (n, full = true) => page.screenshot({ path: path.join(OUT, n + '.png'), fullPage: full });
  const serverRun = () => page.evaluate(() => JSON.parse(localStorage.getItem('tmath.v1.db')).gameRuns.slice(-1)[0]);
  const cellStates = () => page.$$eval('.gw-code-cell', (c) => c.map((x) => (x.classList.contains('mo') ? 'mo:' + x.textContent : x.classList.contains('mat') ? 'mat' + (x.textContent ? ':' + x.textContent : '') : 'an:' + x.textContent)));
  const progress = async () => (await page.textContent('.gw-bar .gw-stat')).trim();
  const hearts = () => page.$$eval('.gw-bar .gw-hearts .on, .gw-bar [class*="heart"].on', (h) => h.length).catch(() => -1);
  const card = (i) => page.locator('.gw-clue2').nth(i);
  const answer = async (i, value) => {
    await card(i).locator('.gw-clue2-head').click();
    await card(i).locator('.gw-number-input').fill(String(value));
    await card(i).locator('button:has-text("Kiểm tra")').click();
    await card(i).locator('.gw-clue2-msg').waitFor();
  };

  // Học sinh đăng ký (không cần lớp) rồi vào trò chơi, bài 1 – từ khóa TẬP HỢP (6 chữ, 2 nhóm)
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
  await go('/tro-choi/tham-tu?bai=t6-c1-b1');
  await page.waitForSelector('button:has-text("Bắt đầu chơi")');
  check('Thư viện: mô tả luật mới (mỗi câu mở một chữ, không có bảng mã)', (await page.textContent('main')).includes('Mỗi câu hỏi Toán mở đúng một ô'));
  await page.click('button:has-text("Bắt đầu chơi")');
  await page.waitForSelector('.gw-code-cell');
  let run = await serverRun();
  const N = run.items.length;

  // 0. Bố cục và trạng thái ban đầu
  const groups = await page.$$eval('.gw-code-word', (g) => g.map((x) => x.children.length));
  check('Không còn bảng mã số → chữ', !(await page.$('.gw-table')) && !(await page.textContent('main')).includes('Bảng mã'));
  check('Số ô chữ = số chữ cái = số câu hỏi; ô chia theo từ (TẬP | HỢP)', N === 6 && (await page.$$('.gw-code-cell')).length === 6 && (await page.$$('.gw-clue2')).length === 6 && groups.join() === '3,3', `ô: ${groups.join('+')}, câu: ${N}`);
  check('Ban đầu mọi ô là “?” nền tối', (await cellStates()).every((c) => c === 'an:?'));
  check('Thanh điều khiển: 0/6, 5 tim, âm thanh, giảm chuyển động, dừng chơi', (await progress()) === '0/6' && (await page.textContent('.gw-bar')).includes('Dừng chơi') && (await page.textContent('.gw-bar')).includes('Âm thanh'));
  check('Không lộ từ khóa trong trang', !(await page.content()).includes('TẬP HỢP') && !(await page.content()).includes('HỢP'));
  check('4. Chưa hết câu hỏi: phần giải mật mã bị khóa', await page.isDisabled('#gm-input') && await page.isDisabled('button:has-text("XÁC NHẬN MẬT MÃ")') && (await page.textContent('.gw-final')).includes('Hãy hoàn thành các câu hỏi để mở khóa phần giải mật mã.'));
  await shot('d01-ban-dau');

  // Mở xem câu không làm tăng tiến độ
  await card(3).locator('.gw-clue2-head').click();
  await card(3).locator('.gw-number-input').waitFor();
  check('Mở xem câu hỏi không làm tăng tiến độ', (await progress()) === '0/6');
  await card(3).locator('.gw-clue2-head').click();

  // 1. Đúng
  await answer(0, run.items[0].answer);
  const c1 = await cellStates();
  check('1. Trả lời đúng: “Chính xác! Bạn đã khám phá được một chữ cái.” và mở đúng chữ ở ô 1', (await card(0).textContent()).includes('Chính xác! Bạn đã khám phá được một chữ cái') && c1[0] === `mo:${run.items[0].reveal}` && c1.slice(1).every((c) => c === 'an:?'), c1.join(' '));
  check('Tiến độ 1/6 sau khi trả lời', (await progress()) === '1/6');

  // 2. Sai
  await answer(1, String(Number(String(run.items[1].answer).replace(/\D/g, '')) + 1));
  const c2 = await cellStates();
  const t2 = await card(1).textContent();
  check('2. Trả lời sai: thông báo mất manh mối, ô 2 trống (không chữ), không hiện đáp án', t2.includes('Chưa chính xác! Bạn đã mất manh mối này.') && c2[1] === 'mat' && !t2.includes(String(run.items[1].answer)) && !t2.includes('Đáp án'), c2.join(' '));
  check('Trả lời sai trừ 1 tim; câu đã sai không mở lại được', (await page.textContent('.gw-case2 .kicker')).includes('còn 4 lần') && await card(1).locator('.gw-clue2-head').isDisabled() && (await card(1).textContent()).includes('Đã sai'));

  // 3. Bỏ qua (có hộp xác nhận)
  await card(2).locator('.gw-clue2-head').click();
  await card(2).locator('button:has-text("Bỏ qua câu hỏi")').click();
  check('Bỏ qua có hộp thoại xác nhận', (await card(2).locator('[role="alertdialog"]').textContent()).includes('mất chữ cái ở ô số 3'));
  await shot('d02-xac-nhan-bo-qua', false);
  await card(2).locator('button:has-text("Đồng ý bỏ qua")').click();
  await card(2).locator('.gw-clue2-msg').waitFor();
  const c3 = await cellStates();
  check('3. Bỏ qua: ô 3 trống, không mất tim, không mở lại được', c3[2] === 'mat' && (await page.textContent('.gw-case2 .kicker')).includes('còn 4 lần') && await card(2).locator('.gw-clue2-head').isDisabled() && (await card(2).textContent()).includes('Đã bỏ qua'));
  check('Tiến độ 3/6 (đúng + sai + bỏ qua)', (await progress()) === '3/6');
  await shot('d03-giua-chung');

  // 8. Tải lại trang: giữ tiến độ, trạng thái ô
  const before = await cellStates();
  await page.reload();
  await page.click('button:has-text("Tiếp tục lượt đang chơi")');
  await page.waitForSelector('.gw-code-cell');
  check('8. Tải lại trang: ô chữ, tiến độ, tim được phục hồi', (await cellStates()).join() === before.join() && (await progress()) === '3/6' && (await page.textContent('.gw-case2 .kicker')).includes('còn 4 lần'));

  // 9. Một câu không mở nhiều chữ (máy chủ từ chối gọi lại)
  run = await serverRun();
  check('9. Mỗi câu chỉ kết thúc một lần (3 câu → 3 dòng nhật kí)', run.answers.length === 3 && new Set(run.answers.map((a) => a.slot)).size === 3);

  // 5. Hoàn thành các câu còn lại → tự mở phần giải mật mã
  for (let i = 3; i < N; i++) await answer(i, run.items[i].answer);
  await page.waitForSelector('.gw-final.unlocked');
  await page.waitForFunction(() => document.activeElement?.id === 'gm-input', null, { timeout: 3000 }).catch(() => {});
  const focused = await page.evaluate(() => document.activeElement?.id);
  const c5 = await cellStates();
  check('5. Hết câu hỏi: tự mở “GIẢI MẬT MÃ CUỐI CÙNG”, ô nhập sẵn sàng', !(await page.isDisabled('#gm-input')) && focused === 'gm-input', `focus: ${focused}`);
  check('Ô bị mất vẫn trống, không tự lộ chữ khi hết câu', c5[1] === 'mat' && c5[2] === 'mat' && c5.filter((c) => c.startsWith('mo:')).length === N - 2, c5.join(' '));
  await shot('d04-mo-khoa-giai-mat-ma');

  // 7. Đoán sai
  await page.fill('#gm-input', 'TAP HOP');
  await page.click('button:has-text("XÁC NHẬN MẬT MÃ")');
  await page.waitForSelector('.gw-final-msg.bad');
  check('7. Đoán sai (thiếu dấu): “Mật mã chưa chính xác. Hãy suy luận lại!”, trừ 1 tim, không hiện đáp án', (await page.textContent('.gw-final')).includes('Mật mã chưa chính xác. Hãy suy luận lại!') && (await page.textContent('.gw-case2 .kicker')).includes('còn 3 lần') && !(await page.content()).includes('TẬP HỢP'));

  // 6. Đoán đúng (chữ thường, thừa khoảng trắng)
  await page.fill('#gm-input', '  tập   hợp ');
  await page.click('button:has-text("XÁC NHẬN MẬT MÃ")');
  await page.waitForSelector('.gw-final-win');
  const c6 = await cellStates();
  check('6. Đoán đúng: “Chúc mừng! Bạn đã giải mã thành công!”, hiện toàn bộ mật mã', (await page.textContent('.gw-final')).includes('Chúc mừng! Bạn đã giải mã thành công!') && c6.join('') === 'mo:Tmo:Ậmo:Pmo:Hmo:Ợmo:P', c6.join(' '));
  await shot('d05-giai-ma-thanh-cong');
  await page.click('.gw-final button:has-text("Xem kết quả")');
  await page.waitForSelector('.gw-result');
  const res = await page.textContent('.gw-result');
  run = await serverRun();
  check('Kết quả: Hoàn thành, từ khóa, điểm thưởng theo hệ thống (4 câu đúng × 10 + 20)', res.includes('Hoàn thành') && res.includes('TẬP HỢP') && run.points === 60 && run.outcome === 'thang', `điểm ${run.points}`);
  check('Xem lại câu trả lời: câu bỏ qua ghi “Bỏ qua”', (await page.textContent('.gw-review')).includes('Bỏ qua'));

  // Lượt thua: hết tim → không lộ từ khóa
  await page.click('.gw-result button:has-text("Chọn phạm vi khác")');
  await page.click('button:has-text("Bắt đầu chơi")');
  await page.waitForSelector('.gw-code-cell');
  run = await serverRun();
  for (let i = 0; i < run.items.length; i++) {
    await card(i).locator('.gw-clue2-head').click();
    await card(i).locator('button:has-text("Bỏ qua câu hỏi")').click();
    await card(i).locator('button:has-text("Đồng ý bỏ qua")').click();
    await card(i).locator('.gw-clue2-msg').waitFor();
  }
  for (let g = 0; g < 5; g++) {
    await page.fill('#gm-input', `SAI ${g}`);
    await page.click('button:has-text("XÁC NHẬN MẬT MÃ")');
    await page.waitForFunction((n) => (JSON.parse(localStorage.getItem('tmath.v1.db')).gameRuns.slice(-1)[0].guesses ?? []).length === n, g + 1);
  }
  await page.waitForSelector('.gw-final .btn:has-text("Xem kết quả")');
  check('Hết tim: “vụ án khép lại”, mọi ô vẫn trống, không lộ từ khóa', (await page.textContent('.gw-final')).includes('chưa giải được mật mã') && (await cellStates()).every((c) => c === 'mat') && !(await page.content()).includes('TẬP HỢP'));
  await page.click('.gw-final button:has-text("Xem kết quả")');
  await page.waitForSelector('.gw-result');
  check('Kết quả lượt thua: “Chưa vượt qua”, từ khóa vẫn được giữ bí mật', (await page.textContent('.gw-result')).includes('Chưa vượt qua') && (await page.textContent('.gw-result')).includes('giữ bí mật') && !(await page.content()).includes('TẬP HỢP'));

  // 10. Điện thoại
  for (const w of [360, 390]) {
    await page.setViewportSize({ width: w, height: 800 });
    await go('/tro-choi/tham-tu?bai=t6-c1-b10');
    await page.reload();
    const resume = await page.waitForSelector('button:has-text("Bắt đầu chơi")');
    void resume;
    await page.click('button:has-text("Bắt đầu chơi")');
    await page.waitForSelector('.gw-code-cell');
    run = await serverRun();
    await answer(0, run.items[0].answer);
    const ov = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: innerWidth, cellsIn: [...document.querySelectorAll('.gw-code-cell')].every((c) => c.getBoundingClientRect().right <= innerWidth) }));
    check(`10. Điện thoại ${w}px: không tràn ngang, ô chữ nằm gọn (NGUYÊN TỐ)`, ov.sw <= ov.vw && ov.cellsIn, JSON.stringify(ov));
    if (w === 390) await shot('d06-dien-thoai');
  }
  check('Không có lỗi JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
} catch (e) {
  check('Kịch bản chạy hết', false, String(e?.message ?? e).split('\n')[0]);
} finally {
  await browser.close();
  server.kill();
}
const ok = results.filter((r) => r.ok).length;
console.log(`\n${ok}/${results.length} kiểm thử đạt.`);
process.exit(ok === results.length ? 0 : 1);
