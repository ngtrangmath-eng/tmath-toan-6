// Kiểm thử máy chủ TMath Game World (lớp dữ liệu): ẩn đáp án, chấm ở máy chủ, luật chơi, lưu không ghi đè, nhiệm vụ, quyền xem.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LocalApi, memoryStore, type KeyValueStore } from '../../src/data/local';
import type { GameItem, GameRun, PublicGameRun } from '../../src/games/engine/types';
import { baseQuestions } from '../../src/content';

let store: KeyValueStore;
let api: LocalApi;
let joinA = '';

async function setup() {
  store = memoryStore();
  api = new LocalApi(store);
  await api.setupFirstAdmin({ username: 'quantri', password: 'matkhau1', displayName: 'Quản trị' });
  await api.createTeacher({ username: 'gv.a', password: 'matkhau1', displayName: 'Cô A' });
  await api.createTeacher({ username: 'gv.b', password: 'matkhau1', displayName: 'Thầy B' });
  await api.login('gv.a', 'matkhau1');
  const lopA = await api.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 7 });
  joinA = lopA.joinCode;
  await api.login('gv.b', 'matkhau1');
  const lopB = await api.createClass({ name: '6A2', schoolYear: '2026–2027', validDays: 7 });
  await api.logout();
  await api.register({ username: 'hs.an', password: 'matkhau1', displayName: 'An', guardianConsent: true, joinCode: lopA.joinCode });
  await api.logout();
  await api.register({ username: 'hs.binh', password: 'matkhau1', displayName: 'Bình', guardianConsent: true, joinCode: lopB.joinCode });
  await api.logout();
  return { lopA, lopB };
}

/** Đọc khóa đáp án trực tiếp từ kho dữ liệu "máy chủ" (học sinh không đọc được qua API). */
function serverRun(id: string): GameRun {
  return (JSON.parse(store.get('tmath.v1.db')!).gameRuns as GameRun[]).find((r) => r.id === id)!;
}
function rightAnswer(it: GameItem): number | string | number[] {
  if (it.kind === 'choice') return it.answer as number;
  if (it.kind === 'cells') {
    const t = it.cells!;
    if (t.rect) {
      const sum = t.perimeter / 2, d = Math.sqrt(sum * sum - 4 * t.area), w = (sum + d) / 2, h = (sum - d) / 2;
      const out: number[] = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) out.push(y * t.cols + x);
      return out;
    }
    return [];
  }
  return String(it.answer);
}
function wrongAnswer(it: GameItem): number | string {
  if (it.kind === 'choice') return ((it.answer as number) + 1) % it.choices!.length;
  return String(Number(String(it.answer).replace(/\D/g, '')) + 1);
}
const cur = (run: PublicGameRun | GameRun, slot: number) => {
  const done = new Set(run.answers.map((a) => a.itemId));
  return run.items.find((i) => i.slot === slot && (run.rules.retry === 'same' || !done.has(i.id)))!;
};

beforeEach(async () => { await setup(); });
afterEach(() => { vi.useRealTimers(); });

describe('Máy chủ tạo màn chơi và giữ đáp án', () => {
  it('lượt chơi gửi cho học sinh không có đáp án, giải thích, gợi ý', async () => {
    await api.login('hs.an', 'matkhau1');
    const run = await api.startGameRun({ gameId: 'thap-thu-thach', grade: 6, lessonIds: ['t6-c1-b6'], level: 'van-dung' });
    for (const it of run.items) {
      expect(it).not.toHaveProperty('answer');
      expect(it).not.toHaveProperty('explanation');
      expect(it).not.toHaveProperty('hint');
      expect(it).not.toHaveProperty('reveal');
    }
    expect(JSON.stringify(run)).not.toContain('"answer"');
    // Câu ngân hàng (nếu có) đúng bài đã chọn
    for (const it of serverRun(run.id).items) if (it.source.type === 'bank') expect(it.lessonId).toBe('t6-c1-b6');
  });

  it('chỉ có học liệu lớp 6; Kiến trúc sư nhí chỉ dùng cho bài hình học', async () => {
    await api.login('hs.an', 'matkhau1');
    await expect(api.startGameRun({ gameId: 'me-cung', grade: 7, lessonIds: ['t6-c1-b1'], level: 'co-ban' })).rejects.toThrow(/chưa có học liệu Toán lớp 7/);
    await expect(api.startGameRun({ gameId: 'kien-truc-su', grade: 6, lessonIds: ['t6-c1-b1'], level: 'co-ban' })).rejects.toThrow(/Chương IV/);
    await expect(api.startGameRun({ gameId: 'me-cung', grade: 6, lessonIds: ['khong-co'], level: 'co-ban' })).rejects.toThrow(/ít nhất một bài/);
  });
});

