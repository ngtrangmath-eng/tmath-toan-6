import type { StudentData } from './insights';
import type { Curriculum, LessonProgress } from './types';

/** Ngày học tính theo giờ Việt Nam, không phụ thuộc múi giờ thiết bị. */
export function studyDate(value: string | number | Date = new Date()): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  return new Date(date.getTime() + 7 * 60 * 60_000).toISOString().slice(0, 10);
}
const ordinal = (date: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
  const time = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date ? time / 86_400_000 : NaN;
};
const dateAt = (day: number) => new Date(day * 86_400_000).toISOString().slice(0, 10);

export function studyStreak(data: StudentData, now = new Date()) {
  const today = studyDate(now), todayNumber = ordinal(today);
  const dates = [
    ...data.progress.flatMap(p => [...(p.studyDates ?? []), studyDate(p.lastOpenedAt), ...(p.completedAt ? [studyDate(p.completedAt)] : [])]),
    ...data.attempts.filter(a => a.status === 'submitted' && a.submittedAt && a.answers.some(a => hasWork(a.response))).map(a => studyDate(a.submittedAt!)),
    ...data.games.filter(g => g.answers.length > 0).map(g => studyDate(g.finishedAt)),
    ...(data.gameRuns ?? []).filter(r => r.outcome !== 'dang-choi' && r.finishedAt && r.answers.length > 0).map(r => studyDate(r.finishedAt!)),
    ...data.journals.filter(j => j.learned.trim()).map(j => studyDate(j.createdAt)),
  ];
  const days = [...new Set(dates.map(ordinal).filter(d => Number.isFinite(d) && d <= todayNumber))].sort((a, b) => a - b);
  const active = new Set(days);
  let best = 0, run = 0;
  days.forEach((day, i) => { run = i > 0 && days[i - 1] === day - 1 ? run + 1 : 1; best = Math.max(best, run); });
  let current = 0;
  for (let day = active.has(todayNumber) ? todayNumber : todayNumber - 1; active.has(day); day--) current++;
  return {
    current, best, total: days.length, today, learnedToday: active.has(todayNumber),
    recent: Array.from({ length: 7 }, (_, i) => { const day = todayNumber - 6 + i; return { date: dateAt(day), active: active.has(day), today: day === todayNumber }; }),
  };
}
function hasWork(value: StudentData['attempts'][number]['answers'][number]['response']): boolean {
  if (value === null) return false;
  if (typeof value === 'number' || typeof value === 'boolean') return true;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.some(v => typeof v === 'boolean' || String(v).trim().length > 0);
  return !!(value.work.trim() || value.final.trim());
}

/** Thứ tự cố định theo học kì, chương và danh sách bài đã xuất bản. */
export function learningPath(cur: Curriculum, progress: LessonProgress[]) {
  const chapters = cur.semesters.flatMap(s => s.chapterIds.map(id => cur.chapters.find(c => c.id === id)).filter(c => !!c));
  const ids = [...new Set(chapters.flatMap(c => c.lessonIds))];
  const steps = ids.map(id => cur.lessons.find(l => l.id === id)).filter(l => l?.status === 'published').map(lesson => {
    const state = progress.find(p => p.lessonId === lesson!.id);
    return { lesson: lesson!, progress: state, done: state?.status === 'completed' };
  });
  const nextIndex = steps.findIndex(s => !s.done);
  const next = nextIndex < 0 ? null : steps[nextIndex];
  const done = steps.filter(s => s.done).length;
  const action = !next ? 'Xem thành tích' : next.progress?.status === 'needs_review' ? 'Ôn lại bài này' : next.progress ? 'Học tiếp' : 'Bắt đầu bài học';
  const nextTo = next ? `/tu-hoc/${next.lesson.id}${next.progress ? `?muc=${next.progress.lastSection}` : ''}` : '/ho-so?tab=thanh-tich';
  return { steps, next, nextIndex, done, total: steps.length, action, nextTo };
}
