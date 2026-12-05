// Bộ dữ liệu dùng máy chủ Google Apps Script (tmath-gas): tài khoản, chấm bài, dữ liệu học tập lưu trên Google Drive.
// - Mật khẩu băm trên trình duyệt (remote/hash.ts); máy chủ cấp token, lưu trong máy này.
// - Học liệu tải theo phiên bản, lưu trong IndexedDB (remote/content.ts).
// - Tiến độ, mục tiêu, nhật ký, bản nháp… ghi ngay trên trình duyệt rồi GOM gửi máy chủ (mỗi 30 giây, khi rời trang),
//   có hàng đợi khi mất mạng. Nộp bài, chấm trò chơi, đăng nhập: gửi ngay vì cần máy chủ chấm/kiểm tra.
// Soạn học liệu, quản lý lớp: ứng dụng giáo viên TMath trên máy tính (tmath-admin), không làm trên website.
import {
  ApiError,
  type ClassPreview, type ClassReport, type GameReportRow, type GameRunRow, type GameSettings, type QuestionFilter,
  type QuickResultRow, type RegisterInput, type StartGameInput, type SystemInfo, type TMathApi,
} from './api';
import { beacon, httpTransport, type Transport } from './remote/transport';
import { browserCache, type Cache } from './remote/cache';
import { loadContent, type RemoteContent } from './remote/content';
import { makeRecoveryCode, normRecovery, proofOf, secretInput, type Challenge } from './remote/hash';
import { setSyncState } from './sync-status';
import { setRegistry } from '../content/registry';
import { imageUrl, toKeywords, type AssetItem } from '../content/schema3';
import type {
  Assessment, Attempt, AttemptAnswer, AuditLog, ClassRoom, Curriculum, GameSession, Goal, Journal, Lesson, LessonOverride, LessonProgress,
  Notice, PracticeSet, PublicQuestion, Question, QuickQuiz, TeacherMessage, TutorEvent, User,
} from '../domain/types';
import type { StudentData } from '../domain/insights';
import type { GameSet, HistoryKeyword, SecretChestDetails } from '../domain/keywords';
import type {
  AnswerFeedback, CipherWord, GuessFeedback, EngineGameId, GameId, GameMission, GamePair, GameResponse, GameRun, PublicGameRun,
} from '../games/engine/types';
import type { TrialData } from '../lib/trial';