describe('Chấm từng câu ở máy chủ, luật chơi', () => {
  it('Tháp: trả lời đúng hết → thắng; điểm, huy hiệu do máy chủ tính; không trả lời được nữa', async () => {
    await api.login('hs.an', 'matkhau1');
    let run: PublicGameRun | GameRun = await api.startGameRun({ gameId: 'thap-thu-thach', grade: 6, lessonIds: ['t6-c2-b11'], level: 'co-ban' });
    const key = serverRun(run.id);
    // Không được nhảy cóc sang tầng sau
    await expect(api.answerGameItem(run.id, key.items.find((i) => i.slot === 2)!.id, 0)).rejects.toThrow(/câu hiện tại/);
    for (let s = 0; s < run.rules.slots; s++) {
      const it = key.items.find((i) => i.id === cur(run, s).id)!;
      const fb = await api.answerGameItem(run.id, it.id, rightAnswer(it));
      expect(fb.correct).toBe(true);
      expect(fb.explanation).toBeTruthy();
      run = fb.run;
    }
    expect(run.outcome).toBe('thang');
    const full = await api.finishGameRun(run.id);
    expect(full.points).toBe(Math.round((6 * 10 + 20) * 1));
    expect(full.badges.map((b) => b.id)).toEqual(expect.arrayContaining(['khoi-dau', 'chinh-xac']));
    await expect(api.answerGameItem(run.id, full.items[0].id, 0)).rejects.toThrow(/đã kết thúc/);
  });

  it('Tháp: trả lời sai → mất tim, nhận câu dự phòng cùng tầng; sai 3 lần → chưa vượt qua; không dùng lại câu đã trả lời', async () => {
    await api.login('hs.an', 'matkhau1');
    let run: PublicGameRun | GameRun = await api.startGameRun({ gameId: 'thap-thu-thach', grade: 6, lessonIds: ['t6-c1-b5'], level: 'co-ban' });
    const key = serverRun(run.id);
    const first = key.items.find((i) => i.id === cur(run, 0).id)!;
    const fb = await api.answerGameItem(run.id, first.id, wrongAnswer(first));
    expect(fb.correct).toBe(false);
    expect(fb.correctAnswer).toBeTruthy(); // câu dự phòng: hiện đáp án và lời giải ngay
    run = fb.run;
    await expect(api.answerGameItem(run.id, first.id, rightAnswer(first))).rejects.toThrow(/không còn dùng được/);
    for (let k = 0; k < 2; k++) { const it = key.items.find((i) => i.id === cur(run, 0).id)!; run = (await api.answerGameItem(run.id, it.id, wrongAnswer(it))).run; }
    expect(run.outcome).toBe('thua');
  });

  it('Mê cung: sai thì chỉ có gợi ý (không lộ đáp án), không tính hai lần cùng một cửa sai, làm lại đúng câu đó', async () => {
    await api.login('hs.an', 'matkhau1');
    const run = await api.startGameRun({ gameId: 'me-cung', grade: 6, lessonIds: ['t6-c2-b12'], level: 'co-ban' });
    expect(run.board.type).toBe('maze');
    const it = serverRun(run.id).items.find((i) => i.slot === 0)!;
    const bad = wrongAnswer(it);
    const fb = await api.answerGameItem(run.id, it.id, bad);
    expect(fb.correct).toBe(false);
    expect(fb.correctAnswer).toBeNull();
    expect(fb.explanation).toBeNull();
    expect(fb.hint).toBeTruthy();
    await expect(api.answerGameItem(run.id, it.id, bad)).rejects.toThrow(/đã thử/);
    expect((await api.answerGameItem(run.id, it.id, rightAnswer(it))).correct).toBe(true);
  });

  it('Kiến trúc sư: máy chủ kiểm tra hình ghép (diện tích, chu vi, hình chữ nhật)', async () => {
    await api.login('hs.an', 'matkhau1');
    let run: PublicGameRun | GameRun = await api.startGameRun({ gameId: 'kien-truc-su', grade: 6, lessonIds: ['t6-c4-b20'], level: 'co-ban' });
    const key = serverRun(run.id);
    for (let s = 0; s < run.rules.slots; s++) {
      const it = key.items.find((i) => i.slot === s)!;
      if (it.kind === 'cells') {
        const bad = await api.answerGameItem(run.id, it.id, [0]);
        expect(bad.correct).toBe(false);
        expect(bad.hint).toMatch(/diện tích 1 cm²/);
      }
      run = (await api.answerGameItem(run.id, it.id, rightAnswer(it))).run;
    }
    expect(run.outcome).toBe('thang');
  });

  it('Đường đua: mỗi chặng cần đúng ít nhất 2/4; mỗi câu chỉ trả lời một lần', async () => {
    await api.login('hs.an', 'matkhau1');
    let run: PublicGameRun | GameRun = await api.startGameRun({ gameId: 'duong-dua', grade: 6, lessonIds: ['t6-c1-b7'], level: 'co-ban' });
    const key = serverRun(run.id);
    const it0 = key.items.find((i) => i.slot === 0)!;
    run = (await api.answerGameItem(run.id, it0.id, wrongAnswer(it0))).run;
    await expect(api.answerGameItem(run.id, it0.id, rightAnswer(it0))).rejects.toThrow(/câu hiện tại|đã được trả lời/);
    for (const s of [1, 2]) { const it = key.items.find((i) => i.slot === s)!; run = (await api.answerGameItem(run.id, it.id, wrongAnswer(it))).run; }
    expect(run.outcome).toBe('thua');
  });

  it('Thám tử mật mã: không còn bảng mã; mỗi câu ↔ một chữ cái', async () => {
    await api.login('hs.an', 'matkhau1');
    const run = await api.startGameRun({ gameId: 'tham-tu', grade: 6, lessonIds: ['t6-c1-b6'], level: 'co-ban' });
    expect(run.board.type === 'cipher' && run.board.table).toBeFalsy();
    expect(JSON.stringify(run)).not.toContain('LŨY THỪA');
    expect('secret' in run).toBe(false);
    expect(run.items.length).toBe(run.rules.slots);
    expect(run.board.type === 'cipher' && run.board.wordSlots.length).toBe(run.items.length);
  });
});

