import { afterEach, describe, expect, it, vi } from 'vitest';
import katex from 'katex';
import { readFileSync } from 'node:fs';
import { baseAssessments, baseQuestions } from '../../src/content';
import { LocalApi, memoryStore } from '../../src/data/local';
import { isMockExam } from '../../src/domain/mock-exams';
import type { AttemptAnswer, Block } from '../../src/domain/types';
import figuresFile from '../../src/content/data/content/figures.json';
import assetsFile from '../../src/content/data/content/assets.json';

const exams = baseAssessments.filter(isMockExam);
const questions = baseQuestions.filter(q => q.id.startsWith('thi-thu-hk1-2026-'));
function walk(blocks: Block[], check: (b: Block) => void) {
  for (const block of blocks) {
    check(block);
    if ('children' in block) walk(block.children, check);
    if (block.t === 'list') block.items.forEach(item => walk(item, check));
  }
}
afterEach(() => vi.useRealTimers());

describe('Hai đề thi thử HKI từ LaTeX của giáo viên', () => {
  it('giữ đúng thứ tự, đáp án và thang điểm 2 trắc nghiệm + 8 tự luận', () => {
    expect(exams).toHaveLength(2);
    expect(questions).toHaveLength(26);
    for (const exam of exams) {
      expect(exam.status).toBe('published');
      expect(exam.durationMinutes).toBe(90);
      expect(exam.shuffle).toBe(false);
      const qs = exam.questionIds.map(id => questions.find(q => q.id === id)!);
      expect(qs).toHaveLength(13);
      expect(qs.slice(0, 8).map(q => q.type)).toEqual(Array(8).fill('single'));
      expect(qs.slice(0, 8).map(q => q.answer)).toEqual([1, 3, 0, 2, 1, 3, 0, 2]);
      expect(qs.slice(0, 8).reduce((s, q) => s + exam.points![q.id], 0)).toBe(2);
      expect(qs.slice(8).map(q => q.type)).toEqual(Array(5).fill('essay'));
      expect(qs.slice(8).map(q => exam.points![q.id])).toEqual([2.25, 1.25, 1, 1.5, 2]);
      for (const q of qs) {
        expect(q.solution.length).toBeGreaterThan(0);
        if (q.type === 'essay') expect(q.rubric!.reduce((s, r) => s + r.points, 0)).toBeCloseTo(exam.points![q.id]);
      }
    }
  });

  it('dựng được mọi công thức, hình SVG và tham chiếu trong đề và lời giải', () => {
    const figures = new Set<string>();
    let mathCount = 0;
    const math = (tex: string) => { mathCount++; expect(() => katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }), tex).not.toThrow(); };
    const text = (value: string) => { for (const match of value.matchAll(/\$([^$]+)\$/g)) math(match[1]); };
    for (const q of questions) {
      q.options?.forEach(text);
      q.rubric?.forEach(r => text(r.text));
      walk([...q.stem, ...q.solution], b => {
        if (b.t === 'math') math(b.tex);
        if ('text' in b) text(b.text);
        if (b.t === 'table') b.rows.flat().forEach(c => text(c.text));
        if (b.t === 'figure') {
          figures.add(b.id);
          const figure = figuresFile.data.items.find(f => f.id === b.id);
          expect(figure?.engine).toBe('svg');
          const asset = assetsFile.data.find(a => a.id === figure?.asset);
          expect(asset?.mime).toBe('image/svg+xml');
          const svg = readFileSync(new URL(`../../src/content/data/content/assets/${asset!.file}`, import.meta.url), 'utf8');
          expect(svg).toContain('<svg');
          expect(svg).not.toMatch(/<script|<foreignObject/i);
        }
      });
    }
    expect(figures.size).toBe(9);
    expect(mathCount).toBeGreaterThan(100);
  });

  it.each(exams.map(e => [e.id]))('lưu, khôi phục, nộp và tự chấm đúng 10 điểm: %s', async id => {
    const store = memoryStore();
    const api = new LocalApi(store);
    await api.register({ username: 'hs.thithu', password: 'matkhau1', displayName: 'An', grade: 6, guardianConsent: true });
    const started = await api.startAssessment(id);
    expect(new Date(started.attempt.deadlineAt!).getTime() - new Date(started.attempt.startedAt).getTime()).toBe(90 * 60_000);
    for (const q of started.questions) for (const key of ['answer', 'solution', 'rubric', 'hints']) expect(q).not.toHaveProperty(key);
    await expect(api.getAttemptReview(started.attempt.id)).rejects.toThrow(/chưa nộp/);
    const responses: Record<string, AttemptAnswer['response']> = {};
    started.questions.forEach(q => { responses[q.id] = q.type === 'single' ? questions.find(original => original.id === q.id)!.answer as number : ['Ý a', 'Ý b', 'Ý c']; });
    await api.saveAssessmentDraft(started.attempt.id, responses);
    const reopened = new LocalApi(store);
    const resumed = await reopened.startAssessment(id);
    expect(resumed.attempt.id).toBe(started.attempt.id);
    expect(resumed.attempt.answers.find(a => a.questionId.endsWith('-c9'))?.response).toEqual(['Ý a', 'Ý b', 'Ý c']);
    const submitted = await reopened.submitAssessment(resumed.attempt.id, responses);
    expect(submitted.score).toBe(2);
    expect(submitted.maxScore).toBe(10);
    expect(submitted.pendingSelfGrade).toBe(5);
    const review = await reopened.getAttemptReview(submitted.id);
    expect(review.questions.filter(q => q.rubric?.length)).toHaveLength(5);
    expect((await reopened.submitAssessment(submitted.id, {})).score).toBe(2);
    let result = submitted;
    for (const q of review.questions.filter(q => q.type === 'essay')) result = await reopened.selfGrade(submitted.id, q.id, 'dung');
    expect(result.score).toBe(10);
    expect(result.pendingSelfGrade).toBe(0);
    expect((await reopened.listMyAttempts()).filter(a => a.activityId === id)).toHaveLength(1);
  });

  it('hết hạn vẫn giữ đáp án nháp và cho tạo lượt thi mới', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    const api = new LocalApi(memoryStore());
    await api.register({ username: 'hs.hethan', password: 'matkhau1', displayName: 'Bình', guardianConsent: true });
    const first = await api.startAssessment(exams[0].id);
    await api.saveAssessmentDraft(first.attempt.id, { [first.questions[0].id]: 1 });
    vi.setSystemTime(Date.now() + 91 * 60_000);
    const second = await api.startAssessment(exams[0].id);
    expect(second.attempt.id).not.toBe(first.attempt.id);
    const previous = await api.getAttemptReview(first.attempt.id);
    expect(previous.attempt.status).toBe('submitted');
    expect(previous.attempt.answers[0].earned).toBe(0.25);
  });
});
