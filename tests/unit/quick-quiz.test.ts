// Kiểm thử "Kiểm tra nhanh – Em đã hiểu bài chưa?" (4 câu cuối bài, tổng 10 điểm).
import { beforeEach, describe, expect, it } from 'vitest';
import { LocalApi, memoryStore, type KeyValueStore } from '../../src/data/local';
import { checkFinalAnswer, quickSummary, scaledRubric, validateQuickQuiz } from '../../src/domain/quickquiz';
import { baseQuestions, baseQuickQuizzes } from '../../src/content';
import type { Question } from '../../src/domain/types';

const L1 = 't6-c1-b1';
const KN = 'kn-' + L1;
let store: KeyValueStore;
let api: LocalApi;

async function setup() {
  store = memoryStore();
  api = new LocalApi(store);
  await api.setupFirstAdmin({ username: 'quantri', password: 'matkhau1', displayName: 'Quản trị' });
  await api.createTeacher({ username: 'gv.a', password: 'matkhau1', displayName: 'Cô A' });
  await api.createTeacher({ username: 'gv.b', password: 'matkhau1', displayName: 'Thầy B' });
  await api.login('gv.a', 'matkhau1');
  const lopA = await api.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 7 });
  await api.login('gv.b', 'matkhau1');
  await api.createClass({ name: '6A2', schoolYear: '2026–2027', validDays: 7 });
  await api.logout();
  const hs = (await api.register({ username: 'hs.an', password: 'matkhau1', displayName: 'An', guardianConsent: true, joinCode: lopA.joinCode })).user;
  await api.logout();
  return { lopA, hs };
}
const quizB1 = baseQuickQuizzes.find((q) => q.lessonId === L1)!;
const q = (id: string) => baseQuestions.find((x) => x.id === id)!;

describe('Nội dung và quy tắc đề', () => {
  it('mỗi bài học Toán 6 có đề 4 câu đúng cấu trúc, tổng 10 điểm', () => {
    expect(baseQuickQuizzes.length).toBe(22); // mọi bài học kì I (trừ ôn tập chương)
    for (const qz of baseQuickQuizzes) {
      expect(validateQuickQuiz(qz, q)).toEqual([]);
      expect(qz.points).toEqual([1, 1, 3, 5]);
      for (const id of qz.questionIds.slice(2)) {
        const e = q(id) as Question;
        expect(e.rubric!.reduce((s, r) => s + r.points, 0)).toBe(e.points);
      }
    }
  });
  it('báo lỗi khi tổng khác 10, sai loại câu, thiếu câu', () => {
    expect(validateQuickQuiz({ ...quizB1, points: [1, 1, 3, 4] }, q).join(' ')).toMatch(/Tổng điểm phải bằng 10/);
    expect(validateQuickQuiz({ ...quizB1, questionIds: [quizB1.questionIds[2], ...quizB1.questionIds.slice(1)] }, q).join(' ')).toMatch(/Câu 1 phải là câu trắc nghiệm/);
    expect(validateQuickQuiz({ ...quizB1, questionIds: quizB1.questionIds.slice(0, 3) }, q).join(' ')).toMatch(/đúng 4 câu/);
  });
  it('kiểm tra đáp số bằng quy tắc: tập hợp không phân biệt thứ tự, số theo cách viết Việt Nam', () => {
    const set = { label: 'B', kind: 'set' as const, accept: ['{6;7;8;9;10}'] };
    expect(checkFinalAnswer(set, '{ 10;6; 7 ;8;9 }')).toBe(true);
    expect(checkFinalAnswer(set, '6; 7; 8; 9; 10')).toBe(true);
    expect(checkFinalAnswer(set, 'B = {6;7;8;9;10}')).toBe(false); // cần ghi gọn, giáo viên vẫn xem lại
    expect(checkFinalAnswer(set, '{6;7;8;9}')).toBe(false);
    expect(checkFinalAnswer({ label: 'n', kind: 'number', accept: ['1023'] }, '1 023')).toBe(true);
    expect(checkFinalAnswer({ label: 'n', kind: 'number', accept: ['3990000'] }, '3.990.000')).toBe(true);
    expect(checkFinalAnswer({ label: 'n', kind: 'number', accept: ['27'] }, '')).toBeNull();
  });
  it('hướng dẫn chấm co giãn khi giáo viên đổi điểm câu, tổng vẫn đúng', () => {
    const e = q('kn-t6-c1-b1-c4');
    const r = scaledRubric(e, 4);
    expect(r.reduce((s, x) => s + x.points, 0)).toBe(4);
    expect(r.every((x) => Math.round(x.points * 4) === x.points * 4)).toBe(true);
  });
});

