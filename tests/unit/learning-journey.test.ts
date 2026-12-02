import { afterEach, describe, expect, it, vi } from 'vitest';
import { baseCurriculum } from '../../src/content';
import { learningPath, studyDate, studyStreak } from '../../src/domain/learning-journey';
import type { StudentData } from '../../src/domain/insights';
import type { LessonProgress } from '../../src/domain/types';
import { LocalApi, memoryStore } from '../../src/data/local';

const empty = (): StudentData => ({ progress: [], attempts: [], goals: [], journals: [], games: [], tutor: [] });
const progress = (id: string, patch: Partial<LessonProgress> = {}): LessonProgress => ({ userId: 's1', lessonId: id, status: 'in_progress', viewedSections: ['muc-tieu'], lastSection: 'trong-tam', personalGoal: '', selfRating: null, note: '', reviewCount: 0, lastOpenedAt: '2026-12-02T03:00:00Z', updatedAt: '2026-12-02T03:00:00Z', completedAt: null, ...patch });
afterEach(() => vi.useRealTimers());

describe('Lộ trình học cố định', () => {
  it('bắt đầu ở bài đầu, không nhảy qua khoảng trống khi đã mở bài xa hơn', () => {
    const start = learningPath(baseCurriculum, []);
    expect(start.next?.lesson.id).toBe('t6-c1-b1');
    const later = start.steps[5].lesson.id;
    expect(learningPath(baseCurriculum, [progress(later)]).next?.lesson.id).toBe(start.next?.lesson.id);
    const next = learningPath(baseCurriculum, [progress('t6-c1-b1', { status: 'completed' })]);
    expect(next.next?.lesson.id).toBe(start.steps[1].lesson.id);
    expect(next.done).toBe(1);
  });
  it('giữ đúng mục đang học và giữ bài cần ôn trong lộ trình', () => {
    const p = progress('t6-c1-b1');
    expect(learningPath(baseCurriculum, [p]).nextTo).toBe('/tu-hoc/t6-c1-b1?muc=trong-tam');
    const review = learningPath(baseCurriculum, [{ ...p, status: 'needs_review' }]);
    expect(review.done).toBe(0);
    expect(review.action).toBe('Ôn lại bài này');
  });
  it('loại bài ẩn, bài nháp và không đếm trùng; kết thúc không tạo đường dẫn bài rỗng', () => {
    const cur = { ...baseCurriculum, lessons: baseCurriculum.lessons.map(l => l.id === 't6-c1-b1' ? { ...l, status: 'hidden' as const } : l) };
    const path = learningPath(cur, []);
    expect(path.steps.some(s => s.lesson.id === 't6-c1-b1')).toBe(false);
    const finished = learningPath(cur, path.steps.map(s => progress(s.lesson.id, { status: 'completed' })));
    expect(finished.next).toBeNull(); expect(finished.done).toBe(finished.total);
    expect(finished.nextTo).toBe('/ho-so?tab=thanh-tich');
  });
});

describe('Chuỗi ngày học theo giờ Việt Nam', () => {
  const now = new Date('2026-12-02T03:00:00Z');
  it('chuyển ngày đúng ranh giới 0 giờ Việt Nam', () => {
    expect(studyDate('2026-12-01T16:59:59Z')).toBe('2026-12-01');
    expect(studyDate('2026-12-01T17:00:00Z')).toBe('2026-12-02');
    expect(studyDate('invalid')).toBe('');
  });
  it('đếm mỗi ngày một lần, giữ chuỗi hôm qua và bỏ ngày lỗi hoặc tương lai', () => {
    const d = empty();
    d.progress = [progress('b1', { lastOpenedAt: '2026-12-01T03:00Z', studyDates: ['2026-11-29', '2026-11-30', '2026-12-01', '2026-12-01', '2026-02-31', '2026-12-03'] })];
    const streak = studyStreak(d, now);
    expect(streak.current).toBe(3); expect(streak.best).toBe(3); expect(streak.total).toBe(3);
    expect(streak.learnedToday).toBe(false);
    d.progress.push(progress('b2'));
    expect(studyStreak(d, now).current).toBe(4);
    expect(studyStreak(d, now).recent.filter(d => d.active)).toHaveLength(4);
  });
  it('ngắt chuỗi khi bỏ ngày, vẫn giữ kỷ lục; đăng nhập không tạo ngày học', () => {
    const d = empty();
    expect(studyStreak(d, now).current).toBe(0);
    d.progress = [progress('b1', { lastOpenedAt: '2026-11-27T03:00Z', studyDates: ['2026-11-25', '2026-11-26', '2026-11-27'] })];
    const streak = studyStreak(d, now);
    expect(streak.current).toBe(0); expect(streak.best).toBe(3);
  });
  it('nhật ký dùng ngày tạo thực tế, không dùng ngày do học sinh điền lùi', () => {
    const d = empty();
    d.journals = [{ id: 'j', userId: 's1', date: '2026-11-30', learned: 'Tập hợp', confidence: 'da-hieu', lessonId: null, difficulty: '', nextAction: '', createdAt: now.toISOString(), updatedAt: now.toISOString() }];
    const streak = studyStreak(d, now);
    expect(streak.total).toBe(1); expect(streak.learnedToday).toBe(true); expect(streak.current).toBe(1);
  });
});

describe('Lưu tài khoản, vị trí và lịch sử nhiều ngày', () => {
  it('khôi phục phiên, không mất ngày cũ khi học lại; tách tiến độ từng học sinh', async () => {
    vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-11-30T03:00Z'));
    const store = memoryStore(), api = new LocalApi(store);
    const first = await api.register({ username: 'hs.lotrinh', password: 'matkhau1', displayName: 'An', guardianConsent: true });
    expect(studyStreak(await api.getStudentData()).total).toBe(0);
    await api.saveMyProgress('t6-c1-b1', { viewedSections: ['muc-tieu', 'trong-tam'], lastSection: 'trong-tam' });
    vi.setSystemTime(new Date('2026-12-01T03:00Z'));
    const reopened = new LocalApi(store);
    expect((await reopened.getSession())?.id).toBe(first.user.id);
    await reopened.saveMyProgress('t6-c1-b1', { lastSection: 'vi-du' });
    await reopened.saveMyProgress('t6-c1-b1', { lastSection: 'tong-ket', studyDates: ['2026-11-01'] });
    const saved = await reopened.getMyProgress('t6-c1-b1');
    expect(saved?.studyDates).toEqual(['2026-11-30', '2026-12-01']);
    expect(learningPath(baseCurriculum, (await reopened.getStudentData()).progress).nextTo).toContain('muc=tong-ket');
    expect(studyStreak(await reopened.getStudentData()).current).toBe(2);
    await reopened.logout(); expect(await new LocalApi(store).getSession()).toBeNull();
    await reopened.register({ username: 'hs.haiban', password: 'matkhau1', displayName: 'Bình', guardianConsent: true });
    expect((await reopened.getStudentData()).progress).toHaveLength(0);
    expect(studyStreak(await reopened.getStudentData()).current).toBe(0);
    await reopened.login('hs.lotrinh', 'matkhau1');
    expect((await reopened.getMyProgress('t6-c1-b1'))?.lastSection).toBe('tong-ket');
    expect(store.get('tmath.v1.db')).not.toContain('matkhau1');
  });
});
