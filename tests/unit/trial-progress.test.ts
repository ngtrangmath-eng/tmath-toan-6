// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { clearTrial, consumeTutorQuota, readTrial, recordTrialLesson, TRIAL_LESSON_ID, TUTOR_DAILY_LIMIT, tutorRemaining } from '../../src/lib/trial';
import { recommend, type StudentData } from '../../src/domain/insights';
import type { Attempt, Curriculum, LessonSectionKey } from '../../src/domain/types';

beforeEach(() => {
  vi.stubEnv('TZ', 'Asia/Ho_Chi_Minh');
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-11-07T17:30:00.000Z'));
  clearTrial();
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs(); });

describe('Tiến độ bài học thử', () => {
  it('giữ mục đã xem, vị trí học và tự đánh giá khi mở lại', () => {
    recordTrialLesson(TRIAL_LESSON_ID, { section: 'muc-tieu' });
    recordTrialLesson(TRIAL_LESSON_ID, { section: 'trong-tam' });
    recordTrialLesson(TRIAL_LESSON_ID, { selfRating: 'can-luyen' });
    const stored = JSON.parse(localStorage.getItem('tmath.v1.trial')!);
    expect(stored.lesson).toMatchObject({ viewed: ['muc-tieu', 'trong-tam'], lastSection: 'trong-tam', selfRating: 'can-luyen' });
    expect(readTrial().lesson).toEqual(stored.lesson);
    expect(readTrial().done).not.toContain('bai-hoc');
  });

  it('hoàn thành sau đủ mục bắt buộc và tự đánh giá; mở rộng là tự chọn', () => {
    for (const section of ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'] as LessonSectionKey[]) recordTrialLesson(TRIAL_LESSON_ID, { section });
    expect(readTrial().done).not.toContain('bai-hoc');
    recordTrialLesson(TRIAL_LESSON_ID, { selfRating: 'da-hieu' });
    expect(readTrial().done).toEqual(['bai-hoc']);
    recordTrialLesson(TRIAL_LESSON_ID, { section: 'tong-ket' });
    expect(readTrial().done).toEqual(['bai-hoc']);
    expect(readTrial().lesson?.viewed).toHaveLength(4);
  });

  it('tự đánh giá trước vẫn hoàn thành khi xem đủ nội dung sau đó', () => {
    recordTrialLesson(TRIAL_LESSON_ID, { selfRating: 'da-hieu' });
    for (const section of ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'] as LessonSectionKey[]) recordTrialLesson(TRIAL_LESSON_ID, { section });
    expect(readTrial().done).toContain('bai-hoc');
  });

  it('xem và tự đánh giá bài khác không ghi đè bài mẫu để chuyển vào tài khoản', () => {
    recordTrialLesson(TRIAL_LESSON_ID, { section: 'vi-du', selfRating: 'can-luyen' });
    const before = readTrial();
    recordTrialLesson('t6-c1-b2', { section: 'trong-tam', selfRating: 'da-hieu' });
    expect(readTrial()).toEqual(before);
  });

  it('giới hạn Gia sư đổi ngày lúc nửa đêm ở Việt Nam', () => {
    expect(readTrial().tutorDay).toBe('2026-11-08');
    for (let i = 0; i < TUTOR_DAILY_LIMIT; i++) consumeTutorQuota();
    expect(consumeTutorQuota()).toBe(-1);
    vi.setSystemTime(new Date('2026-11-08T16:59:00.000Z'));
    expect(tutorRemaining()).toBe(0);
    vi.setSystemTime(new Date('2026-11-08T17:00:00.000Z'));
    expect(tutorRemaining()).toBe(TUTOR_DAILY_LIMIT);
  });
});

describe('Nhắc nhật ký theo ngày địa phương', () => {
  const cur: Curriculum = { subject: 'Toán', grade: 6, book: 'Kết nối tri thức với cuộc sống', semesters: [], chapters: [], lessons: [] };
  const data = (submittedAt: string): StudentData => ({
    progress: [], goals: [], journals: [], games: [], tutor: [],
    attempts: [{ status: 'submitted', activityType: 'practice', answers: [], submittedAt } as unknown as Attempt],
  });
  it('nhận bài làm buổi sáng dù dấu thời gian UTC thuộc ngày hôm trước', () => {
    expect(recommend(data('2026-11-07T17:15:00.000Z'), cur, () => null).some((r) => r.kind === 'reflect')).toBe(true);
  });
  it('không nhắc viết nhật ký hôm nay cho bài làm của ngày hôm qua', () => {
    expect(recommend(data('2026-11-07T16:59:00.000Z'), cur, () => null).some((r) => r.kind === 'reflect')).toBe(false);
  });
});