describe('Lưu theo tài khoản, không ghi đè lịch sử, tải lại trang', () => {
  it('tải lại (mở lại dữ liệu) → tiếp tục đúng lượt; bắt đầu lượt mới thì lượt cũ được lưu “dừng giữa chừng”', async () => {
    await api.login('hs.an', 'matkhau1');
    const run = await api.startGameRun({ gameId: 'du-hanh-vu-tru', grade: 6, lessonIds: ['t6-c1-b2'], level: 'co-ban' });
    const it = serverRun(run.id).items.find((i) => i.slot === 0)!;
    await api.answerGameItem(run.id, it.id, rightAnswer(it));
    const again = new LocalApi(store); // như tải lại trang
    const active = await again.getActiveGameRun('du-hanh-vu-tru');
    expect(active?.id).toBe(run.id);
    expect(active?.answers).toHaveLength(1);
    await again.startGameRun({ gameId: 'du-hanh-vu-tru', grade: 6, lessonIds: ['t6-c1-b2'], level: 'co-ban' });
    const mine = await again.listMyGameRuns();
    expect(mine.find((r) => r.id === run.id)?.outcome).toBe('chua-hoan-thanh');
    await again.finishGameRun((await again.getActiveGameRun('du-hanh-vu-tru'))!.id, { abandon: true });
    expect((await again.listMyGameRuns()).length).toBe(2);
    const data = await again.getStudentData();
    expect(data.gameRuns).toHaveLength(2);
    expect(data.gameRuns!.every((r) => r.userId === data.user.id)).toBe(true);
  });

  it('khách (chưa đăng nhập) chơi được nhưng không lưu vào bộ dữ liệu', async () => {
    const run = await api.startGameRun({ gameId: 'ghep-doi', grade: 6, lessonIds: ['t6-c1-b6'], level: 'co-ban' });
    expect(run.userId).toBeNull();
    expect(JSON.parse(store.get('tmath.v1.db')!).gameRuns).toHaveLength(0);
    await api.login('hs.an', 'matkhau1');
    await expect(api.answerGameItem(run.id, run.items[0].id, 0)).rejects.toThrow(/không phải của em/);
  });

  it('học sinh khác không xem được lượt chơi của bạn', async () => {
    await api.login('hs.an', 'matkhau1');
    const run = await api.startGameRun({ gameId: 'me-cung', grade: 6, lessonIds: ['t6-c1-b1'], level: 'co-ban' });
    await api.login('hs.binh', 'matkhau1');
    await expect(api.getGameRun(run.id)).rejects.toThrow(/quyền/);
    await expect(api.answerGameItem(run.id, run.items[0].id, 0)).rejects.toThrow(/không phải của em/);
  });
});

