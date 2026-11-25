import { describe, expect, it } from 'vitest';
import { capResponse, essayParts, gradeAnswer, partsValue } from '../../src/domain/grading';
import { isAnswered } from '../../src/components/QuestionView';
import type { Question } from '../../src/domain/types';

const q = {
  id: 'x', type: 'essay', chapter: 1, lessonId: null, difficulty: null, solution: [], hints: [], version: 1, status: 'published', gameEligible: false,
  stem: [
    { t: 'p', text: 'Thực hiện phép tính.' },
    { t: 'list', lettered: true, items: [[{ t: 'p', text: '$1+1$' }], [{ t: 'p', text: '$2+2$' }]] },
    { t: 'p', text: '(2,0 điểm)' },
  ],
} as unknown as Question;

describe('Tự luận nhiều ý: mỗi ý một khung làm bài', () => {
  it('tách đúng các ý a), b) và giữ phần đề còn lại', () => {
    const s = essayParts(q)!;
    expect(s.parts).toHaveLength(2);
    expect(s.before.map((b) => b.t)).toEqual(['p', 'p']);
  });
  it('câu không có ý a), b) thì dùng một khung', () => {
    expect(essayParts({ ...q, stem: [{ t: 'p', text: 'Tính.' }] } as Question)).toBeNull();
    expect(essayParts({ ...q, type: 'single' } as Question)).toBeNull();
  });
  it('bài làm cũ (một chuỗi) vẫn giữ, đưa vào ý đầu', () => {
    expect(partsValue('cũ', 2)).toEqual(['cũ', '']);
    expect(partsValue(['a', 'b', 'c'], 2)).toEqual(['a', 'b']);
    expect(partsValue(null, 3)).toEqual(['', '', '']);
  });
  it('đếm câu đã làm và chấm: tự luận nhiều ý chờ tự chấm', () => {
    expect(isAnswered(q, ['', ''])).toBe(false);
    expect(isAnswered(q, ['', 'x'])).toBe(true);
    expect(gradeAnswer(q, ['x', 'y'], 2).correct).toBeNull();
  });
  it('máy chủ giới hạn độ dài từng ý', () => {
    const r = capResponse(['a'.repeat(7000), 'b']) as string[];
    expect(r[0].length).toBe(6000);
    expect(r[1]).toBe('b');
  });
});