describe('Luồng duyệt – làm bài – chấm', () => {
  let ctx: Awaited<ReturnType<typeof setup>>;
  beforeEach(async () => { ctx = await setup(); });

  it('đề nháp (chưa duyệt) không hiện với học sinh; học sinh không duyệt được', async () => {
    await api.login('hs.an', 'matkhau1');
    expect(await api.listQuickQuizzes()).toEqual([]);
    expect((await api.listAssessments()).some((a) => a.id === KN)).toBe(false);
    await expect(api.startAssessment(KN)).rejects.toThrow(/Không tìm thấy/);
    await expect(api.saveQuickQuiz({ ...quizB1, status: 'published' })).rejects.toThrow(/quyền/);
  });

  it('giáo viên duyệt: 4 câu được xuất bản, điểm theo đề; học sinh không nhận được đáp án, lời giải, hướng dẫn chấm', async () => {
    await api.login('gv.a', 'matkhau1');
    await expect(api.saveQuickQuiz({ ...quizB1, points: [1, 1, 3, 4], status: 'published' })).rejects.toThrow(/Tổng điểm/);
    await api.saveQuickQuiz({ ...quizB1, points: [1, 1, 4, 4], status: 'published' });
    const pub = (await api.listQuestions({ ids: quizB1.questionIds })).map((x) => x.status);
    expect(pub).toEqual(['published', 'published', 'published', 'published']);
    await api.login('hs.an', 'matkhau1');
    const { attempt, questions } = await api.startAssessment(KN);
    expect(questions.map((x) => x.points)).toEqual([1, 1, 4, 4]);
    const raw = JSON.stringify(questions);
    expect(raw).not.toMatch(/"answer"|"solution"|"rubric"|"finalAnswer"|"hints"/);
    expect(questions[2].finalLabel).toMatch(/Tập hợp/);
    await expect(api.getAttemptReview(attempt.id)).rejects.toThrow(/chưa nộp/);
  });

  it('lưu nháp, đăng nhập lại vẫn còn; nộp: trắc nghiệm tự chấm, tự luận chờ chấm, câu bỏ trống 0 điểm', async () => {
    await api.login('gv.a', 'matkhau1');
    await api.saveQuickQuiz({ ...quizB1, status: 'published' });
    await api.login('hs.an', 'matkhau1');
    const { attempt, questions } = await api.startAssessment(KN);
    const [c1, c2, c3, c4] = questions.map((x) => x.id);
    await api.saveAssessmentDraft(attempt.id, { [c1]: 0, [c3]: { work: 'B = {6;7;8;9;10}', final: '{10; 9; 8; 7; 6}' } });
    await api.logout();
    await api.login('hs.an', 'matkhau1');
    const again = await api.startAssessment(KN);
    expect(again.attempt.id).toBe(attempt.id);
    expect(again.attempt.answers.find((a) => a.questionId === c3)!.response).toEqual({ work: 'B = {6;7;8;9;10}', final: '{10; 9; 8; 7; 6}' });
    const done = await api.submitAssessment(attempt.id, { [c1]: 0, [c2]: 0, [c3]: { work: 'B = {6;7;8;9;10}', final: '{10; 9; 8; 7; 6}' }, [c4]: { work: '', final: '' } });
    const by = Object.fromEntries(done.answers.map((a) => [a.questionId, a]));
    expect(by[c1].correct).toBe(true); // A: 4 ∈ A
    expect(by[c2].correct).toBe(false); // đáp án đúng là C
    expect(by[c3]).toMatchObject({ correct: null, earned: 0, finalCheck: true, suggested: 1 });
    expect(by[c4]).toMatchObject({ correct: false, earned: 0 });
    expect(done.pendingSelfGrade).toBe(1);
    const types = Object.fromEntries(questions.map((x) => [x.id, x.type])) as Record<string, Question['type']>;
    const s = quickSummary(done, types);
    expect(s).toMatchObject({ mcScore: 1, mcMax: 2, allGraded: false, total: null });
    expect(s.states).toEqual(['cho-cham', 'bo-trong']);
    // nộp lặp không tạo bản ghi mới, không đổi kết quả
    const dup = await api.submitAssessment(attempt.id, {});
    expect(dup.score).toBe(done.score);
  });

  it('tự chấm (tham khảo) → giáo viên chấm chính thức; giáo viên lớp khác không chấm được; làm lại không ghi đè lần cũ', async () => {
    await api.login('gv.a', 'matkhau1');
    await api.saveQuickQuiz({ ...quizB1, status: 'published' });
    await api.login('hs.an', 'matkhau1');
    const { attempt, questions } = await api.startAssessment(KN);
    const [c1, c2, c3, c4] = questions.map((x) => x.id);
    await api.submitAssessment(attempt.id, { [c1]: 0, [c2]: 2, [c3]: { work: 'Liệt kê và tính chất', final: '{6;7;8;9;10}' }, [c4]: { work: 'C = {14;23;32;41;50}', final: '5' } });
    await expect(api.selfGradeRubric(attempt.id, c3, [2, 1, 0.5, 0.5])).rejects.toThrow(/Ý 1/);
    const self = await api.selfGradeRubric(attempt.id, c3, [1, 1, 0.5, 0]);
    expect(self.answers.find((a) => a.questionId === c3)).toMatchObject({ gradedBy: 'hoc-sinh', earned: 2.5 });
    await api.login('gv.b', 'matkhau1');
    await expect(api.gradeEssay(attempt.id, c4, { scores: [2, 1, 2], feedback: '' })).rejects.toThrow(/quyền/);
    await api.login('gv.a', 'matkhau1');
    await api.gradeEssay(attempt.id, c3, { scores: [1, 1, 0.5, 0.5], feedback: 'Tốt' });
    const g = await api.gradeEssay(attempt.id, c4, { scores: [2, 1, 1.5], feedback: 'Câu c thiếu số 50.' });
    expect(g.score).toBe(1 + 1 + 3 + 4.5);
    expect(g.pendingSelfGrade).toBe(0);
    const rows = await api.listQuickQuizResults({ classId: ctx.lopA.id });
    expect(rows[0]).toMatchObject({ total: 9.5, official: true, pending: 0, attemptNo: 1, student: { studentCode: 'TM.HS.001' } });
    await api.login('hs.an', 'matkhau1');
    await expect(api.selfGradeRubric(attempt.id, c4, [2, 1, 2])).rejects.toThrow(/Giáo viên đã chấm/);
    const review = await api.getAttemptReview(attempt.id);
    expect(review.attempt.answers.find((a) => a.questionId === c4)!.feedback).toBe('Câu c thiếu số 50.');
    // Làm lại: lần mới, lần cũ giữ nguyên
    const second = await api.startAssessment(KN);
    expect(second.attempt.id).not.toBe(attempt.id);
    await api.submitAssessment(second.attempt.id, { [c1]: 0, [c2]: 2 });
    const mine = (await api.listMyAttempts()).filter((a) => a.activityId === KN);
    expect(mine.length).toBe(2);
    expect(mine.find((a) => a.id === attempt.id)!.score).toBe(9.5);
    await api.login('gv.a', 'matkhau1');
    expect((await api.listQuickQuizResults({ lessonId: L1 })).map((r) => r.attemptNo).sort()).toEqual([1, 2]);
  });

  it('ẩn đề: học sinh không mở được nữa nhưng kết quả cũ vẫn xem được', async () => {
    await api.login('gv.a', 'matkhau1');
    await api.saveQuickQuiz({ ...quizB1, status: 'published' });
    await api.login('hs.an', 'matkhau1');
    const { attempt } = await api.startAssessment(KN);
    await api.submitAssessment(attempt.id, {});
    await api.login('gv.a', 'matkhau1');
    await api.saveQuickQuiz({ ...quizB1, status: 'hidden' });
    await api.login('hs.an', 'matkhau1');
    await expect(api.startAssessment(KN)).rejects.toThrow(/Không tìm thấy/);
    expect((await api.getAttemptReview(attempt.id)).attempt.id).toBe(attempt.id);
  });
});