describe('Nhiệm vụ của giáo viên, báo cáo', () => {
  it('giáo viên giao nhiệm vụ cho lớp; học sinh lớp khác không làm được; phạm vi do giáo viên đặt', async () => {
    await api.login('gv.a', 'matkhau1');
    const lop = (await api.listClasses())[0];
    const qid = baseQuestions.find((q) => q.lessonId === 't6-c2-b11' && q.gameEligible && q.type === 'single')!.id;
    const ms = await api.saveGameMission({ id: '', title: 'Mê cung ƯCLN', gameId: 'me-cung', classId: lop.id, lessonIds: ['t6-c2-b11'], level: 'van-dung', questionIds: [qid], useGenerators: true, timeLimitMin: 10, dueDate: null, note: 'Cố lên!', status: 'published' });
    await api.login('hs.an', 'matkhau1');
    expect((await api.listGameMissions()).map((m) => m.id)).toContain(ms.id);
    const run = await api.startGameRun({ gameId: 'me-cung', grade: 6, lessonIds: ['t6-c1-b1'], level: 'co-ban', missionId: ms.id });
    expect(run.scope.lessonIds).toEqual(['t6-c2-b11']);
    expect(run.scope.level).toBe('van-dung');
    expect(run.missionId).toBe(ms.id);
    expect(run.deadlineAt).toBeTruthy();
    for (const it of serverRun(run.id).items) if (it.source.type === 'bank') expect(it.source.questionId).toBe(qid);
    await api.login('hs.binh', 'matkhau1');
    expect(await api.listGameMissions()).toHaveLength(0);
    await expect(api.startGameRun({ gameId: 'me-cung', grade: 6, lessonIds: ['t6-c1-b1'], level: 'co-ban', missionId: ms.id })).rejects.toThrow(/lớp khác/);
  });

  it('hết thời gian nhiệm vụ → kết quả lưu “hết thời gian”, không trả lời thêm được', async () => {
    await api.login('gv.a', 'matkhau1');
    const lop = (await api.listClasses())[0];
    const ms = await api.saveGameMission({ id: '', title: 'Tháp 1 phút', gameId: 'thap-thu-thach', classId: lop.id, lessonIds: ['t6-c1-b4'], level: 'co-ban', questionIds: [], useGenerators: true, timeLimitMin: 1, dueDate: null, note: '', status: 'published' });
    await api.login('hs.an', 'matkhau1');
    const run = await api.startGameRun({ gameId: 'thap-thu-thach', grade: 6, lessonIds: [], level: 'co-ban', missionId: ms.id });
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(Date.now() + 2 * 60_000);
    await expect(api.answerGameItem(run.id, run.items[0].id, 0)).rejects.toThrow(/hết thời gian/);
    expect((await api.listMyGameRuns())[0].outcome).toBe('het-gio');
  });

  it('báo cáo lớp: giáo viên lớp mình xem được, giáo viên khác bị chặn', async () => {
    await api.login('hs.an', 'matkhau1');
    const run = await api.startGameRun({ gameId: 'ghep-doi', grade: 6, lessonIds: ['t6-c1-b6'], level: 'co-ban' });
    await api.finishGameRun(run.id, { abandon: true });
    await api.login('gv.a', 'matkhau1');
    const lop = (await api.listClasses())[0];
    const rows = await api.gameRunReport({ classId: lop.id });
    expect(rows).toHaveLength(1);
    expect(rows[0].student.studentCode).toMatch(/^TM\.HS/);
    await api.login('gv.b', 'matkhau1');
    await expect(api.gameRunReport({ classId: lop.id })).rejects.toThrow(/không do thầy\/cô phụ trách/);
  });

  it('cặp ghép đôi nháp chỉ được dùng sau khi giáo viên duyệt; học sinh không sửa được dữ liệu', async () => {
    await api.login('hs.an', 'matkhau1');
    expect(await api.listGamePairs()).toHaveLength(0);
    await expect(api.saveGamePair({ id: '', left: 'a', right: 'b', lessonId: 't6-c1-b1', level: 'co-ban', explanation: '', status: 'published', origin: 'giao-vien' })).rejects.toThrow(/quyền/);
    await api.login('gv.a', 'matkhau1');
    const all = await api.listGamePairs({ includeAll: true });
    expect(all.every((p) => p.status === 'draft')).toBe(true);
    await api.saveGamePair({ ...all[0], status: 'published' });
    await api.login('hs.an', 'matkhau1');
    expect(await api.listGamePairs()).toHaveLength(1);
  });

  it('giáo viên tắt mẫu sinh câu hỏi → không còn xuất hiện trong màn chơi', async () => {
    await api.login('gv.a', 'matkhau1');
    for (const g of ['b6-gia-tri', 'b6-cung-co-so', 'b6-tim-n']) await api.setGeneratorEnabled(g, false);
    await api.login('hs.an', 'matkhau1');
    await expect(api.startGameRun({ gameId: 'duong-dua', grade: 6, lessonIds: ['t6-c1-b6'], level: 'thu-thach' })).rejects.toThrow(/chưa có đủ câu hỏi/);
  });
});

