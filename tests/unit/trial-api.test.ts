import { beforeEach, describe, expect, it } from 'vitest';
import { LocalApi, memoryStore } from '../../src/data/local';
import { baseQuestions, basePracticeSets } from '../../src/content';
import type { TrialData } from '../../src/lib/trial';

let api: LocalApi;
let code = '';
beforeEach(async () => {
  api = new LocalApi(memoryStore());
  await api.setupFirstAdmin({ username: 'quantri', password: 'matkhau1', displayName: 'QT' });
  code = (await api.createClass({ name: '6A', schoolYear: '', validDays: 5 })).joinCode;
  await api.logout();
});

const set1 = basePracticeSets.find((s) => s.id === 'luyen-chuong-1')!;
const mc = baseQuestions.find((q) => set1.questionIds.includes(q.id) && q.type === 'single')!;

const trial = (): TrialData => ({
  v: 1, startedAt: new Date().toISOString(), done: ['bai-hoc', 'luyen-tap'], tutorDay: '', tutorUsed: 0, lastInviteAt: null,
  lesson: { lessonId: 't6-c1-b1', viewed: ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket', 'tu-danh-gia'], selfRating: 'da-hieu' },
  attempts: [{ activityId: 'luyen-chuong-1', title: 'Luyện tập', lessonId: null, chapterId: 'chuong-1', questionIds: [mc.id], startedAt: new Date().toISOString(), finishedAt: new Date().toISOString(), answers: [{ questionId: mc.id, response: mc.answer as number, usedHints: 0 }] }],
  games: [],
});

describe('Học thử', () => {
  it('khách làm kiểm tra thử: không nhận đáp án trước khi chấm, chấm được không cần tài khoản', async () => {
    const qs = await api.getTrialQuiz();
    expect(qs.length).toBeGreaterThanOrEqual(5);
    for (const q of qs) { expect(q).not.toHaveProperty('answer'); expect(q).not.toHaveProperty('solution'); }
    const r = await api.gradeTrialQuiz({});
    expect(r.score).toBe(0);
    expect(r.maxScore).toBe(qs.length);
    expect(r.questions[0].solution.length).toBeGreaterThan(0);
  });

  it('khách không vào được dữ liệu lớp học chính thức', async () => {
    await expect(api.startAssessment('gk1-a')).rejects.toThrow(/đăng nhập/);
    await expect(api.getStudentData()).rejects.toThrow(/đăng nhập/);
    await expect(api.importTrial(trial())).rejects.toThrow(/đăng nhập/);
  });

  it('chuyển kết quả học thử vào tài khoản mới, chấm lại tại máy chủ', async () => {
    await api.register({ username: 'hsmoi', password: 'matkhau1', displayName: 'Mới', joinCode: code, guardianConsent: true });
    const t = trial();
    t.attempts[0].answers.push({ questionId: 'cau-khong-ton-tai', response: 1, usedHints: 0 });
    const r = await api.importTrial(t);
    expect(r).toEqual({ lessons: 1, attempts: 1, games: 0 });
    const d = await api.getStudentData();
    expect(d.progress[0]).toMatchObject({ lessonId: 't6-c1-b1', status: 'completed' });
    expect(d.attempts[0].answers).toHaveLength(1);
    expect(d.attempts[0].answers[0].correct).toBe(true);
    expect(d.attempts[0].title).toContain('học thử');
  });

  it('không ghép vào tài khoản đã có dữ liệu học tập', async () => {
    await api.register({ username: 'hscu', password: 'matkhau1', displayName: 'Cũ', joinCode: code, guardianConsent: true });
    await api.saveMyProgress('t6-c1-b2', { viewedSections: ['muc-tieu'] });
    await expect(api.importTrial(trial())).rejects.toThrow(/đã có dữ liệu/);
    const d = await api.getStudentData();
    expect(d.progress.map((p) => p.lessonId)).toEqual(['t6-c1-b2']);
  });
});
