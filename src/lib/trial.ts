// Tiến độ HỌC THỬ của khách (chưa đăng nhập): chỉ lưu trên thiết bị, không có thông tin cá nhân.
// Khi đăng ký, học sinh có thể đồng ý chuyển phần này sang tài khoản mới (api.importTrial).
import type { AttemptAnswer, LessonSectionKey, Confidence } from '../domain/types';
import type { SecretChestDetails } from '../domain/keywords';
import { localDate } from '../domain/insights';

export type TrialStep = 'bai-hoc' | 'luyen-tap' | 'kiem-tra' | 'tro-choi';

export interface TrialAttempt {
  activityId: string;
  title: string;
  lessonId: string | null;
  chapterId: string | null;
  questionIds: string[];
  answers: Pick<AttemptAnswer, 'questionId' | 'response' | 'usedHints' | 'selfGrade'>[];
  startedAt: string;
  finishedAt: string;
}

export interface TrialGame {
  scopeLabel: string;
  chapterId: string | null;
  startedAt: string;
  finishedAt: string;
  answers: { questionId: string; correct: boolean; usedHint: boolean }[];
  details: SecretChestDetails;
}

export interface TrialData {
  v: 1;
  startedAt: string;
  done: TrialStep[];
  lesson: { lessonId: string; viewed: LessonSectionKey[]; selfRating: Confidence | null; lastSection?: LessonSectionKey } | null;
  attempts: TrialAttempt[];
  games: TrialGame[];
  tutorDay: string;
  tutorUsed: number;
  lastInviteAt: string | null;
}

const KEY = 'tmath.v1.trial';
export const TRIAL_LESSON_ID = 't6-c1-b1';
export const TRIAL_PRACTICE_SET = 'luyen-chuong-1';
export const TUTOR_DAILY_LIMIT = 10;
const INVITE_GAP_MS = 15 * 60_000;

const today = () => localDate();
const empty = (): TrialData => ({ v: 1, startedAt: new Date().toISOString(), done: [], lesson: null, attempts: [], games: [], tutorDay: today(), tutorUsed: 0, lastInviteAt: null });

export function readTrial(): TrialData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw) as TrialData;
      if (d.v === 1) return { ...empty(), ...d };
    }
  } catch { /* trình duyệt chặn bộ nhớ: dùng dữ liệu tạm */ }
  return memory ?? (memory = empty());
}

let memory: TrialData | null = null;

function write(d: TrialData) {
  memory = d;
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* chỉ giữ trong phiên */ }
  window.dispatchEvent(new Event('tmath-trial'));
}

export function updateTrial(f: (d: TrialData) => TrialData) {
  write(f(readTrial()));
}

/** Chỉ bài mẫu thuộc hành trình học thử; xem bài khác không ghi đè kết quả này. */
export function recordTrialLesson(lessonId: string, patch: { section?: LessonSectionKey; selfRating?: Confidence }) {
  if (lessonId !== TRIAL_LESSON_ID) return;
  updateTrial((data) => {
    const previous = data.lesson?.lessonId === lessonId ? data.lesson : null;
    const lesson: NonNullable<TrialData['lesson']> = {
      lessonId,
      viewed: [...new Set([...(previous?.viewed ?? []), ...(patch.section ? [patch.section] : [])])],
      selfRating: patch.selfRating ?? previous?.selfRating ?? null,
      lastSection: patch.section ?? previous?.lastSection ?? 'muc-tieu',
    };
    const complete = !!lesson.selfRating && (['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'] as LessonSectionKey[]).every((key) => lesson.viewed.includes(key));
    return { ...data, lesson, done: complete && !data.done.includes('bai-hoc') ? [...data.done, 'bai-hoc'] : data.done };
  });
}

export function markStep(step: TrialStep) {
  updateTrial((d) => (d.done.includes(step) ? d : { ...d, done: [...d.done, step] }));
}

export function hasTrialData(d = readTrial()): boolean {
  return d.done.length > 0 || d.attempts.length > 0 || d.games.length > 0 || !!d.lesson;
}

export function clearTrial() {
  memory = null;
  try { localStorage.removeItem(KEY); } catch { /* bỏ qua */ }
  window.dispatchEvent(new Event('tmath-trial'));
}

/** Lời mời đăng ký: tối đa một lần mỗi 15 phút (trừ khi hoàn thành cả hành trình). */
export function takeInvite(force = false): boolean {
  const d = readTrial();
  const last = d.lastInviteAt ? new Date(d.lastInviteAt).getTime() : 0;
  if (!force && Date.now() - last < INVITE_GAP_MS) return false;
  write({ ...d, lastInviteAt: new Date().toISOString() });
  return true;
}

/** Lượt hỏi Gia sư cho khách: giới hạn mỗi ngày trên thiết bị. Trả về số lượt còn lại sau khi dùng, hoặc -1 nếu đã hết. */
export function consumeTutorQuota(): number {
  const d = readTrial();
  const used = d.tutorDay === today() ? d.tutorUsed : 0;
  if (used >= TUTOR_DAILY_LIMIT) return -1;
  write({ ...d, tutorDay: today(), tutorUsed: used + 1 });
  return TUTOR_DAILY_LIMIT - used - 1;
}

export function tutorRemaining(): number {
  const d = readTrial();
  return TUTOR_DAILY_LIMIT - (d.tutorDay === today() ? d.tutorUsed : 0);
}
