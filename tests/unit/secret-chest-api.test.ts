import { beforeEach, describe, expect, it } from 'vitest';
import { LocalApi, memoryStore } from '../../src/data/local';
import type { HistoryKeyword } from '../../src/domain/keywords';

const kw = (over: Partial<HistoryKeyword> = {}): HistoryKeyword => ({
  id: '', keyword: 'Pác Bó', category: 'dia-danh', difficulty: 'de', hint1: 'Hang đá ở vùng núi phía Bắc.', hint2: 'Gắn với năm 1941.',
  explanation: 'Nội dung kiểm thử.', keyFacts: ['Ý 1', 'Ý 2'], quiz: { question: 'Câu?', options: ['A', 'B', 'C', 'D'], answer: 1, explanation: 'Vì…' },
  image: null, sources: [], status: 'published', ...over,
});

let api: LocalApi;
let ids: { cls: string; cls2: string; a: string; b: string };

beforeEach(async () => {
  api = new LocalApi(memoryStore());
  await api.setupFirstAdmin({ username: 'admin', password: 'matkhau1', displayName: 'QT' });
  await api.createTeacher({ username: 'gv1', password: 'matkhau1', displayName: 'GV1' });
  await api.createTeacher({ username: 'gv2', password: 'matkhau1', displayName: 'GV2' });
  await api.login('gv1', 'matkhau1');
  const c1 = await api.createClass({ name: '6A1', schoolYear: '', validDays: 5 });
  await api.login('gv2', 'matkhau1');
  const c2 = await api.createClass({ name: '6A2', schoolYear: '', validDays: 5 });
  await api.logout();
  const a = (await api.register({ username: 'hsa', password: 'matkhau1', displayName: 'A', joinCode: c1.joinCode, guardianConsent: true })).user;
  await api.logout();
  const b = (await api.register({ username: 'hsb', password: 'matkhau1', displayName: 'B', joinCode: c2.joinCode, guardianConsent: true })).user;
  await api.logout();
  ids = { cls: c1.id, cls2: c2.id, a: a.id, b: b.id };
});

describe('Cái rương bí mật – dữ liệu và phân quyền', () => {
  it('giáo viên thêm/ẩn/xóa từ khóa; học sinh không sửa được, không thấy từ khóa ẩn', async () => {
    await api.login('gv1', 'matkhau1');
    const k = await api.saveKeyword(kw());
    const hidden = await api.saveKeyword(kw({ keyword: 'Tân Trào', status: 'hidden' }));
    await expect(api.saveKeyword(kw({ hint1: '' }))).rejects.toThrow(/Gợi ý/);
    await expect(api.saveKeyword(kw({ image: { url: 'javascript:alert(1)', alt: '' } }))).rejects.toThrow(/Ảnh/);
    await api.login('hsa', 'matkhau1');
    const seen = (await api.listKeywords({ includeHidden: true })).map((x) => x.id);
    expect(seen).toContain(k.id);
    expect(seen).not.toContain(hidden.id);
    await expect(api.saveKeyword(kw())).rejects.toThrow(/quyền/);
    await api.login('gv1', 'matkhau1');
    await api.deleteKeyword(k.id);
    expect((await api.listKeywords({ includeHidden: true })).map((x) => x.id)).not.toContain(k.id);
  });

  it('bộ chơi chỉ hiện cho lớp được giao; giáo viên không giao cho lớp người khác', async () => {
    await api.login('gv1', 'matkhau1');
    const k = await api.saveKeyword(kw());
    await api.saveGameSet({ id: '', title: 'Bộ 6A1', classId: ids.cls, chapter: 2, lessonId: null, keywordIds: [k.id], status: 'published' });
    await expect(api.saveGameSet({ id: '', title: 'X', classId: ids.cls2, chapter: null, lessonId: null, keywordIds: [k.id], status: 'published' })).rejects.toThrow(/không do/);
    await api.login('hsa', 'matkhau1');
    expect((await api.listGameSets()).map((s) => s.title)).toEqual(['Bộ 6A1']);
    await api.login('hsb', 'matkhau1');
    expect(await api.listGameSets()).toHaveLength(0);
  });

  it('lượt dở được giữ khi tải lại; kết quả lưu theo tài khoản; chỉ chủ lượt chơi cập nhật', async () => {
    const store = memoryStore();
    const a1 = new LocalApi(store);
    await a1.setupFirstAdmin({ username: 'quantri', password: 'matkhau1', displayName: 'QT' });
    await a1.saveGameDraft('ruong-bi-mat', { v: 1, revealed: [1, 2] });
    const reloaded = new LocalApi(store);
    expect(await reloaded.getGameDraft('ruong-bi-mat')).toEqual({ v: 1, revealed: [1, 2] });
    await reloaded.clearGameDraft('ruong-bi-mat');
    expect(await reloaded.getGameDraft('ruong-bi-mat')).toBeNull();

    await api.login('hsa', 'matkhau1');
    // Máy chủ chấm từng câu Toán (checkGameAnswer) rồi mới ghi nhận khi lưu lượt chơi; từ khóa đoán được kiểm tra lại.
    const startedAt = new Date().toISOString();
    const mcq = (await api.listQuestions()).filter((q) => q.gameEligible && q.type === 'single').slice(0, 4);
    for (const q of mcq.slice(0, 3)) expect((await api.checkGameAnswer(q.id, q.answer as number)).correct).toBe(true);
    expect((await api.checkGameAnswer(mcq[3].id, ((mcq[3].answer as number) + 1) % 4)).correct).toBe(false);
    const g = await api.saveGameSession({
      gameId: 'ruong-bi-mat', scopeLabel: 'Chương II – Pác Bó', lessonId: null, chapterId: 'chuong-2', score: 3, maxScore: 4, startedAt, finishedAt: new Date().toISOString(),
      answers: mcq.map((q, i) => ({ questionId: q.id, correct: i < 3, usedHint: false })), guess: 'pac bo',
      details: { keywordId: 'pac-bo', keyword: 'Pác Bó', category: 'dia-danh', solved: true, guesses: 1, hintsUsed: 1, mathCorrect: 3, mathWrong: 1, hiddenWhenSolved: 2, points: 85, topic: 'Chương II', gameSetId: null, quizCorrect: null, remembered: false },
    });
    expect(g.details).toMatchObject({ solved: true, mathCorrect: 3, mathWrong: 1, points: 85 });
    const u1 = await api.updateMyGameSession(g.id, { quizCorrect: true, remembered: true });
    expect(u1.details).toMatchObject({ quizCorrect: true, remembered: true, solved: true, points: 85 });
    const u2 = await api.updateMyGameSession(g.id, { quizCorrect: false, solved: false } as never);
    expect(u2.details).toMatchObject({ quizCorrect: true, solved: true });
    await api.login('hsb', 'matkhau1');
    await expect(api.updateMyGameSession(g.id, { remembered: true })).rejects.toThrow(/Không tìm thấy/);

    await api.login('gv1', 'matkhau1');
    const rep = await api.gameReport(ids.cls);
    expect(rep.find((r) => r.student.id === ids.a)).toMatchObject({ plays: 1, solved: 1, mathCorrect: 3, points: 85, keywords: ['Pác Bó'] });
    await api.login('gv2', 'matkhau1');
    await expect(api.gameReport(ids.cls)).rejects.toThrow(/không do/);
  });
});
