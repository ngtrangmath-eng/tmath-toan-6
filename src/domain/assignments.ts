import type { StudentData } from './insights';
import type { Notice } from './types';

export function assignmentProgress(notice: Notice, data: StudentData, now = new Date()) {
  const assignment = notice.assignment;
  if (!assignment) return { total: 0, done: 0, completed: false, overdue: false, items: [] };
  const items = [
    ...assignment.lessonIds.map(id => ({ id, kind: 'lesson' as const, done: data.progress.some(p => p.lessonId === id && p.status === 'completed'), at: data.progress.find(p => p.lessonId === id && p.status === 'completed')?.completedAt ?? null })),
    ...assignment.assessmentIds.map(id => {
      const attempt = data.attempts.filter(a => a.activityId === id && a.status === 'submitted' && a.submittedAt && a.submittedAt >= notice.createdAt).sort((a, b) => a.submittedAt!.localeCompare(b.submittedAt!))[0];
      return { id, kind: 'assessment' as const, done: !!attempt, at: attempt?.submittedAt ?? null };
    }),
  ];
  const done = items.filter(i => i.done).length, completed = items.length > 0 && done === items.length;
  const finishedAt = completed ? items.reduce((latest, item) => item.at && item.at > latest ? item.at : latest, notice.createdAt) : null;
  const overdue = !!assignment.dueAt && (finishedAt ? finishedAt > assignment.dueAt : now.getTime() > Date.parse(assignment.dueAt));
  return { items, total: items.length, done, completed, overdue };
}

export function dateTimeVN(value: string) {
  return new Date(value).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
}
