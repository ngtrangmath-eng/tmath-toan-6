import type { AttemptAnswer, Question } from './types';

/** Chuẩn hóa câu trả lời số theo cách viết của học sinh Việt Nam (dấu phẩy thập phân, dấu chấm/khoảng trắng ngăn cách hàng nghìn). */
export function parseVietnameseNumber(input: string): number | null {
  let s = input
    .normalize('NFC')
    .replace(/[−–]/g, '-')
    .replace(/\\[,;:! ]/g, '')
    .replace(/[\s   ]/g, '')
    .replace(/^[a-zA-Z]\s*=/, '')
    .replace(/[.。]$/, '');
  if (!s) return null;
  const hasComma = s.includes(',');
  const hasDot = s.includes('.');
  if (hasComma && hasDot) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (hasComma) {
    if (/^-?\d{1,3}(,\d{3}){2,}$/.test(s)) s = s.replace(/,/g, '');
    else s = s.replace(',', '.');
  } else if (hasDot && /^-?\d{1,3}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, '');
  }
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
  return Number(s);
}

function normalizeText(s: string): string {
  return s.normalize('NFC').toLowerCase().replace(/[\s  $]/g, '').replace(/\\[,;: ]/g, '');
}

export function isShortAnswerCorrect(expected: string, response: string): boolean {
  const a = parseVietnameseNumber(expected);
  const b = parseVietnameseNumber(response);
  if (a !== null && b !== null) return Math.abs(a - b) < 1e-9;
  return normalizeText(expected) === normalizeText(response) && normalizeText(response) !== '';
}

export function maxPoints(q: Question, usePoints: boolean): number {
  return usePoints && q.points ? q.points : 1;
}

/**
 * Chấm một câu. Câu tự luận trả về correct = null (chờ học sinh tự chấm theo lời giải
 * hoặc giáo viên chấm) – không tự động coi là sai.
 */
export function gradeAnswer(q: Question, response: AttemptAnswer['response'], max = 1): Pick<AttemptAnswer, 'correct' | 'earned' | 'max'> {
  if (response === null || response === undefined || response === '') {
    return { correct: q.type === 'essay' ? null : false, earned: 0, max };
  }
  switch (q.type) {
    case 'single': {
      const ok = response === q.answer;
      return { correct: ok, earned: ok ? max : 0, max };
    }
    case 'true-false': {
      const key = q.answer as boolean[];
      const resp = response as boolean[];
      if (!Array.isArray(resp) || resp.length !== key.length || resp.some((x) => typeof x !== 'boolean')) {
        return { correct: false, earned: 0, max };
      }
      const right = key.filter((k, i) => k === resp[i]).length;
      return { correct: right === key.length, earned: Math.round((right / key.length) * max * 100) / 100, max };
    }
    case 'short': {
      const final = response && typeof response === 'object' && !Array.isArray(response) ? response.final : response;
      const ok = isShortAnswerCorrect(String(q.answer ?? ''), String(final));
      return { correct: ok, earned: ok ? max : 0, max };
    }
    case 'essay':
      return { correct: null, earned: 0, max };
  }
}

export function applySelfGrade(a: AttemptAnswer, grade: NonNullable<AttemptAnswer['selfGrade']>): AttemptAnswer {
  const earned = grade === 'dung' ? a.max : grade === 'mot-phan' ? Math.round((a.max / 2) * 100) / 100 : 0;
  return { ...a, selfGrade: grade, earned, correct: grade === 'dung' };
}

export function summarize(answers: AttemptAnswer[]) {
  const score = Math.round(answers.reduce((s, a) => s + a.earned, 0) * 100) / 100;
  const maxScore = Math.round(answers.reduce((s, a) => s + a.max, 0) * 100) / 100;
  const pendingSelfGrade = answers.filter((a) => a.correct === null && !a.selfGrade).length;
  return { score, maxScore, pendingSelfGrade };
}

/** Trộn có hạt giống (để mỗi lượt làm có thứ tự ổn định, tái lập được). */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rand = () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Giới hạn độ dài câu trả lời phía máy chủ (bài tự luận có công thức dài hơn chữ thường). */
export const RESPONSE_TEXT_MAX = 6000;
export function capResponse(r: AttemptAnswer['response']): AttemptAnswer['response'] {
  if (typeof r === 'string') return r.slice(0, RESPONSE_TEXT_MAX);
  if (Array.isArray(r)) return (r.slice(0, 50) as unknown[]).map((x) => (typeof x === 'string' ? x.slice(0, RESPONSE_TEXT_MAX) : x)) as typeof r;
  if (r && typeof r === 'object') return { work: String(r.work ?? '').slice(0, RESPONSE_TEXT_MAX), final: String(r.final ?? '').slice(0, 200) };
  return r;
}

/** Câu tự luận có các ý a), b), c): trả về danh sách ý (mỗi ý có khung làm bài riêng), hoặc null nếu câu chỉ có một ý. */
export function essayParts(q: Pick<Question, 'type' | 'stem'>): { before: Question['stem']; parts: Question['stem'][] } | null {
  if (q.type !== 'essay') return null;
  const i = q.stem.findIndex((b) => b.t === 'list' && b.lettered);
  if (i < 0) return null;
  const list = q.stem[i] as Extract<Question['stem'][number], { t: 'list' }>;
  if (list.items.length < 2) return null;
  return { before: [...q.stem.slice(0, i), ...q.stem.slice(i + 1)], parts: list.items };
}

/** Đưa bài làm (chuỗi cũ, mảng theo ý) về mảng đúng số ý – chuỗi cũ được giữ ở ý đầu tiên. */
export function partsValue(v: AttemptAnswer['response'], n: number): string[] {
  const arr = Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x : '')) : typeof v === 'string' ? [v] : [];
  return Array.from({ length: n }, (_, i) => arr[i] ?? '');
}