export interface SimpleStore {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export function localStore(): SimpleStore {
  const mem = new Map<string, string>();
  const ls = (() => { try { const s = globalThis.localStorage; s.setItem('tmath.t', '1'); s.removeItem('tmath.t'); return s; } catch { return null; } })();
  return {
    get: (k) => { try { return ls ? ls.getItem(k) : mem.get(k) ?? null; } catch { return mem.get(k) ?? null; } },
    set: (k, v) => { try { if (ls) ls.setItem(k, v); else mem.set(k, v); } catch { mem.set(k, v); } },
    remove: (k) => { try { ls?.removeItem(k); } catch { /* bỏ qua */ } mem.delete(k); },
  };
}

interface Session { token: string; user: User; expiresAt: string; hasRecovery?: boolean }
type ProgressRec = Omit<LessonProgress, 'userId' | 'lessonId'>;
interface Mine {
  progress: Record<string, ProgressRec>;
  attempts: Omit<Attempt, 'userId'>[];
  goals: Omit<Goal, 'userId'>[];
  journals: Omit<Journal, 'userId'>[];
  games: Omit<GameSession, 'userId'>[];
  tutor: Omit<TutorEvent, 'userId'>[];
  drafts: Record<string, { state: unknown; updatedAt: string }>;
  gameRuns: GameRun[];
}
type Op = { op: string; [k: string]: unknown };

const SESSION_KEY = 'tmath.gas.session';
const QUEUE_KEY = 'tmath.gas.queue';
const SECTIONS = ['muc-tieu', 'trong-tam', 'vi-du', 'mo-rong', 'tong-ket', 'tu-danh-gia', 'kiem-tra-nhanh'];
const TEACHER_APP = 'Chức năng này dùng trong ứng dụng giáo viên TMath trên máy tính.';

const now = () => new Date().toISOString();
const uid = (prefix: string) => prefix + (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36));
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
function weekStart() {
  const d = new Date();
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Cùng quy tắc với máy chủ (tmath-gas/core/student.js – thao tác progress). */
export function applyProgress(prev: ProgressRec | undefined, patch: Partial<ProgressRec>, at = now()): ProgressRec {
  const p: ProgressRec = prev ? { ...prev, viewedSections: [...prev.viewedSections] } : {
    status: 'in_progress', viewedSections: [], lastSection: 'muc-tieu', personalGoal: '', selfRating: null, note: '', reviewCount: 0, lastOpenedAt: at, completedAt: null, updatedAt: at,
  };
  const wasCompleted = p.status === 'completed';
  if (patch.viewedSections) p.viewedSections = [...new Set([...p.viewedSections, ...patch.viewedSections])].filter((s) => SECTIONS.includes(s)) as ProgressRec['viewedSections'];
  if (patch.lastSection && SECTIONS.includes(patch.lastSection)) p.lastSection = patch.lastSection;
  if (typeof patch.personalGoal === 'string') p.personalGoal = patch.personalGoal.trim().slice(0, 300);
  if (typeof patch.note === 'string') p.note = patch.note.trim().slice(0, 2000);
  if (patch.selfRating !== undefined) p.selfRating = patch.selfRating;
  if (typeof patch.reviewCount === 'number') p.reviewCount = patch.reviewCount;
  p.updatedAt = at;
  p.lastOpenedAt = at;
  const required = ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'];
  if (required.every((s) => p.viewedSections.includes(s as never)) && p.selfRating) {
    if (!wasCompleted && !p.completedAt) p.completedAt = at;
    p.status = p.selfRating === 'da-hieu' ? 'completed' : 'needs_review';
  } else if (!wasCompleted) {
    p.status = 'in_progress';
  }
  return p;
}

export class GasApi implements TMathApi {
  readonly mode = 'remote' as const;
  readonly storageAvailable = true;
  private session: Session | null;
  private contentP: Promise<RemoteContent> | null = null;
  private contentScope = '';
  private mine: Mine | null = null;
  private mineAt = 0;
  private queue: Op[];
  private flushing: Promise<void> | null = null;
  private svgUrls = new Map<string, Promise<string>>();

  constructor(
    private url: string,
    private transport: Transport = httpTransport(url),
    private cache: Cache = browserCache(),
    private store: SimpleStore = localStore(),
    autoFlush = true,
  ) {
    this.session = this.readSession();
    this.queue = this.readQueue();
    if (autoFlush && typeof window !== 'undefined') {
      setInterval(() => void this.flush(), 30_000);
      const away = () => this.flushBeacon();
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') away(); });
      window.addEventListener('pagehide', away);
      window.addEventListener('online', () => void this.flush());
      if (this.queue.length) setTimeout(() => void this.flush(), 2000);
    }
  }

  /* ---------------- hạ tầng ---------------- */

  private call<T = unknown>(action: string, payload: unknown = {}): Promise<T> {
    return this.transport(action, payload, this.session?.token ?? null).catch((e) => {
      if (e instanceof ApiError && e.code === 'unauthenticated' && this.session && !['login', 'recover', 'authChallenge'].includes(action)) {
        this.dropSession(); // token hết hạn / mật khẩu đã đổi ở máy khác
      }
      throw e;
    }) as Promise<T>;
  }

  private readSession(): Session | null {
    try { return JSON.parse(this.store.get(SESSION_KEY) ?? 'null'); } catch { return null; }
  }
  private saveSession(s: { token: string; user: User; expiresAt: string }, hasRecovery?: boolean) {
    this.session = { ...s, hasRecovery: hasRecovery ?? this.session?.hasRecovery };
    this.store.set(SESSION_KEY, JSON.stringify(this.session));
  }
  private dropSession() {
    this.session = null;
    this.mine = null;
    this.store.remove(SESSION_KEY);
  }
  private me(): Session {
    if (!this.session) throw new ApiError('Em cần đăng nhập để dùng chức năng này.', 'unauthenticated');
    return this.session;
  }

  private readQueue(): Op[] {
    try { return JSON.parse(this.store.get(QUEUE_KEY) ?? '[]'); } catch { return []; }
  }
  private saveQueue() {
    this.store.set(QUEUE_KEY, JSON.stringify(this.queue));
    setSyncState(this.queue.length ? 'saving' : 'saved', this.queue.length);
  }
  private enqueue(op: Op) {
    const last = this.queue[this.queue.length - 1];
    if (op.op === 'progress' && last?.op === 'progress' && last.lessonId === op.lessonId && !this.flushing) {
      // Gộp các lần cập nhật liên tiếp của cùng một bài (xem nhiều mục): gửi một thay đổi.
      const a = last.patch as Partial<ProgressRec>, b = op.patch as Partial<ProgressRec>;
      last.patch = { ...a, ...b, viewedSections: [...new Set([...(a.viewedSections ?? []), ...(b.viewedSections ?? [])])] };
      this.saveQueue();
      return;
    }
    this.queue.push(op);
    this.saveQueue();
    if (this.queue.length >= 20) void this.flush();
  }

  /** Gửi các thay đổi đang chờ. Lỗi mạng: giữ lại, gửi lần sau. */
  flush(): Promise<void> {
    if (this.flushing) return this.flushing;
    if (!this.queue.length || !this.session) return Promise.resolve();
    const batch = this.queue.slice(0, 200);
    setSyncState('saving', this.queue.length);
    this.flushing = this.call<{ results: { ok: boolean; value?: unknown }[] }>('syncMyData', { ops: batch })
      .then((r) => {
        this.queue = this.queue.slice(batch.length);
        this.saveQueue();
        // Bản máy chủ là chuẩn: cập nhật tiến độ theo kết quả trả về.
        r.results.forEach((res, i) => {
          if (res.ok && batch[i].op === 'progress' && this.mine) {
            const { lessonId, ...p } = res.value as LessonProgress;
            this.mine.progress[lessonId] = p;
          }
        });
        if (this.queue.length) return this.flushNow();
      })
      .catch((e) => {
        setSyncState(e instanceof ApiError && e.code === 'unavailable' ? 'offline' : 'saving', this.queue.length);
      })
      .finally(() => { this.flushing = null; });
    return this.flushing;
  }
  private flushNow() { this.flushing = null; return this.flush(); }

  private flushBeacon() {
    if (this.queue.length && this.session && this.url) beacon(this.url, 'syncMyData', { ops: this.queue.slice(0, 200) }, this.session.token);
    // Hàng đợi giữ nguyên: lần mở sau gửi lại (máy chủ bỏ qua bản trùng nhờ mã do trình duyệt tạo).
  }

  /* ---------------- học liệu ---------------- */

  private content(): Promise<RemoteContent> {
    const scope = this.session && this.session.user.role !== 'student' ? 'staff' : 'hs';
    if (!this.contentP || this.contentScope !== scope) {
      this.contentScope = scope;
      this.contentP = loadContent((a, p) => this.call(a, p), this.cache, scope).then((c) => {
        setRegistry(c.figures, c.assets, (a) => this.assetUrl(c, a));
        return c;
      });
      this.contentP.catch(() => { this.contentP = null; });
    }
    return this.contentP;
  }

  /** Ảnh: đường dẫn Drive. Hình SVG: lấy nội dung qua máy chủ (Drive không trả đúng định dạng SVG), lưu tạm theo mã băm. */
  private assetUrl(c: RemoteContent, a: AssetItem): Promise<string> | string {
    if (a.kind !== 'figure-svg') return imageUrl(c.config, a) ?? '';
    let p = this.svgUrls.get(a.sha1);
    if (!p) {
      p = (async () => {
        const key = `svg:${a.sha1}`;
        let text = await this.cache.get<string>(key);
        if (!text) {
          text = (await this.call<{ text: string }>('getAsset', { id: a.id })).text;
          await this.cache.set(key, text);
        }
        return typeof URL.createObjectURL === 'function' ? URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' })) : `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
      })();
      p.catch(() => this.svgUrls.delete(a.sha1));
      this.svgUrls.set(a.sha1, p);
    }
    return p;
  }

  async getCurriculum(): Promise<Curriculum> { return (await this.content()).curriculum; }

  async getLesson(id: string) { return (await this.content()).curriculum.lessons.find((l) => l.id === id) ?? null; }

  async listQuestions(filter: QuestionFilter = {}) {
    return (await this.content()).questions.filter((q) => {
      if (q.status !== 'published' && !(filter.includeUnpublished && filter.ids)) return false;
      if (filter.lessonId && q.lessonId !== filter.lessonId) return false;
      if (filter.chapter && q.chapter !== filter.chapter) return false;
      if (filter.ids && !filter.ids.includes(q.id)) return false;
      return true;
    });
  }

  async getQuestionVersion(id: string, version: number) {
    const q = (await this.content()).questions.find((x) => x.id === id);
    return q && q.version === version ? q : null;
  }

  listAssessments() { return this.call<Assessment[]>('listAssessments'); }
  async listPracticeSets(): Promise<PracticeSet[]> { return (await this.content()).practiceSets; }
  async listQuickQuizzes() { return (await this.content()).quick.filter((q) => q.status === 'published'); }

  /* ---------------- tài khoản ---------------- */

  async getSession() {
    if (!this.session) return null;
    if (Date.parse(this.session.expiresAt) < Date.now()) { this.dropSession(); return null; }
    try {
      const r = await this.call<{ user: User; hasRecoveryCode: boolean }>('me');
      this.session = { ...this.session, user: r.user, hasRecovery: r.hasRecoveryCode };
      // Gia hạn khi token còn dưới 2 ngày.
      if (Date.parse(this.session.expiresAt) - Date.now() < 2 * 86_400_000) this.saveSession(await this.call('refreshToken'));
      else this.store.set(SESSION_KEY, JSON.stringify(this.session));
      return r.user;
    } catch (e) {
      if (e instanceof ApiError && e.code === 'unavailable') return this.session?.user ?? null; // mất mạng: vẫn dùng phiên đã lưu
      return null;
    }
  }

  async needsSetup() { return false; }
  async setupFirstAdmin(): Promise<User> { throw new ApiError(TEACHER_APP, 'unavailable'); }

  private async challenge(username: string, purpose: 'pwd' | 'recovery' = 'pwd') {
    return this.call<Challenge>('authChallenge', { username: username.trim().toLowerCase(), purpose });
  }

  async register(input: RegisterInput) {
    if (input.password.length < 6) throw new ApiError('Mật khẩu cần ít nhất 6 kí tự.');
    const recoveryCode = makeRecoveryCode();
    const [pwd, recovery] = await Promise.all([secretInput(input.password), secretInput(normRecovery(recoveryCode))]);
    const r = await this.call<Session>('register', {
      username: input.username.trim().toLowerCase(), displayName: input.displayName, grade: input.grade ?? null, guardianConsent: input.guardianConsent,
      joinCode: input.joinCode, website: input.website, pwd, recovery,
    });
    this.saveSession(r, true);
    this.mine = null;
    this.contentP = null;
    return { user: r.user, recoveryCode };
  }

  async login(username: string, password: string) {
    const ch = await this.challenge(username);
    const r = await this.call<Session>('login', { username: username.trim().toLowerCase(), proof: await proofOf(password, ch) });
    this.saveSession(r);
    this.mine = null;
    this.contentP = null;
    void this.flush();
    return r.user;
  }

  async logout() {
    await this.flush().catch(() => {});
    this.dropSession();
    this.queue = [];
    this.saveQueue();
    this.contentP = null;
  }

  async recoverAccount(input: { username: string; recoveryCode: string; newPassword: string }) {
    if (input.newPassword.length < 6) throw new ApiError('Mật khẩu mới cần ít nhất 6 kí tự.');
    const ch = await this.challenge(input.username, 'recovery');
    const recoveryCode = makeRecoveryCode();
    const r = await this.call<Session>('recover', {
      username: input.username.trim().toLowerCase(), proof: await proofOf(normRecovery(input.recoveryCode), ch),
      pwd: await secretInput(input.newPassword), recovery: await secretInput(normRecovery(recoveryCode)),
    });
    this.saveSession(r, true);
    return { recoveryCode };
  }

  async regenerateRecoveryCode(password: string) {
    const ch = await this.challenge(this.me().user.username);
    const recoveryCode = makeRecoveryCode();
    await this.call('regenerateRecovery', { proof: await proofOf(password, ch), recovery: await secretInput(normRecovery(recoveryCode)) });
    if (this.session) this.saveSession(this.session, true);
    return { recoveryCode };
  }

  async hasRecoveryCode() {
    const r = await this.call<{ hasRecoveryCode: boolean }>('me');
    return r.hasRecoveryCode;
  }

  async changePassword(oldPassword: string, newPassword: string) {
    if (newPassword.length < 6) throw new ApiError('Mật khẩu mới cần ít nhất 6 kí tự.');
    const ch = await this.challenge(this.me().user.username);
    const r = await this.call<Session>('changePassword', { proof: await proofOf(oldPassword, ch), pwd: await secretInput(newPassword) });
    this.saveSession(r);
  }

  async updateMyProfile(input: { displayName: string; grade?: number | null; avatar?: string | null }) {
    const u = await this.call<User>('updateProfile', input);
    if (this.session) this.saveSession({ ...this.session, user: u });
    return u;
  }

  previewClass(joinCode: string) { return this.call<ClassPreview>('previewClass', { joinCode }); }

  async joinClass(joinCode: string) {
    const u = await this.call<User>('joinClass', { joinCode });
    if (this.session) this.saveSession({ ...this.session, user: u });
    return u;
  }

  /* ---------------- dữ liệu học tập của em ---------------- */

  private async loadMine(fresh = false): Promise<Mine> {
    const s = this.me();
    if (this.mine && !fresh && Date.now() - this.mineAt < 5 * 60_000) return this.mine;
    await this.flush().catch(() => {});
    const key = `mine:${s.user.id}`;
    try {
      const r = await this.call<{ data: Mine }>('getMyData');
      this.mine = { ...r.data, gameRuns: r.data.gameRuns ?? [] };
      this.mineAt = Date.now();
      // Thay đổi còn chờ gửi (mất mạng): áp lại lên bản vừa tải để không mất trên màn hình.
      for (const op of this.queue) this.applyLocal(this.mine, op);
      await this.cache.set(key, this.mine);
    } catch (e) {
      const cached = await this.cache.get<Mine>(key);
      if (!cached || !(e instanceof ApiError && e.code === 'unavailable')) throw e;
      this.mine = cached;
    }
    return this.mine;
  }

  private applyLocal(m: Mine, op: Op) {
    switch (op.op) {
      case 'progress': m.progress[op.lessonId as string] = applyProgress(m.progress[op.lessonId as string], op.patch as Partial<ProgressRec>); break;
      case 'goal': { const g = op.goal as Goal; m.goals = m.goals.filter((x) => x.id !== g.id).concat(g); break; }
      case 'goalDelete': m.goals = m.goals.filter((x) => x.id !== op.id); break;
      case 'journal': { const j = op.entry as Journal; m.journals = m.journals.filter((x) => x.id !== j.id).concat(j); break; }
      case 'journalDelete': m.journals = m.journals.filter((x) => x.id !== op.id); break;
      case 'draft': m.drafts[op.key as string] = { state: op.state, updatedAt: now() }; break;
      case 'draftClear': delete m.drafts[op.key as string]; break;
      case 'tutor': m.tutor.push(op.event as TutorEvent); break;
      case 'gameUpdate': {
        const g = m.games.find((x) => x.id === op.id);
        const patch = op.patch as Partial<SecretChestDetails>;
        if (g?.details) {
          if (patch.quizCorrect !== undefined && g.details.quizCorrect === null) g.details.quizCorrect = patch.quizCorrect;
          if (patch.remembered) g.details.remembered = true;
        }
        break;
      }
    }
  }

  private async change(op: Op) {
    const m = await this.loadMine();
    this.applyLocal(m, op);
    this.enqueue(op);
    void this.cache.set(`mine:${this.me().user.id}`, m);
    return m;
  }

  private withUser<T extends object>(x: T): T & { userId: string } { return { ...x, userId: this.me().user.id }; }

  async listMyProgress() {
    const m = await this.loadMine();
    return Object.entries(m.progress).map(([lessonId, p]) => this.withUser({ lessonId, ...p }));
  }

  async getMyProgress(lessonId: string) {
    if (!this.session) return null;
    const p = (await this.loadMine()).progress[lessonId];
    return p ? this.withUser({ lessonId, ...p }) : null;
  }

  async saveMyProgress(lessonId: string, patch: Partial<Omit<LessonProgress, 'userId' | 'lessonId'>>) {
    const m = await this.change({ op: 'progress', lessonId, patch });
    return this.withUser({ lessonId, ...m.progress[lessonId] });
  }

  private remember(at: Attempt) {
    if (!this.mine) return;
    this.mine.attempts = this.mine.attempts.filter((x) => x.id !== at.id).concat(at);
  }

  async savePracticeAttempt(input: { activityId: string; title: string; lessonId?: string | null; chapterId?: string | null; questionIds: string[]; answers: AttemptAnswer[]; startedAt: string }) {
    const at = this.withUser(await this.call<Attempt>('savePracticeAttempt', {
      ...input, id: uid('at-'), answers: input.answers.map((a) => ({ questionId: a.questionId, response: a.response, usedHints: a.usedHints, selfGrade: a.selfGrade })),
    }));
    this.remember(at);
    return at;
  }

  async startAssessment(assessmentId: string) {
    const r = await this.call<{ attempt: Attempt; questions: PublicQuestion[] }>('startAssessment', { assessmentId });
    const attempt = this.withUser(r.attempt);
    this.remember(attempt);
    return { attempt, questions: r.questions };
  }

  async saveAssessmentDraft(attemptId: string, responses: Record<string, AttemptAnswer['response']>) {
    await this.call('saveDraft', { attemptId, responses });
  }

  private async attemptAction(action: string, payload: object) {
    const at = this.withUser(await this.call<Attempt>(action, payload));
    this.remember(at);
    return at;
  }

  submitAssessment(attemptId: string, responses: Record<string, AttemptAnswer['response']>) { return this.attemptAction('submitAssessment', { attemptId, responses }); }
  selfGrade(attemptId: string, questionId: string, grade: NonNullable<AttemptAnswer['selfGrade']>) { return this.attemptAction('selfGrade', { attemptId, questionId, grade }); }
  selfGradeRubric(attemptId: string, questionId: string, scores: number[]) { return this.attemptAction('selfGradeRubric', { attemptId, questionId, scores }); }

  async getAttemptReview(attemptId: string) {
    const r = await this.call<{ attempt: Attempt; questions: Question[]; owner: Pick<User, 'id' | 'displayName'> }>('getAttemptReview', { attemptId });
    return { ...r, attempt: { ...r.attempt, userId: r.owner.id } };
  }

  async listMyAttempts() {
    const m = await this.loadMine();
    return m.attempts.map((a) => this.withUser(a)).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  }

  async listMyGoals() {
    return (await this.loadMine()).goals.map((g) => this.withUser(g)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async saveGoal(goal: Partial<Goal> & { text: string; dueDate: string }) {
    if (!goal.text.trim()) throw new ApiError('Em hãy viết mục tiêu cụ thể.');
    if (goal.text.length > 300) throw new ApiError('Mục tiêu nên ngắn gọn (tối đa 300 kí tự).');
    const m = await this.loadMine();
    const old = goal.id ? m.goals.find((x) => x.id === goal.id) : undefined;
    if (goal.id && !old) throw new ApiError('Không tìm thấy mục tiêu.', 'not_found');
    const at = now();
    const g: Omit<Goal, 'userId'> = {
      id: old?.id ?? uid('g-'), weekStart: goal.weekStart ?? old?.weekStart ?? weekStart(), text: goal.text.trim(), lessonIds: goal.lessonIds ?? old?.lessonIds ?? [],
      dueDate: goal.dueDate, status: goal.status ?? old?.status ?? 'dang-thuc-hien', reflection: goal.reflection ?? old?.reflection ?? '', createdAt: old?.createdAt ?? at, updatedAt: at,
    };
    await this.change({ op: 'goal', goal: g });
    return this.withUser(g);
  }

  async deleteGoal(id: string) { await this.change({ op: 'goalDelete', id }); }

  async listMyJournals() {
    return (await this.loadMine()).journals.map((j) => this.withUser(j)).sort((a, b) => (b.date + b.createdAt).localeCompare(a.date + a.createdAt));
  }

  async saveJournal(entry: Partial<Journal> & { learned: string; confidence: Journal['confidence'] }) {
    if (!entry.learned.trim()) throw new ApiError('Em hãy ghi điều em đã học được.');
    const m = await this.loadMine();
    const old = entry.id ? m.journals.find((x) => x.id === entry.id) : undefined;
    if (entry.id && !old) throw new ApiError('Không tìm thấy nhật ký.', 'not_found');
    const at = now();
    const j: Omit<Journal, 'userId'> = {
      id: old?.id ?? uid('j-'), date: entry.date ?? old?.date ?? today(), lessonId: entry.lessonId ?? null, learned: entry.learned.trim().slice(0, 1000),
      difficulty: (entry.difficulty ?? '').trim().slice(0, 1000), confidence: entry.confidence, nextAction: (entry.nextAction ?? '').trim().slice(0, 500),
      createdAt: old?.createdAt ?? at, updatedAt: at,
    };
    await this.change({ op: 'journal', entry: j });
    return this.withUser(j);
  }

  async deleteJournal(id: string) { await this.change({ op: 'journalDelete', id }); }

  async saveGameSession(s: Omit<GameSession, 'id' | 'userId'> & { guess?: string }) {
    const g = await this.call<GameSession>('saveGameSession', s);
    if (this.mine) this.mine.games.push(g);
    return g;
  }

  async updateMyGameSession(id: string, patch: Partial<SecretChestDetails>) {
    const m = await this.change({ op: 'gameUpdate', id, patch });
    const g = m.games.find((x) => x.id === id);
    if (!g) throw new ApiError('Không tìm thấy lượt chơi.', 'not_found');
    return this.withUser(g);
  }

  async getGameDraft<T = unknown>(gameId: string): Promise<T | null> {
    if (!this.session) return null;
    return ((await this.loadMine()).drafts[`game:${gameId}`]?.state as T) ?? null;
  }
  async saveGameDraft(gameId: string, state: unknown) { if (this.session) await this.change({ op: 'draft', key: `game:${gameId}`, state }); }
  async clearGameDraft(gameId: string) { if (this.session) await this.change({ op: 'draftClear', key: `game:${gameId}` }); }

  async logTutorEvent(e: Omit<TutorEvent, 'id' | 'userId' | 'at'>) {
    if (!this.session) return; // khách: không lưu
    await this.change({ op: 'tutor', event: { ...e, id: uid('t-'), at: now() } });
  }

  sendTeacherMessage(m: Pick<TeacherMessage, 'kind' | 'text' | 'lessonId' | 'questionId'>) { return this.call<TeacherMessage>('sendMessage', m); }

  async listMyNotices() { return this.session ? this.call<Notice[]>('listNotices') : []; }

  async getStudentData(userId?: string): Promise<StudentData & { user: User }> {
    let user: User;
    let d: Mine;
    if (!userId || userId === this.session?.user.id) {
      d = await this.loadMine(true);
      user = this.me().user;
    } else {
      const r = await this.call<{ user: User; data: Mine }>('getMyData', { userId });
      ({ user, data: d } = r);
    }
    const u = <T extends object>(x: T) => ({ ...x, userId: user.id });
    return {
      user,
      progress: Object.entries(d.progress).map(([lessonId, p]) => u({ lessonId, ...p })),
      attempts: d.attempts.map(u), goals: d.goals.map(u), journals: d.journals.map(u), games: d.games.map(u), tutor: d.tutor.map(u),
      gameRuns: (d.gameRuns ?? []).filter((r) => r.outcome !== 'dang-choi').map((r) => ({ ...r, items: [] })),
    };
  }

  /* ---------------- Học thử ---------------- */

  getTrialQuiz() { return this.call<PublicQuestion[]>('getTrialQuiz'); }
  gradeTrialQuiz(responses: Record<string, AttemptAnswer['response']>) {
    return this.call<{ questions: Question[]; answers: AttemptAnswer[]; score: number; maxScore: number }>('gradeTrialQuiz', { responses });
  }
  async importTrial(data: TrialData) {
    const r = await this.call<{ lessons: number; attempts: number; games: number }>('importTrial', { data });
    this.mine = null;
    return r;
  }

  /* ---------------- Trò chơi ---------------- */

  async listKeywords() {
    const c = await this.content();
    const assets = new Map(c.assets.map((a) => [a.id, a]));
    return toKeywords(c.games, (id) => { const a = assets.get(id); return a ? imageUrl(c.config, a) ?? '' : ''; }).filter((k) => k.status === 'published');
  }

  async listGameSets() {
    const u = this.session?.user;
    if (!u) return [];
    return ((await this.content()).games.sets as GameSet[]).filter((s) => s.status === 'published' && (s.classId === null || s.classId === u.classId));
  }

  checkGameAnswer(questionId: string, response: AttemptAnswer['response']) { return this.call<{ correct: boolean }>('checkGameAnswer', { questionId, response }); }
  getGameSettings() { return this.call<GameSettings>('getGameSettings'); }
  startGameRun(input: StartGameInput) { return this.call<PublicGameRun>('startGameRun', input); }
  getActiveGameRun(gameId: EngineGameId) { return this.call<PublicGameRun | null>('getActiveGameRun', { gameId }); }
  answerGameItem(runId: string, itemId: string, response: GameResponse) { return this.call<AnswerFeedback>('answerGameItem', { runId, itemId, response }); }
  finishGameRun(runId: string, opts: { abandon?: boolean } = {}) { return this.call<GameRun>('finishGameRun', { runId, abandon: !!opts.abandon }); }
  skipGameItem(runId: string, itemId: string) { return this.call<AnswerFeedback>('skipGameItem', { runId, itemId }); }
  guessGameWord(runId: string, guess: string) { return this.call<GuessFeedback>('guessGameWord', { runId, guess }); }
  getGameRun(runId: string) { return this.call<GameRun | PublicGameRun>('getGameRun', { runId }); }
  listMyGameRuns() { return this.call<GameRun[]>('listMyGameRuns'); }
  listGameMissions() { return this.call<GameMission[]>('listGameMissions'); }
  async listGamePairs() { return ((await this.content()).games.pairs ?? []).filter((p) => p.status === 'published'); }
  async listCipherWords() { return ((await this.content()).games.cipherWords ?? []).filter((w) => w.status === 'published'); }

  /* ---------------- Giáo viên (dùng chủ yếu trong ứng dụng TMath trên máy tính) ---------------- */

  listClasses() { return this.call<ClassRoom[]>('listClasses'); }
  createClass(input: { name: string; schoolYear: string; validDays: number }) { return this.call<ClassRoom>('createClass', input); }
  regenerateJoinCode(classId: string, validDays: number) { return this.call<ClassRoom>('regenerateJoinCode', { classId, validDays }); }
  listStudents(classId: string) { return this.call<User[]>('listStudents', { classId }); }
  async resetStudentPassword(userId: string, newPassword: string) {
    if (newPassword.length < 6) throw new ApiError('Mật khẩu mới cần ít nhất 6 kí tự.');
    await this.call('resetPassword', { userId, pwd: await secretInput(newPassword) });
  }
  async removeStudentFromClass(userId: string) { await this.call('removeFromClass', { userId }); }
  async setUserStatus(userId: string, status: User['status']) { await this.call('setUserStatus', { userId, status }); }
  createNotice(n: Pick<Notice, 'classId' | 'title' | 'body' | 'assignment'>) { if (n.assignment) return this.teacherApp(); return this.call<Notice>('createNotice', n); }
  archiveAssignment(_id: string): Promise<void> { return this.teacherApp(); }
  listTeacherMessages() { return this.call<(TeacherMessage & { studentName: string })[]>('listMessages'); }
  async markMessageRead(id: string) { await this.call('markMessageRead', { id }); }
  listQuickQuizResults(filter: { classId?: string; lessonId?: string } = {}) {
    if (!filter.classId) throw new ApiError('Chọn lớp để xem kết quả.');
    return this.call<QuickResultRow[]>('listQuickQuizResults', filter);
  }
  gameRunReport(filter: { classId: string; gameId?: EngineGameId | ''; missionId?: string | '' }) { return this.call<GameRunRow[]>('gameRunReport', filter); }
  saveGameMission(m: Omit<GameMission, 'createdBy' | 'createdAt'>) { return this.call<GameMission>('saveGameMission', m); }
  async deleteGameMission(id: string) { await this.call('deleteGameMission', { id }); }
  listUsers() { return this.call<User[]>('listUsers'); }
  async createTeacher(input: { username: string; password: string; displayName: string }) {
    return this.call<User>('createTeacher', { username: input.username, displayName: input.displayName, pwd: await secretInput(input.password) });
  }
  listAudit() { return this.call<AuditLog[]>('listAudit'); }

  private teacherApp(): never { throw new ApiError(TEACHER_APP, 'unavailable'); }
  async createManagedUser(): Promise<User> { return this.teacherApp(); }
  async importLegacyStudents(): Promise<import('./api').LegacyStudentResult> { return this.teacherApp(); }
  async updateManagedUser(): Promise<User> { return this.teacherApp(); }
  async updateClass(): Promise<ClassRoom> { return this.teacherApp(); }
  async previewLegacyImport(): Promise<import('./api').LegacyImportPreview> { return this.teacherApp(); }
  async importLegacyData(): Promise<import('./api').LegacyImportPreview> { return this.teacherApp(); }
  async gradeEssay(): Promise<Attempt> { return this.teacherApp(); }
  async saveQuickQuiz(): Promise<QuickQuiz> { return this.teacherApp(); }
  async saveLessonOverride(_o: Omit<LessonOverride, 'updatedAt' | 'updatedBy'>): Promise<Lesson> { return this.teacherApp(); }
  async createLesson(): Promise<Lesson> { return this.teacherApp(); }
  async saveQuestion(): Promise<Question> { return this.teacherApp(); }
  async saveAssessment(): Promise<Assessment> { return this.teacherApp(); }
  async classReport(): Promise<ClassReport> { return this.teacherApp(); }
  async saveKeyword(): Promise<HistoryKeyword> { return this.teacherApp(); }
  async deleteKeyword(): Promise<void> { return this.teacherApp(); }
  async saveGameSet(): Promise<GameSet> { return this.teacherApp(); }
  async deleteGameSet(): Promise<void> { return this.teacherApp(); }
  async gameReport(): Promise<GameReportRow[]> { return this.teacherApp(); }
  async saveLessonGames(_l: string, _g: GameId[]): Promise<void> { return this.teacherApp(); }
  async setGeneratorEnabled(): Promise<void> { return this.teacherApp(); }
  async saveGamePair(_p: GamePair): Promise<GamePair> { return this.teacherApp(); }
  async deleteGamePair(): Promise<void> { return this.teacherApp(); }
  async saveCipherWord(_w: CipherWord): Promise<CipherWord> { return this.teacherApp(); }
  async deleteCipherWord(): Promise<void> { return this.teacherApp(); }
  async createDemoData(): Promise<{ classRoom: ClassRoom; students: { username: string; password: string }[] }> { return this.teacherApp(); }
  async clearDemoData(): Promise<number> { return this.teacherApp(); }
  async getSystemInfo(): Promise<SystemInfo> { return this.teacherApp(); }
  async exportBackup(): Promise<string> { return this.teacherApp(); }
  async restoreBackup(): Promise<{ users: number; savedCurrentAs: string }> { return this.teacherApp(); }
}
