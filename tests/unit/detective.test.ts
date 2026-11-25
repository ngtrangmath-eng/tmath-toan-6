// Thám tử mật mã (luật mới): kiểm thử 10 tình huống bắt buộc ở lớp máy chủ + logic mở mật mã.
import { beforeEach, describe, expect, it } from 'vitest';
import { LocalApi, memoryStore, type KeyValueStore } from '../../src/data/local';
import type { GameItem, GameRun, PublicGameRun } from '../../src/games/engine/types';
import { checkGuess, cipherCells, normalizeGuess, wordGroups } from '../../src/games/engine/cipher';
import { composeRun } from '../../src/games/engine/compose';
import { generatorsFor } from '../../src/games/engine/generators';
import { DEFAULT_WORDS, wordLetters } from '../../src/games/engine/data';
import { baseCurriculum, baseQuestions } from '../../src/content';
import { gameBankFilter } from '../../src/games/engine/compose';

let store: KeyValueStore;
let api: LocalApi;
const serverRun = (id: string): GameRun => (JSON.parse(store.get('tmath.v1.db')!).gameRuns as GameRun[]).find((r) => r.id === id)!;
const wrong = (it: GameItem) => String(Number(String(it.answer).replace(/\D/g, '')) + 1);
const cells = (run: PublicGameRun | GameRun) => (run.board.type === 'cipher' ? cipherCells(run.board, run.answers) : []);

beforeEach(async () => {
  store = memoryStore();
  api = new LocalApi(store);
  await api.setupFirstAdmin({ username: 'quantri', password: 'matkhau1', displayName: 'Quản trị' });
  await api.logout();
  await api.register({ username: 'hs.an', password: 'matkhau1', displayName: 'An', guardianConsent: true });
});

async function start(lesson = 't6-c1-b1') {
  const run = await api.startGameRun({ gameId: 'tham-tu', grade: 6, lessonIds: [lesson], level: 'co-ban' });
  return { run, key: serverRun(run.id) };
}

describe('Logic mở mật mã', () => {
  it('so sánh mật mã: bỏ qua hoa/thường và khoảng trắng, nhưng dấu tiếng Việt phải đúng', () => {
    expect(checkGuess('TẬP HỢP', '  tập   hợp ')).toBe(true);
    expect(checkGuess('TẬP HỢP', 'TẬPHỢP')).toBe(true);
    expect(checkGuess('TẬP HỢP', 'TAP HOP')).toBe(false);
    expect(checkGuess('TẬP HỢP', 'TẬP HỢ')).toBe(false);
    expect(checkGuess('TẬP HỢP', '')).toBe(false);
    // Chữ có dấu viết tổ hợp (NFD) vẫn so được
    expect(checkGuess('LŨY THỪA', 'LŨY THỪA'.normalize('NFD'))).toBe(true);
    expect(normalizeGuess('Ư')).toBe('ư');
    expect(wordGroups('TẬP HỢP')).toEqual([3, 3]);
    expect(wordGroups('ƯỚC CHUNG')).toEqual([3, 5]);
  });
  it('mọi bài: số câu = số chữ cái; mỗi câu mở đúng chữ ở đúng vị trí; không có bảng mã, không lộ từ khóa', () => {
    for (const w of DEFAULT_WORDS) {
      for (const level of ['co-ban', 'van-dung', 'thu-thach'] as const) {
        const c = composeRun({
          gameId: 'tham-tu', level, lessonIds: [w.lessonId], seed: `s-${w.id}-${level}`,
          bank: baseQuestions.filter((q) => gameBankFilter(q, [w.lessonId])), generators: generatorsFor([w.lessonId], []),
          pairs: [], words: [w], useGenerators: true,
        });
        const letters = wordLetters(w.word);
        expect(c.items).toHaveLength(letters.length);
        expect(c.rules).toMatchObject({ retry: 'none', slots: letters.length, finalWord: true, lives: 5 });
        expect(c.items.map((it) => it.slot)).toEqual(letters.map((_, i) => i));
        expect(c.items.map((it) => it.reveal)).toEqual(letters);
        expect(c.board.type === 'cipher' && c.board.wordSlots).toEqual(letters.map((_, i) => i));
        expect(c.board.type === 'cipher' && c.board.groups!.reduce((a, b) => a + b, 0)).toBe(letters.length);
        expect(c.board.type === 'cipher' && c.board.table).toBeUndefined();
        expect(JSON.stringify(c.board)).not.toContain(w.word);
        expect(c.secret?.word).toBe(w.word);
        expect(c.items.every((it) => it.kind === 'number' && String(it.answer).trim() !== '')).toBe(true);
      }
    }
    expect(baseCurriculum.grade).toBe(6);
  });
});

