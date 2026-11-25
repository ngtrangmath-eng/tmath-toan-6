// "Kiểm tra nhanh – Em đã hiểu bài chưa?": quy tắc đề 4 câu, điểm, chấm đáp số bằng quy tắc và trạng thái chấm.
import { isShortAnswerCorrect, parseVietnameseNumber } from './grading';
import type { Attempt, AttemptAnswer, EssayResponse, Question, QuickQuiz, RubricItem } from './types';

export const QUICK_DEFAULT_POINTS = [1, 1, 3, 5];
export const QUICK_SLOT_TYPES: Question['type'][] = ['single', 'single', 'essay', 'essay'];
export const QUICK_SLOT_LABELS = ['Câu 1 – Trắc nghiệm', 'Câu 2 – Trắc nghiệm', 'Câu 3 – Tự luận (trình bày cách giải)', 'Câu 4 – Tự luận (vận dụng / phân hóa)'];
export const quickAssessmentId = (lessonId: string) => `kn-${lessonId}`;

/** Kiểm tra cấu trúc đề; trả về danh sách lỗi (rỗng = hợp lệ). */
export function validateQuickQuiz(quiz: Pick<QuickQuiz, 'questionIds' | 'points'>, find: (id: string) => Question | undefined): string[] {
  const errs: string[] = [];
  if (quiz.questionIds.length !== 4) errs.push('Đề kiểm tra nhanh cần đúng 4 câu.');
  if (quiz.points.length !== 4) errs.push('Cần điểm cho đủ 4 câu.');
  if (quiz.points.some((x) => !(x > 0) || Math.round(x * 4) !== x * 4)) errs.push('Điểm mỗi câu phải lớn hơn 0 và chia hết cho 0,25.');
  const total = Math.round(quiz.points.reduce((s, x) => s + x, 0) * 100) / 100;
  if (total !== 10) errs.push(`Tổng điểm phải bằng 10 (hiện là ${String(total).replace('.', ',')}).`);
  if (new Set(quiz.questionIds).size !== quiz.questionIds.length) errs.push('Không dùng một câu hỏi hai lần.');
  quiz.questionIds.forEach((id, i) => {
    const q = find(id);
    if (!q) return errs.push(`Câu ${i + 1}: chưa chọn câu hỏi.`);
    if (q.type !== QUICK_SLOT_TYPES[i]) errs.push(`Câu ${i + 1} phải là câu ${QUICK_SLOT_TYPES[i] === 'single' ? 'trắc nghiệm 1 đáp án' : 'tự luận'}.`);
    if (q.type === 'single' && (q.options?.length ?? 0) !== 4) errs.push(`Câu ${i + 1}: câu trắc nghiệm cần đúng 4 phương án A, B, C, D.`);
  });
  return errs;
}

/** Hướng dẫn chấm co giãn theo điểm câu trong đề (điểm thành phần làm tròn 0,25). */
export function scaledRubric(q: Pick<Question, 'rubric' | 'points'>, max: number): RubricItem[] {
  const items = q.rubric?.length ? q.rubric : [{ text: 'Lời giải đúng, đầy đủ', points: max }];
  const base = items.reduce((s, r) => s + r.points, 0) || max;
  if (Math.abs(base - max) < 1e-9) return items;
  const scaled = items.map((r) => ({ ...r, points: Math.round(((r.points * max) / base) * 4) / 4 }));
  const diff = Math.round((max - scaled.reduce((s, r) => s + r.points, 0)) * 100) / 100;
  scaled[scaled.length - 1].points = Math.round((scaled[scaled.length - 1].points + diff) * 100) / 100;
  return scaled;
}

