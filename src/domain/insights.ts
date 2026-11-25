// Gợi ý học tập, huy hiệu và chỉ báo tự học – tính từ dữ liệu thật của học sinh.
import type { Attempt, Curriculum, GameSession, Goal, Journal, LessonProgress, TutorEvent } from './types';

export interface StudentData {
  progress: LessonProgress[];
  attempts: Attempt[];
  goals: Goal[];
  journals: Journal[];
  games: GameSession[];
  tutor: TutorEvent[];
  /** Lượt chơi TMath Game World (bản tóm tắt, không kèm câu hỏi). */
  gameRuns?: import('../games/engine/types').GameRun[];
}

export interface Recommendation {
  id: string;
  title: string;
  reason: string;
  to: string;
  kind: 'continue' | 'review' | 'retry' | 'support' | 'next' | 'reflect' | 'goal';
}

export function weekStart(d = new Date()): string {
  const x = new Date(d);
  const day = (x.getDay() + 6) % 7; // thứ Hai = 0
  x.setDate(x.getDate() - day);
  return localDate(x);
}

export function localDate(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Danh sách câu đã làm sai ở lượt gần nhất và chưa làm đúng lại sau đó. */
export function outstandingWrong(attempts: Attempt[]): string[] {
  const last = new Map<string, boolean>();
  const sorted = attempts
    .filter((a) => a.status === 'submitted' && a.activityType !== 'game')
    .sort((a, b) => (a.submittedAt ?? '').localeCompare(b.submittedAt ?? ''));
  for (const at of sorted) for (const ans of at.answers) if (ans.correct !== null) last.set(ans.questionId, ans.correct);
  return [...last.entries()].filter(([, ok]) => !ok).map(([id]) => id);
}

/** Số câu đã sửa được: từng sai ở một lượt rồi đúng ở lượt sau. */
export function fixedMistakes(attempts: Attempt[]): number {
  const wrongBefore = new Set<string>();
  let fixed = 0;
  const sorted = attempts
    .filter((a) => a.status === 'submitted')
    .sort((a, b) => (a.submittedAt ?? '').localeCompare(b.submittedAt ?? ''));
  const counted = new Set<string>();
  for (const at of sorted)
    for (const ans of at.answers) {
      if (ans.correct === false) wrongBefore.add(ans.questionId);
      else if (ans.correct === true && wrongBefore.has(ans.questionId) && !counted.has(ans.questionId)) {
        fixed++;
        counted.add(ans.questionId);
      }
    }
  return fixed;
}

export function lessonAccuracy(attempts: Attempt[], questionLesson: (qid: string) => string | null) {
  const map = new Map<string, { right: number; total: number; attempts: Set<string> }>();
  for (const at of attempts) {
    if (at.status !== 'submitted') continue;
    for (const ans of at.answers) {
      if (ans.correct === null) continue;
      const l = questionLesson(ans.questionId);
      if (!l) continue;
      const m = map.get(l) ?? { right: 0, total: 0, attempts: new Set() };
      m.total++;
      if (ans.correct) m.right++;
      m.attempts.add(at.id);
      map.set(l, m);
    }
  }
  return map;
}

export function recommend(data: StudentData, cur: Curriculum, questionLesson: (qid: string) => string | null): Recommendation[] {
  const recs: Recommendation[] = [];
  const title = (id: string) => cur.lessons.find((l) => l.id === id)?.title ?? id;

  const needHelp = data.progress.filter((p) => p.selfRating === 'can-ho-tro');
  for (const p of needHelp.slice(0, 2))
    recs.push({
      id: 'support-' + p.lessonId,
      kind: 'support',
      title: `Nhờ hỗ trợ bài “${title(p.lessonId)}”`,
      reason: 'Em đã tự đánh giá “Cần hỗ trợ” ở bài này. Hãy hỏi Gia sư AI hoặc gửi câu hỏi cho giáo viên.',
      to: `/tu-hoc/${p.lessonId}?muc=tu-danh-gia`,
    });

  const acc = lessonAccuracy(data.attempts, questionLesson);
  for (const [lessonId, m] of acc) {
    if (m.attempts.size >= 2 && m.right / m.total < 0.5)
      recs.push({
        id: 'review-' + lessonId,
        kind: 'review',
        title: `Học lại lý thuyết và ví dụ bài “${title(lessonId)}”`,
        reason: `Qua ${m.attempts.size} lượt làm, em đúng ${m.right}/${m.total} câu của bài này.`,
        to: `/tu-hoc/${lessonId}?muc=trong-tam`,
      });
  }

  const wrong = outstandingWrong(data.attempts);
  if (wrong.length)
    recs.push({
      id: 'retry',
      kind: 'retry',
      title: `Làm lại ${wrong.length} câu còn sai`,
      reason: 'Sửa được lỗi sai là cách tiến bộ nhanh nhất.',
      to: '/luyen-tap/lam?cau-sai=1',
    });

  const inProgress = data.progress
    .filter((p) => p.status === 'in_progress')
    .sort((a, b) => b.lastOpenedAt.localeCompare(a.lastOpenedAt))[0];
  if (inProgress)
    recs.push({
      id: 'continue-' + inProgress.lessonId,
      kind: 'continue',
      title: `Học tiếp bài “${title(inProgress.lessonId)}”`,
      reason: 'Em đang học dở bài này.',
      to: `/tu-hoc/${inProgress.lessonId}?muc=${inProgress.lastSection}`,
    });

  const done = new Set(data.progress.filter((p) => p.status === 'completed').map((p) => p.lessonId));
  const ordered = cur.chapters.flatMap((c) => c.lessonIds).filter((id) => cur.lessons.find((l) => l.id === id)?.status === 'published');
  const next = ordered.find((id) => !done.has(id) && id !== inProgress?.lessonId);
  if (next && done.size > 0)
    recs.push({
      id: 'next-' + next,
      kind: 'next',
      title: `Bắt đầu bài “${title(next)}”`,
      reason: 'Em đã hoàn thành các bài trước đó.',
      to: `/tu-hoc/${next}`,
    });

  const ws = weekStart();
  if (!data.goals.some((g) => g.weekStart === ws))
    recs.push({ id: 'goal', kind: 'goal', title: 'Đặt mục tiêu cho tuần này', reason: 'Em chưa có mục tiêu tuần.', to: '/ho-so?tab=muc-tieu' });

  if (!data.journals.some((j) => j.date === localDate()) && data.attempts.some((a) => a.submittedAt && localDate(new Date(a.submittedAt)) === localDate()))
    recs.push({ id: 'reflect', kind: 'reflect', title: 'Viết nhật ký tự học hôm nay', reason: 'Hôm nay em đã luyện tập nhưng chưa ghi lại điều đã học.', to: '/ho-so?tab=nhat-ky' });

  return recs;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  progress: string;
}

export function computeBadges(d: StudentData): Badge[] {
  const completed = d.progress.filter((p) => p.status === 'completed').length;
  const journalDays = new Set(d.journals.map((j) => j.date)).size;
  const goalsDone = d.goals.filter((g) => g.status === 'hoan-thanh').length;
  const practiceCount = d.attempts.filter((a) => a.status === 'submitted' && a.activityType === 'practice').length;
  const rated = d.progress.filter((p) => p.selfRating).length;
  const fixed = fixedMistakes(d.attempts);
  const chest = chestStats(d.games);
  const b = (id: string, title: string, description: string, value: number, target: number): Badge => ({
    id, title, description, earned: value >= target, progress: `${Math.min(value, target)}/${target}`,
  });
  return [
    b('khoi-dong', 'Khởi động', 'Hoàn thành bài học đầu tiên', completed, 1),
    b('dat-muc-tieu', 'Người đặt mục tiêu', 'Tự đặt mục tiêu học tập tuần', d.goals.length, 1),
    b('giu-loi-hua', 'Giữ lời hứa', 'Hoàn thành 2 mục tiêu tuần', goalsDone, 2),
    b('nhat-ky', 'Nhật ký đều đặn', 'Viết nhật ký tự học vào 3 ngày khác nhau', journalDays, 3),
    b('sua-sai', 'Sửa sai là tiến bộ', 'Làm đúng lại 3 câu từng làm sai', fixed, 3),
    b('kien-tri', 'Kiên trì', 'Hoàn thành 5 lượt luyện tập', practiceCount, 5),
    b('tu-soi', 'Tự soi mình', 'Tự đánh giá mức hiểu ở 3 bài học', rated, 3),
    b('ve-dich', 'Về đích chương', 'Hoàn thành 5 bài học', completed, 5),
    b('kham-pha-lich-su', 'Nhà khám phá lịch sử', 'Khám phá 5 từ khóa lịch sử khác nhau trong Cái rương bí mật', chest.explored, 5),
    b('bac-thay-giai-ma', 'Bậc thầy giải mã', 'Đoán đúng từ khóa khi còn ít nhất một nửa số chữ bị che (3 lần)', chest.masterSolves, 3),
    b('nha-toan-hoc', 'Nhà Toán học tài năng', 'Giải đúng 20 câu Toán trong trò chơi', chest.mathCorrect, 20),
  ];
}

/** Chỉ báo 5 thành tố năng lực tự học (đếm minh chứng, không suy diễn thành điểm năng lực). */
export function selfLearningIndicators(d: StudentData) {
  return {
    mucTieu: d.goals.length + d.progress.filter((p) => p.personalGoal.trim()).length,
    keHoach: d.goals.filter((g) => g.lessonIds.length > 0).length,
    thucHien: d.progress.filter((p) => p.status === 'completed').length + d.attempts.filter((a) => a.status === 'submitted').length,
    tuDanhGia: d.progress.filter((p) => p.selfRating).length + d.journals.length,
    dieuChinh: fixedMistakes(d.attempts) + d.goals.filter((g) => g.status === 'dieu-chinh').length + d.progress.reduce((s, p) => s + p.reviewCount, 0),
  };
}

/** Thống kê trò chơi Cái rương bí mật từ các lượt chơi đã lưu. */
export function chestStats(games: GameSession[]) {
  const ds = games.map((g) => g.details).filter((x): x is NonNullable<GameSession['details']> => !!x);
  const len = (kw: string) => [...kw].filter((c) => /[\p{L}\p{N}]/u.test(c)).length;
  return {
    plays: ds.length,
    explored: new Set(ds.map((x) => x.keywordId)).size,
    solved: new Set(ds.filter((x) => x.solved).map((x) => x.keywordId)).size,
    masterSolves: ds.filter((x) => x.solved && x.hiddenWhenSolved * 2 >= len(x.keyword)).length,
    mathCorrect: ds.reduce((a, x) => a + x.mathCorrect, 0),
    points: ds.reduce((a, x) => a + x.points, 0),
    notebook: [...new Map(ds.filter((x) => x.remembered || x.solved).map((x) => [x.keywordId, x])).values()],
  };
}