describe('Thám tử mật mã – 10 tình huống', () => {
  it('1. trả lời đúng: mở đúng chữ cái của ô tương ứng', async () => {
    const { run, key } = await start();
    const it = key.items[2];
    const fb = await api.answerGameItem(run.id, it.id, String(it.answer));
    expect(fb.correct).toBe(true);
    expect(fb.reveal).toBe(it.reveal);
    const c = cells(fb.run);
    expect(c[2]).toEqual({ slot: 2, state: 'mo', ch: it.reveal });
    expect(c.filter((x) => x.state === 'mo')).toHaveLength(1);
    expect(c.filter((x) => x.state === 'an')).toHaveLength(key.items.length - 1);
  });
  it('2. trả lời sai: mất dấu ?, ô trống, không lộ đáp án/chữ, mất 1 tim, không làm lại được', async () => {
    const { run, key } = await start();
    const it = key.items[0];
    const fb = await api.answerGameItem(run.id, it.id, wrong(it));
    expect(fb.correct).toBe(false);
    expect([fb.reveal, fb.correctAnswer, fb.explanation, fb.hint, fb.solution]).toEqual([null, null, null, null, null]);
    expect(cells(fb.run)[0]).toEqual({ slot: 0, state: 'mat', ch: null });
    expect(JSON.stringify(fb.run)).not.toContain(`"reveal":"${it.reveal}"`);
    const { evaluate } = await import('../../src/games/engine/rules');
    expect(evaluate(fb.run.rules, [], fb.run.answers, fb.run.guesses).livesLeft).toBe(4);
    await expect(api.answerGameItem(run.id, it.id, String(it.answer))).rejects.toThrow(/đã được trả lời/);
    await expect(api.skipGameItem(run.id, it.id)).rejects.toThrow(/đã kết thúc/);
    expect(cells(serverRun(run.id))[0].state).toBe('mat');
  });
  it('3. bỏ qua: mất dấu ?, không mất tim, không mở lại được, không lộ đáp án', async () => {
    const { run, key } = await start();
    const it = key.items[1];
    const fb = await api.skipGameItem(run.id, it.id);
    expect(fb.correctAnswer).toBeNull();
    expect(cells(fb.run)[1].state).toBe('mat');
    expect(serverRun(run.id).answers[0]).toMatchObject({ skipped: true, correct: false });
    const { evaluate } = await import('../../src/games/engine/rules');
    expect(evaluate(fb.run.rules, [], fb.run.answers, fb.run.guesses).livesLeft).toBe(5);
    await expect(api.answerGameItem(run.id, it.id, String(it.answer))).rejects.toThrow(/đã được trả lời/);
  });
  it('4–5. chưa hết câu hỏi: không được nhập mật mã; hết câu: được giải mật mã; tiến độ chỉ tăng khi câu kết thúc', async () => {
    const { run, key } = await start();
    await expect(api.guessGameWord(run.id, 'TẬP HỢP')).rejects.toThrow(/hoàn thành các câu hỏi/);
    let last: PublicGameRun | GameRun = run;
    for (const [i, it] of key.items.entries()) {
      if (i === key.items.length - 1) await expect(api.guessGameWord(run.id, 'TẬP HỢP')).rejects.toThrow(/hoàn thành các câu hỏi/);
      last = i % 3 === 1 ? (await api.skipGameItem(run.id, it.id)).run : (await api.answerGameItem(run.id, it.id, i % 3 === 2 ? wrong(it) : String(it.answer))).run;
      const { evaluate } = await import('../../src/games/engine/rules');
      expect(evaluate(last.rules, [], last.answers, last.guesses).slotsDone).toBe(i + 1);
    }
    expect(last.outcome).toBe('dang-choi'); // hết câu chưa phải thắng
    // Ô mất vẫn là ô trống – không tự lộ chữ khi kết thúc lượt câu hỏi
    expect(cells(last).filter((c) => c.state === 'mat').every((c) => c.ch === null)).toBe(true);
  });
  it('6. đoán đúng: chiến thắng, hiện toàn bộ mật mã, cộng điểm thưởng', async () => {
    const { run, key } = await start();
    for (const it of key.items) await api.answerGameItem(run.id, it.id, String(it.answer));
    const fb = await api.guessGameWord(run.id, 'tập hợp');
    expect(fb.correct).toBe(true);
    expect(fb.word).toBe('TẬP HỢP');
    expect(fb.run.outcome).toBe('thang');
    expect((fb.run as GameRun).solved?.word).toBe('TẬP HỢP');
    const done = await api.finishGameRun(run.id);
    expect(done.points).toBe(key.items.length * 10 + 20);
    expect(done.badges.map((b) => b.id)).toContain('khoi-dau');
    await expect(api.guessGameWord(run.id, 'tập hợp')).rejects.toThrow(/đã kết thúc/);
  });
  it('7. đoán sai: thông báo, trừ tim; hết tim → kết thúc chưa giải mã, KHÔNG lộ từ khóa và chữ đã mất', async () => {
    const { run, key } = await start();
    for (const [i, it] of key.items.entries()) {
      if (i < 2) await api.skipGameItem(run.id, it.id); else await api.answerGameItem(run.id, it.id, String(it.answer));
    }
    let fb = await api.guessGameWord(run.id, 'TÂP HƠP');
    expect(fb.correct).toBe(false);
    expect(fb.word).toBeNull();
    const { evaluate } = await import('../../src/games/engine/rules');
    expect(evaluate(fb.run.rules, [], fb.run.answers, fb.run.guesses).livesLeft).toBe(4);
    for (let g = 0; g < 4; g++) fb = await api.guessGameWord(run.id, `SAI ${g}`);
    expect(fb.run.outcome).toBe('thua');
    const full = await api.finishGameRun(run.id);
    const json = JSON.stringify(full);
    expect(full.solved).toBeUndefined();
    expect('secret' in full).toBe(false);
    expect(json).not.toContain('TẬP HỢP');
    for (const it of key.items.slice(0, 2)) expect(full.items.find((x) => x.id === it.id)?.reveal).toBeUndefined();
    expect(full.guesses).toHaveLength(5);
  });
  it('7b. hết tim khi đang làm câu hỏi → vụ án khép lại', async () => {
    const { run, key } = await start('t6-c1-b4'); // PHÉP CỘNG: 8 câu
    let r: PublicGameRun | GameRun = run;
    for (const it of key.items.slice(0, 5)) r = (await api.answerGameItem(run.id, it.id, wrong(it))).run;
    expect(r.outcome).toBe('thua');
  });
  it('8. tải lại trang: phục hồi đúng tiến độ và trạng thái ô chữ, lần đoán', async () => {
    const { run, key } = await start();
    await api.answerGameItem(run.id, key.items[0].id, String(key.items[0].answer));
    await api.skipGameItem(run.id, key.items[1].id);
    const again = new LocalApi(store);
    const active = await again.getActiveGameRun('tham-tu');
    expect(active?.id).toBe(run.id);
    expect(cells(active!).map((c) => c.state)).toEqual(['mo', 'mat', ...key.items.slice(2).map(() => 'an')]);
    expect(cells(active!)[0].ch).toBe(key.items[0].reveal);
    expect(JSON.stringify(active)).not.toContain('TẬP HỢP');
  });
  it('9. một câu không mở nhiều chữ: bấm lại không chấm lần hai, số chữ mở = số câu đúng', async () => {
    const { run, key } = await start();
    const it = key.items[0];
    await api.answerGameItem(run.id, it.id, String(it.answer));
    await expect(api.answerGameItem(run.id, it.id, String(it.answer))).rejects.toThrow();
    await expect(api.skipGameItem(run.id, it.id)).rejects.toThrow();
    const r = serverRun(run.id);
    expect(r.answers).toHaveLength(1);
    expect(cipherCells(r.board as Extract<GameRun['board'], { type: 'cipher' }>, r.answers).filter((c) => c.state === 'mo')).toHaveLength(1);
  });
  it('lượt chơi gửi cho trình duyệt không có chữ cái, đáp án, từ khóa', async () => {
    const { run, key } = await start();
    expect(run.items.every((it) => !('reveal' in it) && !('answer' in it))).toBe(true);
    expect(JSON.stringify(run)).not.toContain(key.secret!.word);
  });
});
