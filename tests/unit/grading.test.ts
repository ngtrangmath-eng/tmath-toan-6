import { describe, expect, it } from 'vitest';
import { applySelfGrade, gradeAnswer, parseVietnameseNumber, seededShuffle, summarize } from '../../src/domain/grading';
import type { Question } from '../../src/domain/types';

const q = (over: Partial<Question>): Question => ({
  id: 'q', chapter: 1, lessonId: null, difficulty: 'co-ban', type: 'single', stem: [], solution: [], hints: [], version: 1, status: 'published', gameEligible: true, ...over,
});

describe('chấm điểm', () => {
  it('đọc số theo cách viết Việt Nam', () => {
    expect(parseVietnameseNumber('8 440 000')).toBe(8440000);
    expect(parseVietnameseNumber('8.440.000')).toBe(8440000);
    expect(parseVietnameseNumber('2,5')).toBe(2.5);
    expect(parseVietnameseNumber('x = 17')).toBe(17);
    expect(parseVietnameseNumber('mười')).toBeNull();
  });

  it('chấm trắc nghiệm và trả lời ngắn', () => {
    expect(gradeAnswer(q({ answer: 2 }), 2).correct).toBe(true);
    expect(gradeAnswer(q({ answer: 2 }), 1).correct).toBe(false);
    expect(gradeAnswer(q({ type: 'short', answer: '600' }), ' 600 ').correct).toBe(true);
    expect(gradeAnswer(q({ type: 'short', answer: '8\\,440\\,000' }), '8.440.000').correct).toBe(true);
    expect(gradeAnswer(q({ type: 'short', answer: '108' }), '').correct).toBe(false);
  });

  it('chấm đúng/sai theo từng phát biểu', () => {
    const r = gradeAnswer(q({ type: 'true-false', answer: [true, false, true, true] }), [true, false, false, true], 1);
    expect(r.correct).toBe(false);
    expect(r.earned).toBe(0.75);
  });

  it('câu tự luận chờ tự chấm, không bị tính là sai', () => {
    const r = gradeAnswer(q({ type: 'essay' }), 'bài làm', 5);
    expect(r).toEqual({ correct: null, earned: 0, max: 5 });
    const graded = applySelfGrade({ questionId: 'q', version: 1, response: 'x', usedHints: 0, ...r }, 'mot-phan');
    expect(graded.earned).toBe(2.5);
    expect(summarize([graded]).pendingSelfGrade).toBe(0);
  });

  it('trộn có hạt giống cho kết quả tái lập được', () => {
    const a = [1, 2, 3, 4, 5, 6];
    expect(seededShuffle(a, 'x')).toEqual(seededShuffle(a, 'x'));
    expect(seededShuffle(a, 'x').sort()).toEqual(a);
  });
});