function normSetItems(s: string): string[] | null {
  const m = /^\s*\{?([^{}]*)\}?\s*$/.exec(s.replace(/\\[{}]/g, (x) => x[1]).replace(/\$/g, ''));
  if (!m) return null;
  const parts = m[1].split(/[;]/).map((x) => x.trim()).filter(Boolean);
  if (!parts.length) return null;
  return parts.map((x) => {
    const n = parseVietnameseNumber(x);
    return n !== null ? String(n) : x.normalize('NFC').toLowerCase().replace(/\s+/g, '');
  }).sort();
}

/** Kiểm tra đáp số bằng quy tắc (số theo cách viết Việt Nam; tập hợp không phân biệt thứ tự, ngăn cách bằng ;). */
export function checkFinalAnswer(spec: NonNullable<Question['finalAnswer']>, value: string): boolean | null {
  const v = value.trim();
  if (!v) return null;
  if (spec.kind === 'set') {
    const got = normSetItems(v);
    if (!got) return false;
    return spec.accept.some((a) => { const want = normSetItems(a); return !!want && want.length === got.length && want.every((x, i) => x === got[i]); });
  }
  return spec.accept.some((a) => isShortAnswerCorrect(a, v));
}

export function asEssay(r: AttemptAnswer['response']): EssayResponse {
  if (r && typeof r === 'object' && !Array.isArray(r)) return r;
  return { work: typeof r === 'string' ? r : '', final: '' };
}

/** Gợi ý điểm (KHÔNG phải điểm chính thức): ý gắn với đáp số được gợi ý đủ điểm nếu đáp số đúng. */
export function suggestEssay(q: Question, response: AttemptAnswer['response'], max: number): Pick<AttemptAnswer, 'finalCheck' | 'suggested'> {
  if (!q.finalAnswer) return { finalCheck: null, suggested: 0 };
  const ok = checkFinalAnswer(q.finalAnswer, asEssay(response).final);
  const rubric = scaledRubric(q, max);
  const finalPts = rubric.filter((r) => r.final).reduce((s, r) => s + r.points, 0);
  return { finalCheck: ok, suggested: ok ? finalPts : 0 };
}

export type EssayState = 'cho-cham' | 'hoc-sinh' | 'giao-vien' | 'bo-trong';
export function essayState(a: AttemptAnswer): EssayState {
  if (a.gradedBy === 'giao-vien') return 'giao-vien';
  if (a.gradedBy === 'hoc-sinh') return 'hoc-sinh';
  const r = asEssay(a.response);
  if (!r.work.trim() && !r.final.trim()) return 'bo-trong';
  return 'cho-cham';
}
export const ESSAY_STATE_LABELS: Record<EssayState, string> = {
  'cho-cham': 'Chờ chấm',
  'hoc-sinh': 'Em đã tự chấm (tham khảo)',
  'giao-vien': 'Giáo viên đã chấm',
  'bo-trong': 'Bỏ trống – 0 điểm',
};

/** Tổng hợp kết quả một lượt Kiểm tra nhanh. */
export function quickSummary(at: Attempt, types: Record<string, Question['type']>) {
  const mc = at.answers.filter((a) => types[a.questionId] !== 'essay');
  const essays = at.answers.filter((a) => types[a.questionId] === 'essay');
  const mcScore = mc.reduce((s, a) => s + a.earned, 0);
  const mcMax = mc.reduce((s, a) => s + a.max, 0);
  const states = essays.map(essayState);
  const allGraded = states.every((s) => s !== 'cho-cham');
  const official = states.every((s) => s === 'giao-vien' || s === 'bo-trong');
  const total = allGraded ? Math.round(at.answers.reduce((s, a) => s + a.earned, 0) * 100) / 100 : null;
  const seconds = at.submittedAt ? Math.max(0, Math.round((new Date(at.submittedAt).getTime() - new Date(at.startedAt).getTime()) / 1000)) : null;
  return { mcScore: Math.round(mcScore * 100) / 100, mcMax, essays, states, allGraded, official, total, seconds };
}

export function fmtPoints(x: number): string {
  return String(Math.round(x * 100) / 100).replace('.', ',');
}