describe('Cái rương bí mật: máy chủ đối chiếu kết quả', () => {
  it('câu “đúng” mà máy chủ chưa chấm đúng thì không được ghi nhận; đoán sai từ khóa thì không tính giải mã', async () => {
    await api.login('hs.an', 'matkhau1');
    const qs = baseQuestions.filter((q) => q.gameEligible && q.type === 'single').slice(0, 2);
    const kw = (await api.listKeywords())[0];
    const startedAt = new Date().toISOString();
    expect((await api.checkGameAnswer(qs[0].id, qs[0].answer as number)).correct).toBe(true);
    const details = { keywordId: kw.id, keyword: kw.keyword, category: kw.category, solved: true, guesses: 1, hintsUsed: 0, mathCorrect: 2, mathWrong: 0, hiddenWhenSolved: 3, points: 999, topic: 'x', gameSetId: null, quizCorrect: null, remembered: false };
    const g = await api.saveGameSession({ gameId: 'ruong-bi-mat', scopeLabel: 'x', lessonId: null, chapterId: null, score: 2, maxScore: 2, startedAt, finishedAt: new Date().toISOString(),
      answers: qs.map((q) => ({ questionId: q.id, correct: true, usedHint: false })), details, guess: 'sai hoàn toàn' });
    expect(g.score).toBe(1);
    expect(g.details!.solved).toBe(false);
    expect(g.details!.points).toBe(10);
    const ok = await api.saveGameSession({ gameId: 'ruong-bi-mat', scopeLabel: 'x', lessonId: null, chapterId: null, score: 0, maxScore: 0, startedAt, finishedAt: new Date().toISOString(), answers: [], details, guess: kw.keyword });
    expect(ok.details!.solved).toBe(true);
  });
});
void joinA;
