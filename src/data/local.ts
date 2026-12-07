// Bộ lưu dữ liệu CỤC BỘ (chế độ thử nghiệm).
// Dữ liệu nằm trong trình duyệt của thiết bị đang dùng – KHÔNG đồng bộ giữa các máy,
// không dùng cho dữ liệu học sinh thật. Các kiểm tra quyền được viết giống quy tắc máy chủ
// để khi chuyển sang Supabase chỉ cần thay lớp này.
import { newId } from '../lib/id';
import { baseAssessments, baseCurriculum, baseGameWorld, baseKeywords, basePracticeSets, baseQuestions, baseQuickQuizzes, registerLocalFigures } from '../content';

const DEFAULT_PAIRS = baseGameWorld.pairs;
const DEFAULT_WORDS = baseGameWorld.cipherWords;
import { essayState, quickAssessmentId, quickSummary, scaledRubric, suggestEssay, validateQuickQuiz } from '../domain/quickquiz';
import type { GameSet, HistoryKeyword, SecretChestDetails } from '../domain/keywords';
import type { TrialData } from '../lib/trial';
import { composeRun, ComposeError, gameBankFilter } from '../games/engine/compose';
import { GENERATORS, generatorsFor } from '../games/engine/generators';
import { checkCells, cellsHint, measureCells } from '../games/engine/cells';
import { awardBadges, computeRunPoints, evaluate, mistakesOf } from '../games/engine/rules';
import { defaultLessonGames, GAMES } from '../games/catalog';
import {
  GAME_LEVEL_LABELS, type AnswerFeedback, type CipherWord, type EngineGameId, type GameId, type GameItem, type GameMission, type GamePair,
  type GameResponse, type GameRun, type GuessFeedback, type PublicGameItem, type PublicGameRun,
} from '../games/engine/types';
import { canGuess, checkGuess } from '../games/engine/cipher';
import { computePoints, isGuessCorrect } from '../domain/keywords';
import { applySelfGrade, capResponse, gradeAnswer, isShortAnswerCorrect, maxPoints, seededShuffle, summarize } from '../domain/grading';
import { fixedMistakes, localDate, weekStart, type StudentData } from '../domain/insights';
import { studyDate } from '../domain/learning-journey';
import type {
  Assessment, Attempt, AttemptAnswer, AuditLog, ClassRoom, Curriculum, GameSession, Goal, Journal, Lesson, LessonOverride,
  LessonProgress, Notice, PracticeSet, PublicQuestion, Question, QuickQuiz, TeacherMessage, TutorEvent, User, Role,
} from '../domain/types';
import { DEMO_CODE_PREFIX, formatStudentCode, GRADES, STUDENT_CODE_PREFIX } from '../domain/types';
import { sha256, toHex } from '../lib/sha256';
import { ApiError, type ClassPreview, type ClassReport, type GameReportRow, type GameRunRow, type GameSettings, type QuestionFilter, type RegisterInput, type StartGameInput, type SystemInfo, type TMathApi, type ManagedUserInput, type ManagedUserPatch, type LegacyStudentAccount, type LegacyStudentResult } from './api';

export interface KeyValueStore {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export function memoryStore(): KeyValueStore {
  const m = new Map<string, string>();
  return { get: (k) => m.get(k) ?? null, set: (k, v) => void m.set(k, v), remove: (k) => void m.delete(k) };
}

export function browserStore(): { store: KeyValueStore; available: boolean } {
  try {
    const k = '__tmath_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return {
      available: true,
      store: {
        get: (key) => { try { return window.localStorage.getItem(key); } catch { return null; } },
        set: (key, v) => {
          try { window.localStorage.setItem(key, v); } catch { throw new ApiError('Bộ nhớ trình duyệt đã đầy hoặc bị chặn, chưa lưu được dữ liệu.', 'unavailable'); }
        },
        remove: (key) => { try { window.localStorage.removeItem(key); } catch { /* bỏ qua */ } },
      },
    };
  } catch {
    return { available: false, store: memoryStore() };
  }
}

type StoredUser = User & { passwordHash: string; salt: string; recoveryHash?: string | null; recoverySalt?: string | null };

export interface MigrationRecord {
  from: number;
  to: number;
  at: string;
  /** Khóa bản sao lưu dữ liệu cũ trong bộ nhớ trình duyệt (null nếu không đủ chỗ để sao lưu). */
  backupKey: string | null;
  studentsCoded: number;
  demoCoded: number;
  note: string;
}

export const DB_SCHEMA = 2;

interface DB {
  schema: number;
  legacyStudentImports: Record<string, string>;
  /** Bộ đếm cấp mã: chỉ tăng, không giảm, không tái sử dụng (kể cả khi xóa tài khoản). */
  counters: { studentCode: number; demoCode: number };
  /** Mốc thời gian đăng ký trên thiết bị này (chống đăng ký hàng loạt). */
  registrations: string[];
  /** Lần thử sai (khôi phục tài khoản, mã lớp) theo khóa – chống dò mã. */
  failures: Record<string, string[]>;
  migrations: MigrationRecord[];
  users: StoredUser[];
  sessions: { token: string; userId: string; createdAt: string }[];
  classes: ClassRoom[];
  progress: LessonProgress[];
  attempts: Attempt[];
  goals: Goal[];
  journals: Journal[];
  games: GameSession[];
  tutor: TutorEvent[];
  messages: TeacherMessage[];
  notices: Notice[];
  audit: AuditLog[];
  lessonOverrides: Record<string, LessonOverride>;
  customLessons: Lesson[];
  questionEdits: Record<string, Question>;
  questionHistory: Question[];
  assessmentEdits: Record<string, Assessment>;
  keywordEdits: Record<string, HistoryKeyword & { deleted?: boolean }>;
  /** Đề Kiểm tra nhanh do giáo viên sửa/duyệt (ghi đè bản nháp gốc theo bài). */
  quickQuizEdits: Record<string, QuickQuiz>;
  gameSets: GameSet[];
  gameDrafts: { userId: string; gameId: string; state: unknown; updatedAt: string }[];
  /** Cái rương bí mật: các lần máy chủ đã chấm câu Toán (để đối chiếu khi lưu lượt chơi). */
  gameChecks: { userId: string; questionId: string; correct: boolean; at: string }[];
  /** TMath Game World: mỗi lượt chơi là một bản ghi riêng, không ghi đè lượt cũ. */
  gameRuns: GameRun[];
  gameMissions: GameMission[];
  lessonGames: Record<string, GameId[]>;
  disabledGenerators: string[];
  pairEdits: Record<string, GamePair & { deleted?: boolean }>;
  wordEdits: Record<string, CipherWord & { deleted?: boolean }>;
}

const DB_KEY = 'tmath.v1.db';
const SESSION_KEY = 'tmath.v1.session';

function emptyDb(): DB {
  return {
    schema: DB_SCHEMA, legacyStudentImports: {}, counters: { studentCode: 0, demoCode: 0 }, registrations: [], failures: {}, migrations: [], users: [], sessions: [], classes: [], progress: [], attempts: [], goals: [], journals: [], games: [], tutor: [],
    messages: [], notices: [], audit: [], lessonOverrides: {}, customLessons: [], questionEdits: {}, questionHistory: [], assessmentEdits: {},
    keywordEdits: {}, gameSets: [], gameDrafts: [], quickQuizEdits: {},
    gameChecks: [], gameRuns: [], gameMissions: [], lessonGames: {}, disabledGenerators: [], pairEdits: {}, wordEdits: {},
  };
}

export { newId };

const now = () => new Date().toISOString();

/** Băm mật khẩu: PBKDF2 (Web Crypto). Nếu trình duyệt thiếu Web Crypto, dùng SHA-256 lặp, đánh dấu "js:". */
async function hashPassword(password: string, salt: string, scheme: 'auto' | 'js' = 'auto'): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (scheme === 'js' || !subtle) {
    const enc = new TextEncoder();
    let h = sha256(enc.encode(salt + '\u0000' + password));
    for (let i = 0; i < 5000; i++) {
      const next = new Uint8Array(h.length + 1);
      next.set(h);
      next[h.length] = i & 255;
      h = sha256(next);
    }
    return 'js:' + toHex(h);
  }
  const key = await subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 120_000 }, key, 256);
  return toHex(new Uint8Array(bits));
}

async function passwordMatches(password: string, u: { salt: string; passwordHash: string }, derive: (p: string, s: string) => Promise<string> = hashPassword): Promise<boolean> {
  if (u.passwordHash.startsWith('js:')) return (await hashPassword(password, u.salt, 'js')) === u.passwordHash;
  if (!globalThis.crypto?.subtle) throw new ApiError('Tài khoản này được tạo trên trình duyệt khác. Hãy mở bằng Chrome, Edge hoặc Safari bản mới.', 'unavailable');
  return (await derive(password, u.salt)) === u.passwordHash;
}

const USERNAME_RE = /^[a-z0-9._-]{3,30}$/;
function validateCredentials(username: string, password: string, displayName: string) {
  if (!USERNAME_RE.test(username)) throw new ApiError('Tên đăng nhập gồm 3–30 kí tự: chữ thường không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang.');
  if (password.length < 6) throw new ApiError('Mật khẩu cần ít nhất 6 kí tự.');
  if (!displayName.trim() || displayName.trim().length > 40) throw new ApiError('Tên hiển thị cần từ 1 đến 40 kí tự.');
}

function makeJoinCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  globalThis.crypto.getRandomValues(bytes);
  return [...bytes].map((b) => alphabet[b % alphabet.length]).join('');
}

function publicUser(u: StoredUser): User {
  const { passwordHash: _h, salt: _s, recoveryHash: _rh, recoverySalt: _rs, ...rest } = u;
  return { ...rest, classHistory: rest.classHistory.map((m) => ({ ...m })) };
}

/** Mã khôi phục 12 kí tự (không có 0/O/1/I dễ nhầm), hiện cho học sinh một lần, chỉ lưu bản băm. */
function makeRecoveryCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(12);
  globalThis.crypto.getRandomValues(bytes);
  const raw = [...bytes].map((b) => alphabet[b % alphabet.length]).join('');
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}`;
}
const normRecovery = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, '');

function codeNumber(code: string | null | undefined, prefix: string): number {
  if (!code || !code.startsWith(prefix)) return 0;
  const n = Number(code.slice(prefix.length));
  return Number.isInteger(n) ? n : 0;
}

/**
 * Nâng cấp dữ liệu cũ lên cấu trúc hiện tại. Chỉ BỔ SUNG trường mới, không xóa bản ghi nào.
 * - schema 1 → 2: thêm mã học sinh (theo thứ tự ngày tạo tài khoản), khối lớp, lịch sử lớp, bộ đếm.
 * Hàm thuần, có thể gọi lại nhiều lần (idempotent).
 */
export function migrateDb(input: Record<string, unknown>): { db: DB; changed: boolean; record: Omit<MigrationRecord, 'backupKey'> | null } {
  const db = { ...emptyDb(), ...input } as DB;
  const from = typeof input.schema === 'number' ? input.schema : 1;
  let changed = from !== DB_SCHEMA;
  db.counters = { studentCode: 0, demoCode: 0, ...(input.counters as DB['counters'] | undefined) };
  db.registrations ??= [];
  db.failures ??= {};
  db.migrations ??= [];
  db.users = (db.users ?? []).map((u) => {
    const cls = u.classId ? db.classes.find((c) => c.id === u.classId) : null;
    const filled: StoredUser = {
      ...u,
      studentCode: u.studentCode ?? null,
      grade: u.grade ?? null,
      avatar: u.avatar ?? null,
      consentAt: u.consentAt ?? null,
      classHistory: u.classHistory ?? (u.classId ? [{ classId: u.classId, className: cls?.name ?? 'Lớp cũ', joinedAt: u.createdAt, leftAt: null }] : []),
    };
    if (!u.classHistory || u.studentCode === undefined) changed = true;
    return filled;
  });
  // Bộ đếm không bao giờ nhỏ hơn mã lớn nhất đã cấp → không tái sử dụng mã.
  for (const u of db.users) {
    db.counters.studentCode = Math.max(db.counters.studentCode, codeNumber(u.studentCode, STUDENT_CODE_PREFIX));
    db.counters.demoCode = Math.max(db.counters.demoCode, codeNumber(u.studentCode, DEMO_CODE_PREFIX));
  }
  const missing = db.users
    .filter((u) => u.role === 'student' && !u.studentCode)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
  let studentsCoded = 0;
  let demoCoded = 0;
  for (const u of missing) {
    if (u.isDemo) { u.studentCode = formatStudentCode(++db.counters.demoCode, DEMO_CODE_PREFIX); demoCoded++; }
    else { u.studentCode = formatStudentCode(++db.counters.studentCode); studentsCoded++; }
    changed = true;
  }
  db.schema = DB_SCHEMA;
  const record = changed
    ? { from, to: DB_SCHEMA, at: new Date().toISOString(), studentsCoded, demoCoded, note: from < 2 ? 'Cấp mã học sinh TM.HS theo thứ tự ngày tạo tài khoản; giữ nguyên lớp, tiến độ, bài làm, nhật ký.' : 'Bổ sung mã cho tài khoản còn thiếu.' }
    : null;
  return { db, changed, record };
}

/** Khóa ghi dữ liệu: Web Locks (đồng bộ giữa các thẻ trình duyệt) hoặc hàng đợi trong cùng tiến trình. */
const localQueues = new WeakMap<object, Promise<unknown>>();
async function withWriteLock<T>(scope: object, fn: () => Promise<T>): Promise<T> {
  const locks = (globalThis as { navigator?: { locks?: { request: (name: string, cb: () => Promise<T>) => Promise<T> } } }).navigator?.locks;
  if (locks?.request) return locks.request('tmath-db-write', fn);
  const prev = localQueues.get(scope) ?? Promise.resolve();
  const run = prev.then(fn, fn);
  localQueues.set(scope, run.catch(() => undefined));
  return run;
}

const REG_LIMIT = { count: 10, windowMs: 10 * 60_000 };
const FAIL_LIMIT = { count: 5, windowMs: 15 * 60_000 };

export function toPublicQuestion(q: Question): PublicQuestion {
  // Bỏ đáp án, lời giải, gợi ý, hướng dẫn chấm và đáp số mẫu – chỉ giữ nhãn ô đáp số.
  const { answer: _a, solution: _s, hints: _h, rubric: _r, finalAnswer, ...rest } = q;
  return finalAnswer ? { ...rest, finalLabel: finalAnswer.label } : rest;
}

/** Lượt chơi gửi cho trình duyệt: bỏ đáp án, giải thích, gợi ý của các câu. */
function publicItem(it: GameItem): PublicGameItem {
  const { answer: _a, accept: _ac, explanation: _e, solution: _s, hint: _h, reveal: _r, ...rest } = it;
  return rest;
}
function publicRun(run: GameRun): PublicGameRun {
  const { secret: _secret, ...rest } = run;
  return { ...rest, items: run.items.map(publicItem) };
}
/**
 * Lượt đã kết thúc (để xem lại): kèm đáp án Toán của các câu. Riêng Thám tử mật mã: KHÔNG gửi từ khóa và
 * không gửi chữ cái của các ô đã mất (sai/bỏ qua) – từ khóa chỉ có trong `solved` khi em giải mã thành công.
 */
function finishedRun(run: GameRun): GameRun {
  const { secret: _secret, ...rest } = run;
  if (!run.rules.finalWord) return { ...rest };
  const opened = new Set(run.answers.filter((a) => a.correct).map((a) => a.itemId));
  return { ...rest, items: run.items.map((it) => (opened.has(it.id) ? it : { ...it, reveal: undefined })) };
}
const viewRun = (run: GameRun): GameRun | PublicGameRun => (run.outcome === 'dang-choi' ? publicRun(run) : finishedRun(run));
/** Đáp án đúng dạng hiển thị (chỉ dùng sau khi câu đã kết thúc). */
function answerText(it: GameItem): string {
  if (it.kind === 'choice') return it.choices?.[it.answer as number] ?? '';
  if (it.kind === 'cells') return it.explanation;
  return String(it.answer);
}

/** Chuyển văn bản giáo viên soạn (RichText) thành phần bài học. */
function richPart(title: string, kind: Lesson['parts'][number]['kind'], source: string) {
  return source.trim() ? [{ title, kind, blocks: [{ t: 'rich' as const, source }] }] : [];
}

export class LocalApi implements TMathApi {
  readonly mode = 'local' as const;
  private db: DB;

  constructor(private store: KeyValueStore, readonly storageAvailable = true, private options: { registrationLimit?: number; guestRuns?: Map<string, GameRun>; multipleSessions?: boolean; passwordHasher?: (password: string, salt: string) => Promise<string> } = {}) {
    this.db = this.load();
    if (options.guestRuns) this.guestRuns = options.guestRuns;
    registerLocalFigures();
  }

  private derivePassword(password: string, salt: string) { return (this.options.passwordHasher ?? hashPassword)(password, salt); }

  /** Đọc dữ liệu từ bộ lưu, nâng cấp cấu trúc nếu cần (có sao lưu bản cũ trước khi ghi đè). */
  private load(): DB {
    const raw = this.store.get(DB_KEY);
    if (!raw) return emptyDb();
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(raw);
    } catch {
      // Dữ liệu hỏng: giữ bản sao để không mất hẳn, rồi khởi tạo mới.
      try { this.store.set(DB_KEY + '.backup-' + Date.now(), raw); } catch { /* bộ nhớ đầy */ }
      return emptyDb();
    }
    const { db, changed, record } = migrateDb(parsed);
    if (changed && record) {
      let backupKey: string | null = DB_KEY + `.backup-schema${record.from}-` + Date.now();
      try { this.store.set(backupKey, raw); } catch { backupKey = null; }
      db.migrations.push({ ...record, backupKey });
      try { this.store.set(DB_KEY, JSON.stringify(db)); } catch { /* giữ trong bộ nhớ; lần ghi sau sẽ báo lỗi */ }
    }
    return db;
  }

  /** Đọc lại dữ liệu mới nhất (khi thẻ trình duyệt khác vừa ghi). */
  reload() {
    this.db = this.load();
  }

  private persist() {
    this.store.set(DB_KEY, JSON.stringify(this.db));
  }

  private recentFailures(key: string): string[] {
    const since = Date.now() - FAIL_LIMIT.windowMs;
    return (this.db.failures[key] ?? []).filter((t) => new Date(t).getTime() > since);
  }

  private assertNotThrottled(key: string, message: string) {
    if (this.recentFailures(key).length >= FAIL_LIMIT.count) throw new ApiError(message, 'forbidden');
  }

  private noteFailure(key: string) {
    this.db.failures[key] = [...this.recentFailures(key), now()];
    this.persist();
  }

  private audit(actorId: string, action: string, target: string) {
    this.db.audit.unshift({ id: newId('log-'), actorId, action, target, at: now() });
    this.db.audit = this.db.audit.slice(0, 500);
  }

  /* ---------------- phiên đăng nhập & phân quyền ---------------- */

  private currentUserSync(): StoredUser | null {
    const token = this.store.get(SESSION_KEY);
    if (!token) return null;
    const s = this.db.sessions.find((x) => x.token === token);
    if (!s) return null;
    const u = this.db.users.find((x) => x.id === s.userId);
    if (!u || u.status !== 'active') return null;
    return u;
  }

  private requireUser(): StoredUser {
    const u = this.currentUserSync();
    if (!u) throw new ApiError('Em cần đăng nhập để dùng chức năng này.', 'unauthenticated');
    return u;
  }

  private requireRole(...roles: Role[]): StoredUser {
    const u = this.requireUser();
    if (!roles.includes(u.role)) throw new ApiError('Tài khoản không có quyền thực hiện thao tác này.', 'forbidden');
    return u;
  }

  private isStaff(u: User | null) {
    return !!u && (u.role === 'teacher' || u.role === 'admin');
  }

  /** Học sinh: chỉ chính mình. Giáo viên: học sinh lớp mình phụ trách. Admin: tất cả. */
  private assertCanView(actor: StoredUser, studentId: string) {
    if (actor.id === studentId || actor.role === 'admin') return;
    if (actor.role === 'teacher') {
      const st = this.db.users.find((u) => u.id === studentId);
      const cls = st?.classId ? this.db.classes.find((c) => c.id === st.classId) : null;
      if (cls && cls.teacherId === actor.id) return;
    }
    throw new ApiError('Không có quyền xem dữ liệu của học sinh này.', 'forbidden');
  }

  private assertOwnsClass(actor: StoredUser, classId: string): ClassRoom {
    const cls = this.db.classes.find((c) => c.id === classId);
    if (!cls) throw new ApiError('Không tìm thấy lớp.', 'not_found');
    if (actor.role !== 'admin' && cls.teacherId !== actor.id) throw new ApiError('Lớp này không do thầy/cô phụ trách.', 'forbidden');
    return cls;
  }

  private startSession(u: StoredUser) {
    const token = newId('s-');
    const own = this.options.multipleSessions ? this.db.sessions.filter(s => s.userId === u.id).slice(-4) : [];
    this.db.sessions = this.db.sessions.filter((s) => s.userId !== u.id).concat(own, { token, userId: u.id, createdAt: now() });
    this.persist();
    this.store.set(SESSION_KEY, token);
  }

  async getSession() {
    const u = this.currentUserSync();
    return u ? publicUser(u) : null;
  }

  async needsSetup() {
    return !this.db.users.some((u) => u.role === 'admin');
  }

  /**
   * Tạo tài khoản. Phần băm mật khẩu (bất đồng bộ) chạy trước; phần kiểm tra trùng tên + cấp mã + ghi
   * chạy ĐỒNG BỘ ngay sau khi đọc lại dữ liệu mới nhất, nên hai lượt đăng ký cùng lúc không thể nhận cùng một mã.
   */
  private async createUser(
    input: { username: string; password: string; displayName: string },
    role: Role, classId: string | null, isDemo = false,
    extra: { grade?: number | null; consentAt?: string | null; recoveryCode?: string; fresh?: boolean } = {},
  ) {
    const username = input.username.trim().toLowerCase();
    validateCredentials(username, input.password, input.displayName);
    if (this.db.users.some((u) => u.username === username)) throw new ApiError('Tên đăng nhập đã có người dùng. Em chọn tên khác nhé.', 'conflict');
    const salt = newId();
    const passwordHash = await this.derivePassword(input.password, salt);
    const recoverySalt = extra.recoveryCode ? newId() : null;
    const recoveryHash = extra.recoveryCode ? await this.derivePassword(normRecovery(extra.recoveryCode), recoverySalt!) : null;
    // ---- đoạn đồng bộ: đọc lại (khi đăng ký) → kiểm tra → cấp mã → ghi ----
    if (extra.fresh) this.reload();
    if (this.db.users.some((u) => u.username === username)) throw new ApiError('Tên đăng nhập đã có người dùng. Em chọn tên khác nhé.', 'conflict');
    const cls = classId ? this.db.classes.find((c) => c.id === classId) : null;
    let studentCode: string | null = null;
    if (role === 'student') {
      const taken = new Set(this.db.users.map((u) => u.studentCode).filter(Boolean));
      do {
        studentCode = isDemo ? formatStudentCode(++this.db.counters.demoCode, DEMO_CODE_PREFIX) : formatStudentCode(++this.db.counters.studentCode);
      } while (taken.has(studentCode));
    }
    const at = now();
    const user: StoredUser = {
      id: newId('u-'), username, displayName: input.displayName.trim(), role, classId, createdAt: at, isDemo, status: 'active',
      studentCode, grade: extra.grade ?? null, avatar: null, consentAt: extra.consentAt ?? null,
      classHistory: cls ? [{ classId: cls.id, className: cls.name, joinedAt: at, leftAt: null }] : [],
      salt, passwordHash, recoverySalt, recoveryHash,
    };
    this.db.users.push(user);
    return user;
  }

  private findClassByCode(joinCode: string): ClassRoom {
    const code = joinCode.trim().toUpperCase();
    const cls = this.db.classes.find((c) => c.joinCode.trim().toUpperCase() === code);
    if (!cls) throw new ApiError('Mã lớp không đúng. Em kiểm tra lại mã giáo viên đã phát.', 'not_found');
    if (!cls.joinCodePermanent && new Date(cls.joinCodeExpiresAt).getTime() < Date.now()) throw new ApiError('Mã lớp đã hết hạn. Em nhờ giáo viên cấp mã mới.', 'invalid');
    return cls;
  }

  async setupFirstAdmin(input: { username: string; password: string; displayName: string }) {
    if (!(await this.needsSetup())) throw new ApiError('Hệ thống đã có quản trị viên.', 'conflict');
    const u = await this.createUser(input, 'admin', null);
    this.audit(u.id, 'khoi-tao-he-thong', u.username);
    this.startSession(u);
    return publicUser(u);
  }

  /**
   * Học sinh tự đăng ký – KHÔNG cần mã lớp. Hệ thống cấp mã TM.HS, tạo hồ sơ (dữ liệu học tập gắn với id nội bộ)
   * và mã khôi phục (hiện một lần). Mã lớp là tùy chọn: nếu có thì tham gia lớp ngay sau khi tạo tài khoản.
   */
  async register(input: RegisterInput) {
    if (input.website) throw new ApiError('Không tạo được tài khoản. Em thử lại nhé.', 'invalid'); // ô bẫy chống máy tự động
    if (!input.guardianConsent) throw new ApiError('Em cần xác nhận bố mẹ hoặc người giám hộ đã biết và đồng ý cho em tạo tài khoản.');
    const grade = input.grade ?? null;
    if (grade !== null && !(GRADES as readonly number[]).includes(grade)) throw new ApiError('Khối lớp chỉ từ 6 đến 9.');
    return withWriteLock(this.store, async () => {
      this.reload();
      const since = Date.now() - REG_LIMIT.windowMs;
      const recent = this.db.registrations.filter((t) => new Date(t).getTime() > since);
      if (recent.length >= (this.options.registrationLimit ?? REG_LIMIT.count)) throw new ApiError('Thiết bị này vừa tạo nhiều tài khoản. Em đợi ít phút rồi thử lại.', 'forbidden');
      const cls = input.joinCode?.trim() ? this.findClassByCode(input.joinCode) : null;
      const recoveryCode = makeRecoveryCode();
      const u = await this.createUser(input, 'student', cls?.id ?? null, cls?.isDemo ?? false, { grade, consentAt: now(), recoveryCode, fresh: true });
      this.db.registrations = [...this.db.registrations.filter((t) => new Date(t).getTime() > since), now()].slice(-50);
      this.audit(u.id, 'dang-ky', `${u.studentCode}${cls ? ' → ' + cls.name : ''}`);
      this.startSession(u); // ghi dữ liệu
      return { user: publicUser(u), recoveryCode };
    });
  }

  async previewClass(joinCode: string): Promise<ClassPreview> {
    const u = this.requireRole('student');
    const key = 'lop:' + u.id;
    this.assertNotThrottled(key, 'Em đã nhập sai mã lớp nhiều lần. Em đợi 15 phút rồi thử lại.');
    let cls: ClassRoom;
    try { cls = this.findClassByCode(joinCode); } catch (x) { this.noteFailure(key); throw x; }
    const teacher = this.db.users.find((t) => t.id === cls.teacherId);
    return { name: cls.name, schoolYear: cls.schoolYear, teacherName: teacher?.displayName ?? 'Giáo viên', isCurrent: u.classId === cls.id, hasCurrentClass: !!u.classId };
  }

  /** Tham gia hoặc chuyển lớp: chỉ đổi quan hệ lớp, giữ nguyên tài khoản, mã học sinh và lịch sử học tập. */
  async joinClass(joinCode: string) {
    const u = this.requireRole('student');
    const key = 'lop:' + u.id;
    this.assertNotThrottled(key, 'Em đã nhập sai mã lớp nhiều lần. Em đợi 15 phút rồi thử lại.');
    let cls: ClassRoom;
    try { cls = this.findClassByCode(joinCode); } catch (x) { this.noteFailure(key); throw x; }
    if (u.classId === cls.id) throw new ApiError('Em đang ở lớp này rồi.', 'conflict');
    const at = now();
    const from = u.classId ? this.db.classes.find((c) => c.id === u.classId)?.name : null;
    u.classHistory = u.classHistory.map((m) => (m.leftAt ? m : { ...m, leftAt: at }));
    u.classHistory.push({ classId: cls.id, className: cls.name, joinedAt: at, leftAt: null });
    u.classId = cls.id;
    this.audit(u.id, from ? 'chuyen-lop' : 'tham-gia-lop', `${u.studentCode}: ${from ? from + ' → ' : ''}${cls.name}`);
    this.persist();
    return publicUser(u);
  }

  /** Giáo viên đưa học sinh ra khỏi lớp mình phụ trách (tài khoản và lịch sử học tập giữ nguyên). */
  async removeStudentFromClass(userId: string) {
    const actor = this.requireRole('teacher', 'admin');
    const st = this.db.users.find((x) => x.id === userId && x.role === 'student');
    if (!st || !st.classId) throw new ApiError('Học sinh không ở lớp nào.', 'not_found');
    const cls = this.assertOwnsClass(actor, st.classId);
    const at = now();
    st.classHistory = st.classHistory.map((m) => (m.leftAt ? m : { ...m, leftAt: at }));
    st.classId = null;
    this.audit(actor.id, 'roi-lop', `${st.studentCode} khỏi ${cls.name}`);
    this.persist();
  }

  /** Khôi phục tài khoản không cần email: tên đăng nhập + mã khôi phục. Giới hạn số lần thử sai. */
  async recoverAccount(input: { username: string; recoveryCode: string; newPassword: string }) {
    const username = input.username.trim().toLowerCase();
    const key = 'khoi-phuc:' + username;
    this.assertNotThrottled(key, 'Đã thử sai quá nhiều lần. Em đợi 15 phút hoặc nhờ giáo viên đặt lại mật khẩu.');
    if (input.newPassword.length < 6) throw new ApiError('Mật khẩu mới cần ít nhất 6 kí tự.');
    const u = this.db.users.find((x) => x.username === username);
    const ok = !!u?.recoveryHash && !!u.recoverySalt && (await this.derivePassword(normRecovery(input.recoveryCode), u.recoverySalt)) === u.recoveryHash;
    if (!u || !ok) {
      this.noteFailure(key);
      throw new ApiError('Tên đăng nhập hoặc mã khôi phục chưa đúng.', 'unauthenticated');
    }
    if (u.status !== 'active') throw new ApiError('Tài khoản đang bị khóa. Em liên hệ giáo viên.', 'forbidden');
    const recoveryCode = makeRecoveryCode();
    u.salt = newId();
    u.passwordHash = await this.derivePassword(input.newPassword, u.salt);
    u.recoverySalt = newId();
    u.recoveryHash = await this.derivePassword(normRecovery(recoveryCode), u.recoverySalt);
    this.db.sessions = this.db.sessions.filter((x) => x.userId !== u.id); // đăng xuất mọi phiên cũ
    delete this.db.failures[key];
    this.audit(u.id, 'khoi-phuc-tai-khoan', u.studentCode ?? u.username);
    this.persist();
    return { recoveryCode };
  }

  async regenerateRecoveryCode(password: string) {
    const u = this.requireUser();
    if (!(await passwordMatches(password, u, this.options.passwordHasher))) throw new ApiError('Mật khẩu chưa đúng.');
    const recoveryCode = makeRecoveryCode();
    u.recoverySalt = newId();
    u.recoveryHash = await this.derivePassword(normRecovery(recoveryCode), u.recoverySalt);
    this.audit(u.id, 'tao-ma-khoi-phuc', u.studentCode ?? u.username);
    this.persist();
    return { recoveryCode };
  }

  async hasRecoveryCode() {
    const u = this.requireUser();
    return !!u.recoveryHash;
  }

  async login(username: string, password: string) {
    const u = this.db.users.find((x) => x.username === username.trim().toLowerCase());
    if (!u || !(await passwordMatches(password, u, this.options.passwordHasher))) throw new ApiError('Tên đăng nhập hoặc mật khẩu chưa đúng.', 'unauthenticated');
    if (u.status !== 'active') throw new ApiError('Tài khoản đang bị khóa. Em liên hệ giáo viên.', 'forbidden');
    this.startSession(u);
    return publicUser(u);
  }

  async logout() {
    const token = this.store.get(SESSION_KEY);
    this.db.sessions = this.db.sessions.filter((s) => s.token !== token);
    this.persist();
    this.store.remove(SESSION_KEY);
  }

  async changePassword(oldPassword: string, newPassword: string) {
    const u = this.requireUser();
    if (!(await passwordMatches(oldPassword, u, this.options.passwordHasher))) throw new ApiError('Mật khẩu hiện tại chưa đúng.');
    if (newPassword.length < 6) throw new ApiError('Mật khẩu mới cần ít nhất 6 kí tự.');
    if (newPassword === oldPassword) throw new ApiError('Mật khẩu mới phải khác mật khẩu hiện tại.');
    u.salt = newId();
    u.passwordHash = await this.derivePassword(newPassword, u.salt);
    u.mustChangePassword = false;
    const currentToken = this.store.get(SESSION_KEY);
    this.db.sessions = this.db.sessions.filter(s => s.userId !== u.id || s.token === currentToken);
    this.persist();
  }

  /** Học sinh tự sửa tên hiển thị, khối lớp, ảnh đại diện. Mã học sinh, lớp và ngày tạo không sửa được ở đây. */
  async updateMyProfile(input: { displayName: string; grade?: number | null; avatar?: string | null }) {
    const u = this.requireUser();
    const name = input.displayName.trim();
    if (!name || name.length > 40) throw new ApiError('Tên hiển thị cần từ 1 đến 40 kí tự.');
    if (input.grade !== undefined && input.grade !== null && !(GRADES as readonly number[]).includes(input.grade)) throw new ApiError('Khối lớp chỉ từ 6 đến 9.');
    if (input.avatar !== undefined && input.avatar !== null && !/^[a-z0-9-]{1,30}$/.test(input.avatar)) throw new ApiError('Ảnh đại diện không hợp lệ.');
    u.displayName = name;
    if (input.grade !== undefined) u.grade = input.grade;
    if (input.avatar !== undefined) u.avatar = input.avatar;
    this.persist();
    return publicUser(u);
  }

  /* ---------------- học liệu ---------------- */

  private mergedLessons(): Lesson[] {
    const all = [...baseCurriculum.lessons, ...this.db.customLessons];
    return all.map((l) => {
      const o = this.db.lessonOverrides[l.id];
      return o
        ? { ...l, objectives: o.objectives ?? l.objectives, expansion: o.expansion ?? l.expansion, expansionEnabled: o.expansionEnabled ?? l.expansionEnabled, status: o.status ?? l.status, title: o.title ?? l.title, updatedAt: o.updatedAt }
        : l;
    });
  }

  async getCurriculum(): Promise<Curriculum> {
    const viewer = this.currentUserSync();
    const staff = this.isStaff(viewer);
    const lessons = this.mergedLessons().filter((l) => staff || l.status === 'published');
    const ids = new Set(lessons.map((l) => l.id));
    const chapters = baseCurriculum.chapters.map((c) => {
      const custom = this.db.customLessons.filter((l) => l.chapterId === c.id);
      const order = [...c.lessonIds, ...custom.map((l) => l.id)]
        .filter((id) => ids.has(id))
        .sort((a, b) => (lessons.find((l) => l.id === a)?.number ?? 99) - (lessons.find((l) => l.id === b)?.number ?? 99));
      return { ...c, lessonIds: order };
    });
    return { ...baseCurriculum, chapters, lessons };
  }

  async getLesson(id: string) {
    const cur = await this.getCurriculum();
    return cur.lessons.find((l) => l.id === id) ?? null;
  }

  private allQuestions(): Question[] {
    const base = baseQuestions.map((q) => this.db.questionEdits[q.id] ?? q);
    const custom = Object.values(this.db.questionEdits).filter((q) => !baseQuestions.some((b) => b.id === q.id));
    return [...base, ...custom];
  }

  async listQuestions(filter: QuestionFilter = {}) {
    const viewer = this.currentUserSync();
    const staff = this.isStaff(viewer);
    return this.allQuestions().filter((q) => {
      if (!(staff && filter.includeUnpublished) && q.status !== 'published') return false;
      if (filter.lessonId && q.lessonId !== filter.lessonId) return false;
      if (filter.chapter && q.chapter !== filter.chapter) return false;
      if (filter.ids && !filter.ids.includes(q.id)) return false;
      return true;
    });
  }

  async getQuestionVersion(id: string, version: number) {
    const current = this.allQuestions().find((q) => q.id === id);
    if (current && current.version === version) return current;
    return this.db.questionHistory.find((q) => q.id === id && q.version === version) ?? current ?? null;
  }

  private mergedAssessments(): Assessment[] {
    const base = baseAssessments.map((a) => this.db.assessmentEdits[a.id] ?? a);
    const custom = Object.values(this.db.assessmentEdits).filter((a) => !baseAssessments.some((b) => b.id === a.id));
    return [...base, ...custom];
  }

  async listAssessments() {
    const staff = this.isStaff(this.currentUserSync());
    const list = this.mergedAssessments().filter((a) => staff || a.status === 'published');
    // Kiểm tra ngắn sau bài: tạo từ ngân hàng câu hỏi của bài (cần ít nhất 3 câu khách quan).
    const byLesson = new Map<string, string[]>();
    for (const q of this.allQuestions())
      if (q.lessonId && q.status === 'published' && q.type !== 'essay') byLesson.set(q.lessonId, [...(byLesson.get(q.lessonId) ?? []), q.id]);
    const lessons = this.mergedLessons();
    // Kiểm tra nhanh 4 câu cuối bài (đề đã được giáo viên duyệt).
    const quick = this.mergedQuickQuizzes().filter((qz) => qz.status === 'published');
    for (const qz of quick) {
      const l = lessons.find((x) => x.id === qz.lessonId);
      if (!l || (!staff && l.status !== 'published')) continue;
      list.push({
        id: quickAssessmentId(qz.lessonId), type: 'kiem-tra-ngan', kind: 'quick', title: `Kiểm tra nhanh – ${l.title}`, questionIds: qz.questionIds,
        points: Object.fromEntries(qz.questionIds.map((id, i) => [id, qz.points[i]])), durationMinutes: null, mode: 'tu-luyen', status: 'published', lessonId: qz.lessonId, shuffle: false,
      });
    }
    for (const [lessonId, ids] of byLesson) {
      const l = lessons.find((x) => x.id === lessonId);
      if (quick.some((qz) => qz.lessonId === lessonId)) continue; // đã có Kiểm tra nhanh 4 câu thì không tạo đề tự động cũ
      if (ids.length >= 3 && l && (staff || l.status === 'published') && !list.some((a) => a.id === `ktn-${lessonId}`))
        list.push({ id: `ktn-${lessonId}`, type: 'kiem-tra-ngan', title: `Kiểm tra ngắn – ${l.title}`, questionIds: ids.slice(0, 10), durationMinutes: 10, mode: 'tu-luyen', status: 'published', lessonId, shuffle: true });
    }
    return list;
  }

  async listPracticeSets(): Promise<PracticeSet[]> {
    return basePracticeSets;
  }

  /* ---------------- tiến độ ---------------- */

  async listMyProgress() {
    const u = this.requireUser();
    return this.db.progress.filter((p) => p.userId === u.id);
  }

  async getMyProgress(lessonId: string) {
    const u = this.currentUserSync();
    if (!u) return null;
    return this.db.progress.find((p) => p.userId === u.id && p.lessonId === lessonId) ?? null;
  }

  async saveMyProgress(lessonId: string, patch: Partial<Omit<LessonProgress, 'userId' | 'lessonId'>>) {
    const u = this.requireUser();
    const sections: LessonProgress['viewedSections'] = ['muc-tieu', 'trong-tam', 'vi-du', 'mo-rong', 'tong-ket', 'tu-danh-gia', 'kiem-tra-nhanh'];
    patch = {
      ...(patch.viewedSections ? { viewedSections: patch.viewedSections.filter(s => sections.includes(s)) } : {}),
      ...(patch.lastSection && sections.includes(patch.lastSection) ? { lastSection: patch.lastSection } : {}),
      ...(patch.personalGoal !== undefined ? { personalGoal: String(patch.personalGoal).slice(0, 1000) } : {}),
      ...(patch.note !== undefined ? { note: String(patch.note).slice(0, 1000) } : {}),
      ...(patch.selfRating && ['da-hieu', 'can-luyen', 'can-ho-tro'].includes(patch.selfRating) ? { selfRating: patch.selfRating } : {}),
      ...(patch.reviewCount !== undefined ? { reviewCount: Math.max(0, Math.min(100000, Math.floor(Number(patch.reviewCount) || 0))) } : {}),
    };
    let p = this.db.progress.find((x) => x.userId === u.id && x.lessonId === lessonId);
    if (!p) {
      p = { userId: u.id, lessonId, status: 'in_progress', viewedSections: [], lastSection: 'muc-tieu', personalGoal: '', selfRating: null, note: '', reviewCount: 0, lastOpenedAt: now(), completedAt: null, updatedAt: now() };
      this.db.progress.push(p);
    }
    const wasCompleted = p.status === 'completed';
    const studyDates = [...new Set([...(p.studyDates ?? []), studyDate(p.lastOpenedAt), studyDate()])].filter(Boolean).sort();
    Object.assign(p, patch, { updatedAt: now(), lastOpenedAt: now() });
    p.studyDates = studyDates;
    if (patch.viewedSections) p.viewedSections = [...new Set(patch.viewedSections)];
    // Hoàn thành khi đã xem các mục bắt buộc và tự đánh giá. "Mở rộng kiến thức" là tự chọn.
    const required: LessonProgress['viewedSections'] = ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'];
    if (required.every((s) => p!.viewedSections.includes(s)) && p.selfRating) {
      if (!wasCompleted) p.completedAt = now();
      p.status = p.selfRating === 'da-hieu' ? 'completed' : 'needs_review';
      if (p.status === 'needs_review') p.completedAt = p.completedAt ?? now();
    } else if (!wasCompleted) {
      p.status = 'in_progress';
    }
    this.persist();
    return { ...p };
  }

  /* ---------------- luyện tập & kiểm tra ---------------- */

  async savePracticeAttempt(input: { activityId: string; title: string; lessonId?: string | null; chapterId?: string | null; questionIds: string[]; answers: AttemptAnswer[]; startedAt: string }) {
    const u = this.requireUser();
    const qs = this.allQuestions();
    // Chấm lại tại "máy chủ" – không tin kết quả do giao diện gửi lên.
    const answers = input.answers.map((a) => {
      const q = qs.find((x) => x.id === a.questionId);
      if (!q) throw new ApiError('Câu hỏi không tồn tại: ' + a.questionId, 'not_found');
      const response = capResponse(a.response);
      const g = gradeAnswer(q, response, 1);
      const base: AttemptAnswer = { questionId: q.id, version: q.version, response, usedHints: a.usedHints, ...g };
      return q.type === 'essay' && a.selfGrade ? applySelfGrade(base, a.selfGrade) : base;
    });
    const attempt: Attempt = {
      id: newId('at-'), userId: u.id, activityType: 'practice', activityId: input.activityId, title: input.title, lessonId: input.lessonId ?? null,
      chapterId: input.chapterId ?? null, mode: 'tu-luyen', status: 'submitted', questionIds: input.questionIds,
      questionVersions: Object.fromEntries(answers.map((a) => [a.questionId, a.version])), answers, startedAt: input.startedAt, submittedAt: now(), deadlineAt: null,
      ...summarize(answers),
    };
    this.db.attempts.push(attempt);
    this.persist();
    return attempt;
  }

  async startAssessment(assessmentId: string) {
    const u = this.requireUser();
    const a = (await this.listAssessments()).find((x) => x.id === assessmentId);
    if (!a) throw new ApiError('Không tìm thấy đề kiểm tra.', 'not_found');
    let attempt = this.db.attempts.find((x) => x.userId === u.id && x.activityId === assessmentId && x.status === 'in_progress');
    if (attempt && attempt.deadlineAt && new Date(attempt.deadlineAt).getTime() < Date.now()) {
      // Hết giờ khi đang gián đoạn: tự nộp phần đã lưu.
      await this.finalize(attempt, Object.fromEntries(attempt.answers.map((x) => [x.questionId, x.response])));
      attempt = undefined;
    }
    if (!attempt) {
      const qs = this.allQuestions();
      const ids = a.shuffle ? seededShuffle(a.questionIds, u.id + Date.now()) : a.questionIds;
      const usable = ids.filter((id) => qs.some((q) => q.id === id));
      attempt = {
        id: newId('at-'), userId: u.id, activityType: 'assessment', activityId: a.id, title: a.title, lessonId: a.lessonId ?? null, chapterId: null,
        mode: a.mode, status: 'in_progress', questionIds: usable,
        questionVersions: Object.fromEntries(usable.map((id) => [id, qs.find((q) => q.id === id)!.version])),
        answers: [], startedAt: now(), submittedAt: null,
        deadlineAt: a.durationMinutes ? new Date(Date.now() + a.durationMinutes * 60_000).toISOString() : null,
        score: 0, maxScore: 0, pendingSelfGrade: 0,
      };
      this.db.attempts.push(attempt);
      this.persist();
    }
    const questions = await Promise.all(attempt.questionIds.map((id) => this.getQuestionVersion(id, attempt!.questionVersions[id])));
    return {
      attempt: { ...attempt },
      questions: questions.filter((q): q is Question => !!q).map((q) => ({ ...toPublicQuestion(q), points: a.points?.[q.id] ?? q.points })),
    };
  }

  private ownAttempt(attemptId: string) {
    const u = this.requireUser();
    const at = this.db.attempts.find((x) => x.id === attemptId);
    if (!at) throw new ApiError('Không tìm thấy lượt làm bài.', 'not_found');
    if (at.userId !== u.id) throw new ApiError('Đây không phải bài làm của em.', 'forbidden');
    return at;
  }

  async saveAssessmentDraft(attemptId: string, responses: Record<string, AttemptAnswer['response']>) {
    const at = this.ownAttempt(attemptId);
    if (at.status !== 'in_progress') return;
    at.answers = at.questionIds.map((id) => ({ questionId: id, version: at.questionVersions[id], response: capResponse(responses[id] ?? null), correct: null, earned: 0, max: 0, usedHints: 0 }));
    this.persist();
  }

  private async finalize(at: Attempt, responses: Record<string, AttemptAnswer['response']>) {
    const assessment = this.mergedAssessments().find((a) => a.id === at.activityId) ?? (await this.listAssessments()).find((a) => a.id === at.activityId);
    const usePoints = !!assessment && at.questionIds.some((id) => this.allQuestions().find((q) => q.id === id)?.points);
    const answers: AttemptAnswer[] = [];
    for (const id of at.questionIds) {
      const q = await this.getQuestionVersion(id, at.questionVersions[id]);
      if (!q) continue;
      const max = assessment?.points?.[id] ?? maxPoints(q, usePoints);
      const response = capResponse(responses[id] ?? null);
      const base: AttemptAnswer = { questionId: id, version: q.version, response, usedHints: 0, ...gradeAnswer(q, response, max) };
      if (assessment?.kind === 'quick' && q.type === 'essay') {
        Object.assign(base, suggestEssay(q, response, max));
        if (essayState(base) === 'bo-trong') base.correct = false; // bỏ trống: 0 điểm, không cần chấm
      }
      answers.push(base);
    }
    Object.assign(at, { answers, status: 'submitted', submittedAt: now(), ...summarize(answers) });
    this.persist();
    return at;
  }

  async submitAssessment(attemptId: string, responses: Record<string, AttemptAnswer['response']>) {
    const at = this.ownAttempt(attemptId);
    // Nộp lặp (bấm 2 lần, mạng chập chờn) trả về đúng kết quả đã chốt, không tạo bản ghi mới.
    if (at.status === 'submitted') return { ...at };
    return { ...(await this.finalize(at, responses)) };
  }

  async selfGrade(attemptId: string, questionId: string, grade: NonNullable<AttemptAnswer['selfGrade']>) {
    const at = this.ownAttempt(attemptId);
    if (at.status !== 'submitted') throw new ApiError('Chỉ tự chấm sau khi đã nộp bài.');
    const q = await this.getQuestionVersion(questionId, at.questionVersions[questionId]);
    if (!q || q.type !== 'essay') throw new ApiError('Chỉ câu tự luận mới tự chấm theo lời giải.');
    at.answers = at.answers.map((a) => (a.questionId === questionId ? applySelfGrade(a, grade) : a));
    Object.assign(at, summarize(at.answers));
    this.persist();
    return { ...at };
  }

  /* ---------------- Kiểm tra nhanh cuối bài ---------------- */

  private mergedQuickQuizzes(): QuickQuiz[] {
    const base = baseQuickQuizzes.map((qz) => this.db.quickQuizEdits[qz.lessonId] ?? qz);
    const extra = Object.values(this.db.quickQuizEdits).filter((qz) => !baseQuickQuizzes.some((b) => b.lessonId === qz.lessonId));
    return [...base, ...extra];
  }

  async listQuickQuizzes() {
    const staff = this.isStaff(this.currentUserSync());
    return this.mergedQuickQuizzes().filter((qz) => staff || qz.status === 'published').map((qz) => ({ ...qz, questionIds: [...qz.questionIds], points: [...qz.points] }));
  }

  /** Giáo viên lưu đề 4 câu. `publish`: duyệt luôn 4 câu hỏi (chuyển sang “Đã xuất bản”) và mở đề cho học sinh. */
  async saveQuickQuiz(input: { lessonId: string; questionIds: string[]; points: number[]; status: QuickQuiz['status'] }) {
    const u = this.requireRole('teacher', 'admin');
    if (!this.mergedLessons().some((l) => l.id === input.lessonId)) throw new ApiError('Không tìm thấy bài học.', 'not_found');
    const qs = this.allQuestions();
    const errs = validateQuickQuiz(input, (id) => qs.find((q) => q.id === id));
    if (errs.length) throw new ApiError(errs.join(' '));
    if (input.status === 'published') {
      for (const id of input.questionIds) {
        const q = this.allQuestions().find((x) => x.id === id)!;
        if (q.status !== 'published') {
          this.db.questionHistory.push(q);
          this.db.questionEdits[q.id] = { ...q, status: 'published', version: q.version + 1, updatedAt: now() };
          this.audit(u.id, 'duyet-cau-hoi', q.id);
        }
      }
    }
    const saved: QuickQuiz = { lessonId: input.lessonId, questionIds: [...input.questionIds], points: [...input.points], status: input.status, updatedAt: now(), updatedBy: u.id };
    this.db.quickQuizEdits[input.lessonId] = saved;
    this.audit(u.id, input.status === 'published' ? 'duyet-kiem-tra-nhanh' : 'luu-kiem-tra-nhanh', input.lessonId);
    this.persist();
    return { ...saved };
  }

  private async rubricFor(at: Attempt, questionId: string) {
    const q = await this.getQuestionVersion(questionId, at.questionVersions[questionId]);
    const ans = at.answers.find((a) => a.questionId === questionId);
    if (!q || !ans || q.type !== 'essay') throw new ApiError('Chỉ chấm theo hướng dẫn với câu tự luận.');
    return { q, ans, rubric: scaledRubric(q, ans.max) };
  }

  private applyRubric(at: Attempt, questionId: string, rubric: { points: number }[], scores: number[], by: 'hoc-sinh' | 'giao-vien', feedback?: string) {
    if (scores.length !== rubric.length) throw new ApiError('Cần chấm đủ từng ý trong hướng dẫn chấm.');
    scores.forEach((x, i) => {
      if (!(x >= 0) || x > rubric[i].points + 1e-9 || Math.round(x * 4) !== x * 4) throw new ApiError(`Ý ${i + 1}: điểm từ 0 đến ${String(rubric[i].points).replace('.', ',')}, bước 0,25.`);
    });
    const earned = Math.round(scores.reduce((s, x) => s + x, 0) * 100) / 100;
    at.answers = at.answers.map((a) => (a.questionId === questionId
      ? { ...a, rubricScores: [...scores], earned, correct: earned >= a.max, gradedBy: by, gradedAt: now(), ...(feedback !== undefined ? { feedback: feedback.trim().slice(0, 1000) } : {}) }
      : a));
    Object.assign(at, summarize(at.answers));
  }

  /** Học sinh tự chấm theo hướng dẫn chấm sau khi nộp (tham khảo; không ghi đè điểm giáo viên đã chấm). */
  async selfGradeRubric(attemptId: string, questionId: string, scores: number[]) {
    const at = this.ownAttempt(attemptId);
    if (at.status !== 'submitted') throw new ApiError('Chỉ tự chấm sau khi đã nộp bài.');
    const { ans, rubric } = await this.rubricFor(at, questionId);
    if (ans.gradedBy === 'giao-vien') throw new ApiError('Giáo viên đã chấm câu này.', 'conflict');
    this.applyRubric(at, questionId, rubric, scores, 'hoc-sinh');
    this.persist();
    return { ...at };
  }

  /** Giáo viên chấm/duyệt câu tự luận (chỉ học sinh lớp mình phụ trách). */
  async gradeEssay(attemptId: string, questionId: string, input: { scores: number[]; feedback: string }) {
    const actor = this.requireRole('teacher', 'admin');
    const at = this.db.attempts.find((x) => x.id === attemptId);
    if (!at) throw new ApiError('Không tìm thấy lượt làm bài.', 'not_found');
    this.assertCanView(actor, at.userId);
    if (at.status !== 'submitted') throw new ApiError('Bài chưa nộp.');
    const { rubric } = await this.rubricFor(at, questionId);
    this.applyRubric(at, questionId, rubric, input.scores, 'giao-vien', input.feedback);
    this.audit(actor.id, 'cham-tu-luan', `${at.id}/${questionId}`);
    this.persist();
    return { ...at };
  }

  /** Kết quả Kiểm tra nhanh theo học sinh / bài / lớp (giáo viên: chỉ lớp mình; quản trị: tất cả). */
  async listQuickQuizResults(filter: { classId?: string; lessonId?: string } = {}) {
    const actor = this.requireRole('teacher', 'admin');
    if (filter.classId) this.assertOwnsClass(actor, filter.classId);
    const myClasses = new Set(this.db.classes.filter((c) => actor.role === 'admin' || c.teacherId === actor.id).map((c) => c.id));
    const students = this.db.users.filter((x) => x.role === 'student' && (filter.classId ? x.classId === filter.classId : actor.role === 'admin' || (x.classId && myClasses.has(x.classId))));
    const sIds = new Set(students.map((x) => x.id));
    const quickIds = new Set(this.mergedQuickQuizzes().map((qz) => quickAssessmentId(qz.lessonId)));
    const types = Object.fromEntries(this.allQuestions().map((q) => [q.id, q.type])) as Record<string, Question['type']>;
    const rows = this.db.attempts
      .filter((a) => sIds.has(a.userId) && a.status === 'submitted' && quickIds.has(a.activityId) && (!filter.lessonId || a.lessonId === filter.lessonId))
      .sort((a, b) => (a.submittedAt ?? '').localeCompare(b.submittedAt ?? ''));
    const count = new Map<string, number>();
    return rows.map((a) => {
      const st = students.find((x) => x.id === a.userId)!;
      const key = a.userId + a.activityId;
      count.set(key, (count.get(key) ?? 0) + 1);
      const sum = quickSummary(a, types);
      return {
        attemptId: a.id, lessonId: a.lessonId ?? null, title: a.title, submittedAt: a.submittedAt!, seconds: sum.seconds, attemptNo: count.get(key)!,
        student: { id: st.id, displayName: st.displayName, studentCode: st.studentCode, classId: st.classId, isDemo: st.isDemo },
        mcScore: sum.mcScore, mcMax: sum.mcMax, essayStates: sum.states, pending: sum.states.filter((x) => x === 'cho-cham' || x === 'hoc-sinh').length,
        total: sum.total, official: sum.official,
      };
    }).reverse();
  }

  async getAttemptReview(attemptId: string) {
    const actor = this.requireUser();
    const at = this.db.attempts.find((x) => x.id === attemptId);
    if (!at) throw new ApiError('Không tìm thấy lượt làm bài.', 'not_found');
    this.assertCanView(actor, at.userId);
    if (at.status !== 'submitted') throw new ApiError('Bài chưa nộp nên chưa xem được đáp án.', 'forbidden');
    const questions = (await Promise.all(at.questionIds.map((id) => this.getQuestionVersion(id, at.questionVersions[id])))).filter((q): q is Question => !!q);
    const owner = this.db.users.find((u) => u.id === at.userId)!;
    return { attempt: { ...at }, questions, owner: { id: owner.id, displayName: owner.displayName } };
  }

  async listMyAttempts() {
    const u = this.requireUser();
    return this.db.attempts.filter((a) => a.userId === u.id).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  }

  /* ---------------- hồ sơ ---------------- */

  async listMyGoals() {
    const u = this.requireUser();
    return this.db.goals.filter((g) => g.userId === u.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async saveGoal(goal: Partial<Goal> & { text: string; dueDate: string }) {
    const u = this.requireUser();
    if (!goal.text.trim()) throw new ApiError('Em hãy viết mục tiêu cụ thể.');
    if (goal.text.length > 300) throw new ApiError('Mục tiêu nên ngắn gọn (tối đa 300 kí tự).');
    if (goal.id) {
      const g = this.db.goals.find((x) => x.id === goal.id);
      if (!g || g.userId !== u.id) throw new ApiError('Không tìm thấy mục tiêu.', 'not_found');
      Object.assign(g, { text: goal.text.trim(), dueDate: goal.dueDate, lessonIds: goal.lessonIds ?? g.lessonIds, status: goal.status ?? g.status, reflection: goal.reflection ?? g.reflection, updatedAt: now() });
      this.persist();
      return { ...g };
    }
    const g: Goal = {
      id: newId('g-'), userId: u.id, weekStart: goal.weekStart ?? weekStart(), text: goal.text.trim(), lessonIds: goal.lessonIds ?? [], dueDate: goal.dueDate,
      status: 'dang-thuc-hien', reflection: '', createdAt: now(), updatedAt: now(),
    };
    this.db.goals.push(g);
    this.persist();
    return { ...g };
  }

  async deleteGoal(id: string) {
    const u = this.requireUser();
    this.db.goals = this.db.goals.filter((g) => !(g.id === id && g.userId === u.id));
    this.persist();
  }

  async listMyJournals() {
    const u = this.requireUser();
    return this.db.journals.filter((j) => j.userId === u.id).sort((a, b) => (b.date + b.createdAt).localeCompare(a.date + a.createdAt));
  }

  async saveJournal(entry: Partial<Journal> & { learned: string; confidence: Journal['confidence'] }) {
    const u = this.requireUser();
    if (!entry.learned.trim()) throw new ApiError('Em hãy ghi điều em đã học được.');
    const fields = {
      date: entry.date ?? localDate(), lessonId: entry.lessonId ?? null, learned: entry.learned.trim().slice(0, 1000),
      difficulty: (entry.difficulty ?? '').trim().slice(0, 1000), confidence: entry.confidence, nextAction: (entry.nextAction ?? '').trim().slice(0, 500),
    };
    if (entry.id) {
      const j = this.db.journals.find((x) => x.id === entry.id);
      if (!j || j.userId !== u.id) throw new ApiError('Không tìm thấy nhật ký.', 'not_found');
      Object.assign(j, fields, { updatedAt: now() });
      this.persist();
      return { ...j };
    }
    const j: Journal = { id: newId('j-'), userId: u.id, ...fields, createdAt: now(), updatedAt: now() };
    this.db.journals.push(j);
    this.persist();
    return { ...j };
  }

  async deleteJournal(id: string) {
    const u = this.requireUser();
    this.db.journals = this.db.journals.filter((j) => !(j.id === id && j.userId === u.id));
    this.persist();
  }

  async saveGameSession(input: Omit<GameSession, 'id' | 'userId'> & { guess?: string }) {
    const u = this.requireUser();
    const { guess, ...s } = input;
    const qs = this.allQuestions();
    // Máy chủ chỉ ghi nhận câu đúng khi chính máy chủ đã chấm đúng câu đó cho học sinh này (trong lượt chơi này).
    const since = new Date(new Date(s.startedAt).getTime() - 60_000).toISOString();
    const pool = this.db.gameChecks.filter((c) => c.userId === u.id && c.at >= since && c.correct);
    const answers = s.answers.slice(0, 60).filter((a) => qs.some((q) => q.id === a.questionId && q.gameEligible)).map((a) => {
      if (!a.correct) return a;
      const i = pool.findIndex((c) => c.questionId === a.questionId);
      if (i < 0) return { ...a, correct: false };
      pool.splice(i, 1);
      return a;
    });
    const score = answers.filter((a) => a.correct).length;
    let details = s.details;
    if (s.gameId === 'ruong-bi-mat' && details) {
      const k = this.allKeywords().find((x) => x.id === details!.keywordId && !x.deleted);
      if (!k) throw new ApiError('Từ khóa không còn trong ngân hàng.', 'invalid');
      const solved = details.solved && !!guess && isGuessCorrect(k, guess);
      const hidden = Math.max(0, Math.min(details.hiddenWhenSolved, [...k.keyword].length));
      details = {
        ...details, keyword: k.keyword, category: k.category, solved, mathCorrect: score, mathWrong: answers.length - score,
        hiddenWhenSolved: solved ? hidden : 0, hintsUsed: Math.max(0, Math.min(3, details.hintsUsed)),
        points: computePoints({ mathCorrect: score, hintsUsed: Math.max(0, Math.min(3, details.hintsUsed)), solved, hiddenWhenSolved: solved ? hidden : 0 }),
        quizCorrect: null, remembered: false,
      };
    }
    const g: GameSession = { ...s, answers, score, maxScore: answers.length, details, id: newId('gs-'), userId: u.id };
    this.db.games.push(g);
    this.persist();
    return g;
  }

  async checkGameAnswer(questionId: string, response: AttemptAnswer['response']) {
    const q = this.allQuestions().find((x) => x.id === questionId && x.status === 'published' && x.gameEligible);
    if (!q) throw new ApiError('Không tìm thấy câu hỏi.', 'not_found');
    const correct = gradeAnswer(q, response).correct === true;
    const u = this.currentUserSync();
    if (u) {
      this.db.gameChecks.push({ userId: u.id, questionId, correct, at: now() });
      const mine = this.db.gameChecks.filter((c) => c.userId === u.id);
      if (mine.length > 300) { const drop = new Set(mine.slice(0, mine.length - 300)); this.db.gameChecks = this.db.gameChecks.filter((c) => !drop.has(c)); }
      this.persist();
    }
    return { correct };
  }

  async updateMyGameSession(id: string, patch: Partial<SecretChestDetails>) {
    const u = this.requireUser();
    const g = this.db.games.find((x) => x.id === id);
    if (!g || g.userId !== u.id) throw new ApiError('Không tìm thấy lượt chơi.', 'not_found');
    if (!g.details) throw new ApiError('Lượt chơi này không có chi tiết để cập nhật.');
    // Chỉ cho cập nhật phần sau khi kết thúc lượt (câu củng cố, ghi nhớ); kết quả đoán không sửa được.
    if (patch.quizCorrect !== undefined && g.details.quizCorrect === null) g.details.quizCorrect = patch.quizCorrect;
    if (patch.remembered) g.details.remembered = true;
    this.persist();
    return { ...g };
  }

  async getGameDraft<T = unknown>(gameId: string): Promise<T | null> {
    const u = this.currentUserSync();
    if (!u) return null;
    return (this.db.gameDrafts.find((d) => d.userId === u.id && d.gameId === gameId)?.state as T) ?? null;
  }

  async saveGameDraft(gameId: string, state: unknown) {
    const u = this.currentUserSync();
    if (!u) return;
    this.db.gameDrafts = this.db.gameDrafts.filter((d) => !(d.userId === u.id && d.gameId === gameId));
    this.db.gameDrafts.push({ userId: u.id, gameId, state, updatedAt: now() });
    this.persist();
  }

  async clearGameDraft(gameId: string) {
    const u = this.currentUserSync();
    if (!u) return;
    this.db.gameDrafts = this.db.gameDrafts.filter((d) => !(d.userId === u.id && d.gameId === gameId));
    this.persist();
  }

  async logTutorEvent(e: Omit<TutorEvent, 'id' | 'userId' | 'at'>) {
    const u = this.currentUserSync();
    if (!u) return; // khách: không lưu
    this.db.tutor.push({ ...e, id: newId('t-'), userId: u.id, at: now() });
    this.persist();
  }

  async sendTeacherMessage(m: Pick<TeacherMessage, 'kind' | 'text' | 'lessonId' | 'questionId'>) {
    const u = this.requireUser();
    if (!m.text.trim()) throw new ApiError('Em hãy viết nội dung cần hỏi.');
    if (u.role === 'student' && !u.classId) throw new ApiError('Em chưa tham gia lớp nào nên chưa gửi được cho giáo viên. Vào Hồ sơ → “Tham gia lớp học” để nhập mã lớp.', 'invalid');
    const msg: TeacherMessage = { ...m, text: m.text.trim().slice(0, 1000), id: newId('m-'), userId: u.id, classId: u.classId, status: 'moi', createdAt: now() };
    this.db.messages.push(msg);
    this.persist();
    return msg;
  }

  async listMyNotices() {
    const u = this.currentUserSync();
    if (!u) return [];
    return this.db.notices
      .filter((n) => u.role === 'admin' || (this.isStaff(u) ? n.authorId === u.id || this.db.classes.some(c => c.id === n.classId && c.teacherId === u.id) : (n.classId === null || n.classId === u.classId) && !n.assignment?.archivedAt))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async getStudentData(userId?: string) {
    const actor = this.requireUser();
    const id = userId ?? actor.id;
    this.assertCanView(actor, id);
    const user = this.db.users.find((u) => u.id === id);
    if (!user) throw new ApiError('Không tìm thấy học sinh.', 'not_found');
    const mine = <T extends { userId: string }>(arr: T[]) => arr.filter((x) => x.userId === id);
    return {
      user: publicUser(user),
      progress: mine(this.db.progress), attempts: mine(this.db.attempts), goals: mine(this.db.goals), journals: mine(this.db.journals),
      games: mine(this.db.games), tutor: mine(this.db.tutor),
      gameRuns: this.db.gameRuns.filter((r) => r.userId === id && r.outcome !== 'dang-choi').map((r) => ({ ...finishedRun(r), items: [] })),
    };
  }

  /* ---------------- giáo viên ---------------- */

  async listClasses() {
    const u = this.requireRole('teacher', 'admin');
    return this.db.classes.filter((c) => u.role === 'admin' || c.teacherId === u.id);
  }

  async createClass(input: { name: string; schoolYear: string; validDays: number }) {
    const u = this.requireRole('teacher', 'admin');
    if (!input.name.trim()) throw new ApiError('Thầy/cô hãy nhập tên lớp.');
    const cls: ClassRoom = {
      id: newId('c-'), name: input.name.trim(), schoolYear: input.schoolYear.trim(), teacherId: u.id, joinCode: makeJoinCode(),
      joinCodeExpiresAt: new Date(Date.now() + Math.max(1, input.validDays) * 86_400_000).toISOString(), createdAt: now(), isDemo: false,
    };
    this.db.classes.push(cls);
    this.audit(u.id, 'tao-lop', cls.name);
    this.persist();
    return cls;
  }

  async regenerateJoinCode(classId: string, validDays: number) {
    const u = this.requireRole('teacher', 'admin');
    const cls = this.assertOwnsClass(u, classId);
    cls.joinCode = makeJoinCode();
    cls.joinCodePermanent = false;
    cls.joinCodeExpiresAt = new Date(Date.now() + Math.max(1, validDays) * 86_400_000).toISOString();
    this.audit(u.id, 'cap-ma-lop', cls.name);
    this.persist();
    return { ...cls };
  }

  async listStudents(classId: string) {
    const u = this.requireRole('teacher', 'admin');
    this.assertOwnsClass(u, classId);
    return this.db.users.filter((x) => x.classId === classId && x.role === 'student').map(publicUser);
  }

  async resetStudentPassword(userId: string, newPassword: string) {
    const actor = this.requireRole('teacher', 'admin');
    const st = this.db.users.find((x) => x.id === userId);
    if (!st) throw new ApiError('Không tìm thấy tài khoản.', 'not_found');
    if (st.role !== 'student' && actor.role !== 'admin') throw new ApiError('Chỉ quản trị viên được đặt lại mật khẩu giáo viên.', 'forbidden');
    if (st.role === 'student') this.assertCanView(actor, userId);
    if (newPassword.length < 6) throw new ApiError('Mật khẩu mới cần ít nhất 6 kí tự.');
    st.salt = newId();
    st.passwordHash = await this.derivePassword(newPassword, st.salt);
    st.mustChangePassword = true;
    this.db.sessions = this.db.sessions.filter((s) => s.userId !== userId);
    this.audit(actor.id, 'dat-lai-mat-khau', st.username);
    this.persist();
  }

  async setUserStatus(userId: string, status: User['status']) {
    const actor = this.requireRole('teacher', 'admin');
    if (!['active', 'locked'].includes(status)) throw new ApiError('Trạng thái không hợp lệ.');
    const st = this.db.users.find((x) => x.id === userId);
    if (!st) throw new ApiError('Không tìm thấy tài khoản.', 'not_found');
    if (st.id === actor.id) throw new ApiError('Không thể tự khóa tài khoản của mình.');
    if (st.role !== 'student' && actor.role !== 'admin') throw new ApiError('Không có quyền.', 'forbidden');
    if (st.role === 'student') this.assertCanView(actor, userId);
    st.status = status;
    if (status === 'locked') this.db.sessions = this.db.sessions.filter((s) => s.userId !== userId);
    this.audit(actor.id, status === 'locked' ? 'khoa-tai-khoan' : 'mo-khoa-tai-khoan', st.username);
    this.persist();
  }

  async saveLessonOverride(o: Omit<LessonOverride, 'updatedAt' | 'updatedBy'>) {
    const u = this.requireRole('teacher', 'admin');
    if (!this.mergedLessons().some((l) => l.id === o.lessonId)) throw new ApiError('Không tìm thấy bài học.', 'not_found');
    for (const e of o.expansion ?? []) if (!e.title.trim() || !e.body.trim()) throw new ApiError('Mỗi mục mở rộng cần có tiêu đề và nội dung.');
    this.db.lessonOverrides[o.lessonId] = { ...this.db.lessonOverrides[o.lessonId], ...o, updatedAt: now(), updatedBy: u.id };
    this.audit(u.id, 'sua-bai-hoc', o.lessonId);
    this.persist();
    return (await this.getLesson(o.lessonId))!;
  }

  async createLesson(input: { chapterId: string; title: string; number: number | null; core: string; examples: string; summary: string }) {
    const u = this.requireRole('teacher', 'admin');
    if (!baseCurriculum.chapters.some((c) => c.id === input.chapterId)) throw new ApiError('Chương không hợp lệ.');
    if (!input.title.trim()) throw new ApiError('Bài học cần có tên.');
    if (!input.core.trim()) throw new ApiError('Bài học cần có Kiến thức trọng tâm.');
    const ch = baseCurriculum.chapters.find((c) => c.id === input.chapterId)!;
    const lesson: Lesson = {
      id: newId('bai-'), kind: 'lesson', chapterId: input.chapterId, number: input.number, title: input.title.trim(),
      kicker: `${ch.short} · ${ch.title}${input.number ? ' · Bài ' + input.number : ''}`, chips: [],
      parts: [...richPart('Kiến thức trọng tâm', 'core', input.core), ...richPart('Ví dụ minh họa', 'example', input.examples), ...richPart('Tổng kết', 'summary', input.summary)],
      objectives: '', expansion: [], expansionEnabled: true, status: 'draft', custom: true, updatedAt: now(),
    };
    this.db.customLessons.push(lesson);
    this.audit(u.id, 'tao-bai-hoc', lesson.title);
    this.persist();
    return lesson;
  }

  async saveQuestion(q: Omit<Question, 'version'> & { version?: number }) {
    const u = this.requireRole('teacher', 'admin');
    if (!q.stem.length) throw new ApiError('Câu hỏi cần có đề bài.');
    if (q.type === 'single') {
      if (!q.options || q.options.length < 2 || q.options.some((o) => !o.trim())) throw new ApiError('Câu trắc nghiệm cần ít nhất 2 phương án, không để trống.');
      if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) throw new ApiError('Hãy chọn đáp án đúng.');
    }
    if (q.type === 'true-false' && (!q.options || !Array.isArray(q.answer) || q.answer.length !== q.options.length)) throw new ApiError('Mỗi phát biểu đúng/sai cần được đánh dấu.');
    if (q.type === 'short' && !String(q.answer ?? '').trim()) throw new ApiError('Câu trả lời ngắn cần có đáp án.');
    const existing = this.allQuestions().find((x) => x.id === q.id);
    let saved: Question;
    if (existing) {
      // Lưu phiên bản cũ để kết quả các lượt làm trước không bị thay đổi.
      this.db.questionHistory.push(existing);
      saved = { ...q, version: existing.version + 1, updatedAt: now() } as Question;
    } else {
      saved = { ...q, id: q.id || newId('cau-'), version: 1, updatedAt: now() } as Question;
    }
    this.db.questionEdits[saved.id] = saved;
    this.audit(u.id, existing ? 'sua-cau-hoi' : 'tao-cau-hoi', saved.id);
    this.persist();
    return saved;
  }

  async saveAssessment(a: Assessment) {
    const u = this.requireRole('teacher', 'admin');
    if (!a.title.trim()) throw new ApiError('Đề cần có tên.');
    if (!a.questionIds.length) throw new ApiError('Đề cần ít nhất 1 câu hỏi.');
    if (a.durationMinutes !== null && (a.durationMinutes < 1 || a.durationMinutes > 180)) throw new ApiError('Thời gian làm bài từ 1 đến 180 phút.');
    const id = a.id || newId('de-');
    const saved = { ...a, id, custom: a.custom ?? !baseAssessments.some((b) => b.id === id) };
    this.db.assessmentEdits[id] = saved;
    this.audit(u.id, 'luu-de', saved.title);
    this.persist();
    return saved;
  }

  async createNotice(n: Pick<Notice, 'classId' | 'title' | 'body' | 'assignment'>) {
    const u = this.requireRole('teacher', 'admin');
    if (n.classId) this.assertOwnsClass(u, n.classId);
    else if (u.role !== 'admin') throw new ApiError('Chỉ quản trị viên gửi thông báo toàn trường.', 'forbidden');
    if (!n.title.trim() || !n.body.trim()) throw new ApiError('Thông báo cần có tiêu đề và nội dung.');
    let assignment: Notice['assignment'];
    if (n.assignment) {
      if (!n.classId) throw new ApiError('Nhiệm vụ phải được giao cho một lớp cụ thể.');
      const lessonIds = [...new Set(n.assignment.lessonIds)], assessmentIds = [...new Set(n.assignment.assessmentIds)];
      if (lessonIds.length + assessmentIds.length === 0 || lessonIds.length + assessmentIds.length > 30) throw new ApiError('Chọn từ 1 đến 30 bài học hoặc đề kiểm tra.');
      const assessments = await this.listAssessments();
      if (lessonIds.some(id => !this.mergedLessons().some(l => l.id === id && l.status === 'published')) || assessmentIds.some(id => !assessments.some(a => a.id === id && a.status === 'published'))) throw new ApiError('Chỉ giao học liệu đã xuất bản.');
      const dueAt = n.assignment.dueAt;
      if (dueAt && (!Number.isFinite(Date.parse(dueAt)) || Date.parse(dueAt) <= Date.now())) throw new ApiError('Hạn hoàn thành phải là thời điểm trong tương lai.');
      assignment = { lessonIds, assessmentIds, dueAt: dueAt ? new Date(dueAt).toISOString() : null, archivedAt: null };
    }
    const notice: Notice = { classId: n.classId, title: n.title.trim().slice(0, 120), body: n.body.trim().slice(0, 2000), ...(assignment ? { assignment } : {}), id: newId('n-'), authorId: u.id, createdAt: now() };
    this.db.notices.push(notice);
    this.persist();
    return notice;
  }

  async archiveAssignment(id: string) {
    const u = this.requireRole('teacher', 'admin');
    const notice = this.db.notices.find(n => n.id === id && n.assignment);
    if (!notice?.classId) throw new ApiError('Không tìm thấy nhiệm vụ.', 'not_found');
    this.assertOwnsClass(u, notice.classId);
    notice.assignment!.archivedAt = now();
    this.persist();
  }

  async listTeacherMessages() {
    const u = this.requireRole('teacher', 'admin');
    const classIds = new Set(this.db.classes.filter((c) => u.role === 'admin' || c.teacherId === u.id).map((c) => c.id));
    return this.db.messages
      .filter((m) => m.classId && classIds.has(m.classId))
      .map((m) => ({ ...m, studentName: this.db.users.find((x) => x.id === m.userId)?.displayName ?? '?' }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async markMessageRead(id: string) {
    const u = this.requireRole('teacher', 'admin');
    const m = this.db.messages.find((x) => x.id === id);
    if (!m || !m.classId) throw new ApiError('Không tìm thấy tin nhắn.', 'not_found');
    this.assertOwnsClass(u, m.classId);
    m.status = 'da-xem';
    this.persist();
  }

  async classReport(classId: string): Promise<ClassReport> {
    const u = this.requireRole('teacher', 'admin');
    const cls = this.assertOwnsClass(u, classId);
    const students = this.db.users.filter((x) => x.classId === classId && x.role === 'student');
    const qs = this.allQuestions();
    const lessons = this.mergedLessons();
    const rows = students.map((st) => {
      const d: StudentData = {
        progress: this.db.progress.filter((p) => p.userId === st.id), attempts: this.db.attempts.filter((a) => a.userId === st.id && a.status === 'submitted'),
        goals: this.db.goals.filter((g) => g.userId === st.id), journals: this.db.journals.filter((j) => j.userId === st.id),
        games: this.db.games.filter((g) => g.userId === st.id), tutor: this.db.tutor.filter((t) => t.userId === st.id),
      };
      const graded = d.attempts.flatMap((a) => a.answers).filter((a) => a.correct !== null);
      const accuracy = graded.length ? graded.filter((a) => a.correct).length / graded.length : null;
      const times = [...d.progress.map((p) => p.lastOpenedAt), ...d.attempts.map((a) => a.submittedAt ?? ''), ...d.journals.map((j) => j.createdAt)].filter(Boolean).sort();
      const needsSupport: string[] = [];
      const helpLessons = d.progress.filter((p) => p.selfRating === 'can-ho-tro').map((p) => lessons.find((l) => l.id === p.lessonId)?.title ?? p.lessonId);
      if (helpLessons.length) needsSupport.push(`Tự đánh giá “Cần hỗ trợ”: ${helpLessons.join(', ')}`);
      if (graded.length >= 6 && accuracy !== null && accuracy < 0.5) needsSupport.push(`Tỉ lệ đúng ${Math.round(accuracy * 100)}% trên ${graded.length} câu`);
      const last = times.length ? times[times.length - 1] : null;
      if (last && Date.now() - new Date(last).getTime() > 7 * 86_400_000) needsSupport.push('Chưa hoạt động trong 7 ngày');
      const ratings = { 'da-hieu': 0, 'can-luyen': 0, 'can-ho-tro': 0 };
      for (const p of d.progress) if (p.selfRating) ratings[p.selfRating]++;
      return {
        student: { id: st.id, displayName: st.displayName, username: st.username, isDemo: st.isDemo, studentCode: st.studentCode },
        lessonsCompleted: d.progress.filter((p) => p.status === 'completed' || p.status === 'needs_review').length,
        lessonsInProgress: d.progress.filter((p) => p.status === 'in_progress').length,
        attempts: d.attempts.length, accuracy, goals: d.goals.length, goalsDone: d.goals.filter((g) => g.status === 'hoan-thanh').length,
        journals: d.journals.length, selfRatings: ratings, fixedMistakes: fixedMistakes(d.attempts), tutorUses: d.tutor.length, lastActiveAt: last, needsSupport,
      };
    });
    const ids = new Set(students.map((s) => s.id));
    const lessonCompletion = lessons
      .filter((l) => l.status === 'published')
      .map((l) => ({
        lessonId: l.id, title: l.title,
        completed: this.db.progress.filter((p) => ids.has(p.userId) && p.lessonId === l.id && (p.status === 'completed' || p.status === 'needs_review')).length,
        inProgress: this.db.progress.filter((p) => ids.has(p.userId) && p.lessonId === l.id && p.status === 'in_progress').length,
      }));
    const qStats = new Map<string, { wrong: number; total: number }>();
    for (const a of this.db.attempts.filter((x) => ids.has(x.userId) && x.status === 'submitted'))
      for (const ans of a.answers) {
        if (ans.correct === null) continue;
        const s = qStats.get(ans.questionId) ?? { wrong: 0, total: 0 };
        s.total++;
        if (!ans.correct) s.wrong++;
        qStats.set(ans.questionId, s);
      }
    const hardestQuestions = [...qStats.entries()]
      .filter(([id, s]) => s.total >= 2 && qs.some((q) => q.id === id))
      .map(([questionId, s]) => ({ questionId, ...s }))
      .sort((a, b) => b.wrong / b.total - a.wrong / a.total || b.total - a.total)
      .slice(0, 8);
    return { classRoom: cls, rows, lessonCompletion, hardestQuestions };
  }

  /* ---------------- quản trị ---------------- */

  async listUsers() {
    this.requireRole('admin');
    return this.db.users.map(publicUser);
  }

  /** Browser registrations become students only; cloud accounts are never overwritten. */
  async importLegacyStudents(accounts: LegacyStudentAccount[]): Promise<LegacyStudentResult> {
    if (!Array.isArray(accounts) || accounts.length > 20) throw new ApiError('Mỗi lần chuyển tối đa 20 tài khoản.');
    const validHash = (v: unknown) => typeof v === 'string' && /^(?:js:)?[a-f0-9]{64}$/.test(v);
    for (const a of accounts) {
      if (!a || a.role !== 'student' || typeof a.id !== 'string' || a.id.length > 100 || typeof a.username !== 'string' || !USERNAME_RE.test(a.username) || typeof a.displayName !== 'string' || !a.displayName.trim() || a.displayName.length > 40 || typeof a.salt !== 'string' || a.salt.length < 8 || a.salt.length > 128 || !validHash(a.passwordHash) || typeof a.consentAt !== 'string' || !Number.isFinite(Date.parse(a.consentAt)) || a.grade != null && !(GRADES as readonly number[]).includes(a.grade)) throw new ApiError('Tài khoản học sinh cũ không hợp lệ.');
      if (a.recoveryHash != null && (!validHash(a.recoveryHash) || typeof a.recoverySalt !== 'string' || a.recoverySalt.length < 8 || a.recoverySalt.length > 128)) throw new ApiError('Mã khôi phục cũ không hợp lệ.');
    }
    return withWriteLock(this.store, async () => {
      this.reload();
      const result: LegacyStudentResult = { imported: 0, already: 0, conflicts: [] };
      for (const a of accounts) {
        const fingerprint = toHex(sha256(new TextEncoder().encode(JSON.stringify([a.username, a.salt, a.passwordHash]))));
        if (this.db.legacyStudentImports[fingerprint]) { result.already++; continue; }
        if (this.db.users.some(u => u.username === a.username)) { result.conflicts.push(a.username); continue; }
        let studentCode: string;
        do { studentCode = formatStudentCode(++this.db.counters.studentCode); } while (this.db.users.some(u => u.studentCode === studentCode));
        const user: StoredUser = {
          id: newId('u-'), username: a.username, displayName: a.displayName.trim(), role: 'student',
          status: a.status === 'locked' ? 'locked' : 'active', classId: null, classHistory: [], isDemo: false,
          studentCode, grade: a.grade ?? 6, avatar: null, consentAt: a.consentAt,
          createdAt: a.createdAt && Number.isFinite(Date.parse(a.createdAt)) ? a.createdAt : now(),
          salt: a.salt, passwordHash: a.passwordHash, recoverySalt: a.recoveryHash ? a.recoverySalt! : null, recoveryHash: a.recoveryHash ?? null,
        };
        this.db.users.push(user);
        this.db.legacyStudentImports[fingerprint] = user.id;
        this.audit(user.id, 'chuyen-tai-khoan-cu', studentCode);
        result.imported++;
      }
      this.persist();
      return result;
    });
  }

  async getSystemInfo(): Promise<SystemInfo> {
    this.requireRole('admin');
    const students = this.db.users.filter((u) => u.role === 'student');
    return {
      schema: this.db.schema,
      storage: 'local',
      students: students.filter((u) => !u.isDemo).length,
      demoStudents: students.filter((u) => u.isDemo).length,
      lastStudentCode: this.db.counters.studentCode ? formatStudentCode(this.db.counters.studentCode) : null,
      migrations: this.db.migrations.map((m) => ({ ...m })),
    };
  }

  /** Bản sao lưu toàn bộ dữ liệu (kể cả bản băm mật khẩu) – chỉ quản trị viên; cần cất giữ an toàn. */
  async exportBackup() {
    const u = this.requireRole('admin');
    this.audit(u.id, 'sao-luu', `${this.db.users.length} tài khoản`);
    this.persist();
    const { sessions: _s, ...rest } = this.db;
    return JSON.stringify({ app: 'tmath', exportedAt: now(), data: { ...rest, sessions: [] } });
  }

  /** Phục hồi từ bản sao lưu: lưu bản hiện tại trước, nâng cấp cấu trúc, giữ bộ đếm mã lớn nhất (không tái sử dụng mã). */
  async restoreBackup(json: string) {
    const u = this.requireRole('admin');
    let parsed: { app?: string; data?: Record<string, unknown> };
    try { parsed = JSON.parse(json); } catch { throw new ApiError('Tệp sao lưu không đọc được.'); }
    if (parsed.app !== 'tmath' || !parsed.data || !Array.isArray(parsed.data.users)) throw new ApiError('Đây không phải tệp sao lưu TMath.');
    const { db } = migrateDb(parsed.data);
    if (!db.users.some((x) => x.id === u.id && x.role === 'admin' && x.status === 'active')) throw new ApiError('Bản sao lưu không có tài khoản quản trị đang dùng và đang hoạt động – dừng để tránh mất quyền truy cập.', 'conflict');
    const currentKey = DB_KEY + '.backup-truoc-phuc-hoi-' + Date.now();
    this.store.set(currentKey, JSON.stringify(this.db));
    db.counters.studentCode = Math.max(db.counters.studentCode, this.db.counters.studentCode);
    db.counters.demoCode = Math.max(db.counters.demoCode, this.db.counters.demoCode);
    db.sessions = this.db.sessions.filter((x) => x.userId === u.id);
    this.db = db;
    this.audit(u.id, 'phuc-hoi', `${db.users.length} tài khoản; bản trước khi phục hồi: ${currentKey}`);
    this.persist();
    return { users: db.users.length, savedCurrentAs: currentKey };
  }

  async createTeacher(input: { username: string; password: string; displayName: string }) {
    const u = this.requireRole('admin');
    const t = await this.createUser(input, 'teacher', null);
    this.audit(u.id, 'tao-giao-vien', t.username);
    this.persist();
    return publicUser(t);
  }

  async createManagedUser(input: ManagedUserInput) {
    this.requireRole('admin');
    if (!['student', 'teacher', 'admin'].includes(input.role)) throw new ApiError('Vai trò không hợp lệ.');
    if (input.role === 'student' && !input.guardianConsent) throw new ApiError('Cần xác nhận đã có sự đồng ý của phụ huynh hoặc người giám hộ.');
    if (input.grade != null && !(GRADES as readonly number[]).includes(input.grade)) throw new ApiError('Khối lớp chỉ từ 6 đến 9.');
    const classId = input.role === 'student' ? input.classId || null : null;
    if (classId && !this.db.classes.some(c => c.id === classId)) throw new ApiError('Không tìm thấy lớp.', 'not_found');
    return withWriteLock(this.store, async () => {
      this.reload();
      const actor = this.requireRole('admin');
      const created = await this.createUser(input, input.role, classId, false, { fresh: true, grade: input.role === 'student' ? input.grade ?? null : null, consentAt: input.role === 'student' ? now() : null });
      created.mustChangePassword = true;
      this.audit(actor.id, 'tao-tai-khoan', `${created.username} (${created.role})`);
      this.persist();
      return publicUser(created);
    });
  }

  private legacyExisting(user: StoredUser) {
    const fingerprint = toHex(sha256(new TextEncoder().encode(JSON.stringify([user.username, user.salt, user.passwordHash]))));
    return this.db.users.find(u => u.role === 'student' && user.role === 'student' && u.username === user.username && ((u.salt === user.salt && u.passwordHash === user.passwordHash) || this.db.legacyStudentImports[fingerprint] === u.id));
  }

  private legacyImport(json: string) {
    this.requireRole('admin');
    let raw: { app?: string; data?: Record<string, unknown> };
    try { raw = JSON.parse(json); } catch { throw new ApiError('Tệp dữ liệu không đọc được.'); }
    if (raw.app !== 'tmath' || !raw.data || !Array.isArray(raw.data.users) || raw.data.users.length > 5000) throw new ApiError('Chọn bản sao lưu TMath hợp lệ (tối đa 5000 tài khoản).');
    const { db: incoming } = migrateDb(raw.data);
    const conflicts: string[] = [], usernames = new Set<string>(), ids = new Set<string>(), codes = new Set(this.db.users.map(u => u.studentCode).filter(Boolean));
    let recoded = 0;
    for (const user of incoming.users) {
      if (typeof user.id !== 'string' || !USERNAME_RE.test(user.username) || !user.displayName?.trim() || !['student', 'teacher', 'admin'].includes(user.role) || typeof user.salt !== 'string' || user.salt.length < 8 || !/^(?:js:)?[a-f0-9]{64}$/.test(user.passwordHash)) throw new ApiError('Bản sao lưu có tài khoản không hợp lệ.');
      const existing = this.legacyExisting(user);
      if (usernames.has(user.username) || ids.has(user.id) || !existing && this.db.users.some(u => u.id === user.id || u.username === user.username)) conflicts.push(`Tài khoản trùng: ${user.username}`);
      if (existing?.classId && user.classId && existing.classId !== user.classId) conflicts.push(`Học sinh đã được phân lớp khác: ${user.username}`);
      usernames.add(user.username); ids.add(user.id);
      if (!existing && user.studentCode && codes.has(user.studentCode)) recoded++; else if (user.studentCode) codes.add(user.studentCode);
    }
    for (const cls of incoming.classes) {
      if (this.db.classes.some(c => c.id === cls.id)) conflicts.push(`Mã lớp trùng: ${cls.name}`);
      if (!incoming.users.some(u => u.id === cls.teacherId && u.role !== 'student') && !this.db.users.some(u => u.id === cls.teacherId && u.role !== 'student')) conflicts.push(`Lớp thiếu giáo viên: ${cls.name}`);
    }
    return { incoming, preview: { users: incoming.users.length, students: incoming.users.filter(u => u.role === 'student').length, teachers: incoming.users.filter(u => u.role !== 'student').length, classes: incoming.classes.length, recoded, conflicts } };
  }

  async previewLegacyImport(json: string) { return this.legacyImport(json).preview; }

  async importLegacyData(json: string) {
    const actor = this.requireRole('admin'), { incoming, preview } = this.legacyImport(json);
    if (preview.conflicts.length) throw new ApiError('Dữ liệu bị trùng. Không nhập để tránh ghi đè tài khoản hiện có.', 'conflict');
    const next = JSON.parse(JSON.stringify(this.db)) as DB;
    const idMap = new Map<string, string>();
    next.counters.studentCode = Math.max(next.counters.studentCode, incoming.counters.studentCode);
    next.counters.demoCode = Math.max(next.counters.demoCode, incoming.counters.demoCode);
    const codes = new Set(next.users.map(u => u.studentCode).filter(Boolean));
    for (const user of incoming.users) {
      const existing = this.legacyExisting(user);
      if (existing) {
        idMap.set(user.id, existing.id);
        const target = next.users.find(u => u.id === existing.id)!;
        if (!target.classId && user.classId) { target.classId = user.classId; target.classHistory = user.classHistory; }
        continue;
      }
      if (user.role === 'admin') user.role = 'teacher';
      if (user.studentCode && codes.has(user.studentCode)) {
        do { user.studentCode = user.isDemo ? formatStudentCode(++next.counters.demoCode, DEMO_CODE_PREFIX) : formatStudentCode(++next.counters.studentCode); } while (codes.has(user.studentCode));
      }
      if (user.studentCode) codes.add(user.studentCode);
      next.users.push(user);
    }
    next.classes.push(...incoming.classes);
    for (const question of [...incoming.questionHistory, ...Object.values(incoming.questionEdits)]) if (!next.questionHistory.some(q => q.id === question.id && q.version === question.version)) next.questionHistory.push(question);
    const userIds = new Set(incoming.users.map(u => u.id));
    const fields = ['progress', 'attempts', 'goals', 'journals', 'games', 'tutor', 'messages', 'gameDrafts', 'gameRuns'] as const;
    for (const field of fields) {
      const target = next[field] as { userId: string | null; id?: string }[];
      const added = incoming[field] as { userId: string | null; id?: string }[];
      for (const item of added) if (item.userId && userIds.has(item.userId)) {
        item.userId = idMap.get(item.userId) ?? item.userId;
        if (field === 'progress') {
          const p = item as LessonProgress;
          const current = next.progress.find(row => row.userId === p.userId && row.lessonId === p.lessonId);
          if (current) { const dates = [...new Set([...(current.studyDates ?? []), ...(p.studyDates ?? [])])]; if (p.updatedAt > current.updatedAt) Object.assign(current, p); current.studyDates = dates; continue; }
        }
        if (item.id && target.some(existing => existing.id === item.id)) throw new ApiError('Có bản ghi học tập trùng. Chưa nhập dữ liệu.', 'conflict');
        target.push(item);
      }
    }
    for (const notice of incoming.notices) if (userIds.has(notice.authorId) && !next.notices.some(n => n.id === notice.id)) next.notices.push(notice);
    for (const lesson of incoming.customLessons) if (!next.customLessons.some(l => l.id === lesson.id) && !baseCurriculum.lessons.some(l => l.id === lesson.id)) next.customLessons.push(lesson);
    for (const [id, question] of Object.entries(incoming.questionEdits)) if (!next.questionEdits[id]) next.questionEdits[id] = question;
    for (const [id, override] of Object.entries(incoming.lessonOverrides)) if (!next.lessonOverrides[id]) next.lessonOverrides[id] = override;
    for (const [id, assessment] of Object.entries(incoming.assessmentEdits)) if (!next.assessmentEdits[id]) next.assessmentEdits[id] = assessment;
    this.db = next;
    this.audit(actor.id, 'nhap-du-lieu-cu', `${preview.users} tài khoản, ${preview.classes} lớp; quản trị cũ được chuyển thành giáo viên`);
    this.persist();
    return preview;
  }

  async updateManagedUser(id: string, patch: ManagedUserPatch) {
    const actor = this.requireRole('admin');
    const target = this.db.users.find(u => u.id === id);
    if (!target) throw new ApiError('Không tìm thấy tài khoản.', 'not_found');
    if (!['student', 'teacher', 'admin'].includes(patch.role)) throw new ApiError('Vai trò không hợp lệ.');
    if (!patch.displayName.trim() || patch.displayName.trim().length > 40) throw new ApiError('Tên hiển thị cần từ 1 đến 40 kí tự.');
    if (patch.grade != null && !(GRADES as readonly number[]).includes(patch.grade)) throw new ApiError('Khối lớp chỉ từ 6 đến 9.');
    if (id === actor.id && patch.role !== 'admin') throw new ApiError('Không thể tự hạ quyền quản trị.');
    if (target.role !== 'student' && patch.role === 'student') throw new ApiError('Không chuyển tài khoản quản trị/giáo viên thành học sinh. Hãy tạo tài khoản học sinh riêng.');
    const classId = patch.role === 'student' ? patch.classId || null : null;
    const cls = classId ? this.db.classes.find(c => c.id === classId) : null;
    if (classId && !cls) throw new ApiError('Không tìm thấy lớp.', 'not_found');
    const changedAccess = target.role !== patch.role || target.classId !== classId;
    if (target.classId !== classId) {
      for (const entry of target.classHistory) if (!entry.leftAt) entry.leftAt = now();
      if (cls) target.classHistory.push({ classId: cls.id, className: cls.name, joinedAt: now(), leftAt: null });
    }
    target.displayName = patch.displayName.trim();
    target.role = patch.role;
    target.grade = patch.role === 'student' ? patch.grade : null;
    target.classId = classId;
    if (changedAccess) this.db.sessions = this.db.sessions.filter(s => s.userId !== id);
    this.audit(actor.id, 'cap-nhat-tai-khoan', `${target.username} (${target.role}${cls ? ', ' + cls.name : ''})`);
    this.persist();
    return publicUser(target);
  }

  async updateClass(id: string, patch: { name: string; schoolYear: string; teacherId: string }) {
    const actor = this.requireRole('teacher', 'admin');
    const cls = this.assertOwnsClass(actor, id);
    if (actor.role !== 'admin' && patch.teacherId !== actor.id) throw new ApiError('Chỉ quản trị viên được bàn giao lớp.', 'forbidden');
    const teacher = this.db.users.find(u => u.id === patch.teacherId && (u.role === 'teacher' || u.role === 'admin') && u.status === 'active');
    if (!teacher) throw new ApiError('Chọn một giáo viên hoặc quản trị viên đang hoạt động.');
    if (!patch.name.trim() || patch.name.trim().length > 40 || !patch.schoolYear.trim() || patch.schoolYear.trim().length > 20) throw new ApiError('Tên lớp hoặc năm học không hợp lệ.');
    Object.assign(cls, { name: patch.name.trim(), schoolYear: patch.schoolYear.trim(), teacherId: teacher.id });
    this.audit(actor.id, 'cap-nhat-lop', `${cls.name} → ${teacher.username}`);
    this.persist();
    return { ...cls };
  }

  async createDemoData() {
    const u = this.requireRole('teacher', 'admin');
    if (this.db.classes.some((c) => c.isDemo && c.teacherId === u.id)) throw new ApiError('Thầy/cô đã có lớp minh họa. Hãy xóa dữ liệu minh họa trước khi tạo lại.', 'conflict');
    const cls: ClassRoom = {
      id: newId('c-'), name: '6A (Dữ liệu minh họa)', schoolYear: '2026–2027', teacherId: u.id, joinCode: makeJoinCode(),
      joinCodeExpiresAt: new Date(Date.now() + 30 * 86_400_000).toISOString(), createdAt: now(), isDemo: true,
    };
    this.db.classes.push(cls);
    const students: { username: string; password: string }[] = [];
    for (let i = 1; i <= 3; i++) {
      const username = `minhhoa.${cls.joinCode.toLowerCase()}.${i}`;
      const password = 'minhhoa' + i + i + i;
      await this.createUser({ username, password, displayName: `Học sinh minh họa ${i}` }, 'student', cls.id, true);
      students.push({ username, password });
    }
    this.audit(u.id, 'tao-du-lieu-minh-hoa', cls.name);
    this.persist();
    return { classRoom: cls, students };
  }

  async clearDemoData() {
    const u = this.requireRole('teacher', 'admin');
    const demoUsers = new Set(this.db.users.filter((x) => x.isDemo && x.classId && this.db.classes.some((c) => c.id === x.classId && (u.role === 'admin' || c.teacherId === u.id))).map((x) => x.id));
    const keep = <T extends { userId: string }>(arr: T[]) => arr.filter((x) => !demoUsers.has(x.userId));
    this.db.users = this.db.users.filter((x) => !demoUsers.has(x.id));
    this.db.sessions = keep(this.db.sessions);
    this.db.progress = keep(this.db.progress);
    this.db.attempts = keep(this.db.attempts);
    this.db.goals = keep(this.db.goals);
    this.db.journals = keep(this.db.journals);
    this.db.games = keep(this.db.games);
    this.db.gameDrafts = keep(this.db.gameDrafts);
    this.db.gameRuns = this.db.gameRuns.filter((r) => !r.userId || !demoUsers.has(r.userId));
    this.db.gameChecks = keep(this.db.gameChecks);
    this.db.tutor = keep(this.db.tutor);
    this.db.messages = keep(this.db.messages);
    const removed = new Set(this.db.classes.filter((c) => c.isDemo && (u.role === 'admin' || c.teacherId === u.id)).map((c) => c.id));
    this.db.classes = this.db.classes.filter((c) => !removed.has(c.id));
    const at = now();
    for (const st of this.db.users) {
      if (st.classId && removed.has(st.classId)) {
        st.classId = null; // tài khoản thật lỡ vào lớp minh họa: giữ tài khoản, chỉ rời lớp
        st.classHistory = st.classHistory.map((m) => (m.leftAt ? m : { ...m, leftAt: at }));
      }
    }
    this.audit(u.id, 'xoa-du-lieu-minh-hoa', `${demoUsers.size} tài khoản`);
    this.persist();
    return demoUsers.size;
  }

  /* ---------------- Học thử ---------------- */

  /** Đề kiểm tra thử: các câu khách quan trong phần bài tập ôn tập Chương II (nội dung công khai, không phải đề của lớp). */
  private trialQuizQuestions(): Question[] {
    const set = basePracticeSets.find((s) => s.id === 'luyen-chuong-2');
    return this.allQuestions()
      .filter((q) => set?.questionIds.includes(q.id) && q.status === 'published' && q.type !== 'essay')
      .slice(0, 6);
  }

  async getTrialQuiz() {
    return this.trialQuizQuestions().map(toPublicQuestion);
  }

  async gradeTrialQuiz(responses: Record<string, AttemptAnswer['response']>) {
    const questions = this.trialQuizQuestions();
    const answers = questions.map((q) => ({ questionId: q.id, version: q.version, response: responses[q.id] ?? null, usedHints: 0, ...gradeAnswer(q, responses[q.id] ?? null, 1) }));
    const { score, maxScore } = summarize(answers);
    return { questions, answers, score, maxScore };
  }

  async importTrial(data: TrialData) {
    const u = this.requireRole('student');
    const has = this.db.progress.some((p) => p.userId === u.id) || this.db.attempts.some((a) => a.userId === u.id) || this.db.games.some((g) => g.userId === u.id);
    if (has) throw new ApiError('Tài khoản đã có dữ liệu học tập nên không ghép kết quả học thử, để tránh làm thay đổi dữ liệu cũ.', 'conflict');
    if (data?.v !== 1) throw new ApiError('Dữ liệu học thử không hợp lệ.');
    let lessons = 0, attempts = 0, games = 0;
    const lessonIds = new Set(this.mergedLessons().filter((l) => l.status === 'published').map((l) => l.id));
    const sections = ['muc-tieu', 'trong-tam', 'vi-du', 'mo-rong', 'tong-ket', 'tu-danh-gia'];
    if (data.lesson && lessonIds.has(data.lesson.lessonId)) {
      const viewed = (data.lesson.viewed ?? []).filter((x) => sections.includes(x));
      const rating = ['da-hieu', 'can-luyen', 'can-ho-tro'].includes(data.lesson.selfRating ?? '') ? data.lesson.selfRating : null;
      await this.saveMyProgress(data.lesson.lessonId, { viewedSections: viewed as LessonProgress['viewedSections'], lastSection: 'tu-danh-gia', ...(rating ? { selfRating: rating } : {}) });
      lessons = 1;
    }
    const qs = this.allQuestions();
    for (const a of (data.attempts ?? []).slice(0, 20)) {
      const valid = a.answers.filter((x) => qs.some((q) => q.id === x.questionId && q.status === 'published'));
      if (!valid.length) continue;
      // Chấm lại tại "máy chủ" – không tin kết quả do thiết bị lưu.
      await this.savePracticeAttempt({ activityId: String(a.activityId).slice(0, 60), title: `${String(a.title).slice(0, 80)} (học thử)`, lessonId: a.lessonId, chapterId: a.chapterId, questionIds: valid.map((x) => x.questionId), answers: valid.map((x) => ({ ...x, version: 1, correct: null, earned: 0, max: 1 })), startedAt: a.startedAt });
      attempts++;
    }
    for (const g of (data.games ?? []).slice(0, 20)) {
      const d = g.details;
      if (!d || !this.allKeywords().some((k) => k.id === d.keywordId)) continue;
      this.db.games.push({ id: newId('gs-'), userId: u.id, gameId: 'ruong-bi-mat', scopeLabel: `${String(g.scopeLabel).slice(0, 100)} (học thử)`, lessonId: null, chapterId: g.chapterId, score: d.mathCorrect, maxScore: g.answers.length, answers: g.answers.slice(0, 50), startedAt: g.startedAt, finishedAt: g.finishedAt, details: { ...d, remembered: !!d.remembered } });
      games++;
    }
    this.audit(u.id, 'ghep-ket-qua-hoc-thu', `${lessons} bài, ${attempts} lượt làm, ${games} lượt chơi`);
    this.persist();
    return { lessons, attempts, games };
  }

  /* ---------------- Cái rương bí mật ---------------- */

  private allKeywords(): (HistoryKeyword & { deleted?: boolean })[] {
    const base = baseKeywords.map((k) => this.db.keywordEdits[k.id] ?? k);
    const custom = Object.values(this.db.keywordEdits).filter((k) => !baseKeywords.some((b) => b.id === k.id));
    return [...base, ...custom].filter((k) => !k.deleted);
  }

  async listKeywords(opts: { includeHidden?: boolean } = {}) {
    const staff = this.isStaff(this.currentUserSync());
    return this.allKeywords().filter((k) => (staff && opts.includeHidden) || k.status === 'published');
  }

  async saveKeyword(k: HistoryKeyword) {
    const u = this.requireRole('teacher', 'admin');
    if (!k.keyword.trim()) throw new ApiError('Từ khóa không được để trống.');
    if (k.keyword.trim().length > 40) throw new ApiError('Từ khóa tối đa 40 kí tự để vừa ô chữ.');
    if (!k.hint1.trim() || !k.hint2.trim()) throw new ApiError('Cần đủ Gợi ý 1 (mô tả) và Gợi ý 2 (dấu mốc).');
    if (!k.explanation.trim()) throw new ApiError('Cần phần giải thích ý nghĩa lịch sử.');
    if (k.quiz.options.length < 2 || k.quiz.options.some((o) => !o.trim()) || k.quiz.answer < 0 || k.quiz.answer >= k.quiz.options.length)
      throw new ApiError('Câu hỏi củng cố cần ít nhất 2 phương án và 1 đáp án đúng.');
    if (k.image?.url && !/^(https:\/\/|data:image\/(png|jpe?g|webp|gif);base64,)/.test(k.image.url)) throw new ApiError('Ảnh phải là đường dẫn https:// hoặc tệp ảnh tải lên.');
    if (k.image?.url.startsWith('data:') && k.image.url.length > 600_000) throw new ApiError('Ảnh quá lớn. Hãy chọn ảnh nhỏ hơn.');
    const id = k.id || newId('tk-');
    const saved: HistoryKeyword = { ...k, id, keyword: k.keyword.trim(), keyFacts: k.keyFacts.map((f) => f.trim()).filter(Boolean), custom: k.custom ?? !baseKeywords.some((b) => b.id === id), updatedAt: now() };
    this.db.keywordEdits[id] = saved;
    this.audit(u.id, 'luu-tu-khoa', saved.keyword);
    this.persist();
    return saved;
  }

  async deleteKeyword(id: string) {
    const u = this.requireRole('teacher', 'admin');
    const k = this.allKeywords().find((x) => x.id === id);
    if (!k) throw new ApiError('Không tìm thấy từ khóa.', 'not_found');
    this.db.keywordEdits[id] = { ...k, deleted: true };
    this.db.gameSets = this.db.gameSets.map((s) => ({ ...s, keywordIds: s.keywordIds.filter((x) => x !== id) }));
    this.audit(u.id, 'xoa-tu-khoa', k.keyword);
    this.persist();
  }

  async listGameSets() {
    const u = this.currentUserSync();
    if (!u) return [];
    if (u.role === 'student') return this.db.gameSets.filter((s) => s.status === 'published' && (s.classId === null || s.classId === u.classId));
    return this.db.gameSets.filter((s) => u.role === 'admin' || s.createdBy === u.id);
  }

  async saveGameSet(input: Omit<GameSet, 'createdBy' | 'createdAt'>) {
    const u = this.requireRole('teacher', 'admin');
    if (!input.title.trim()) throw new ApiError('Bộ chơi cần có tên.');
    if (!input.keywordIds.length) throw new ApiError('Chọn ít nhất 1 từ khóa.');
    if (input.classId) this.assertOwnsClass(u, input.classId);
    const existing = this.db.gameSets.find((s) => s.id === input.id);
    if (existing && u.role !== 'admin' && existing.createdBy !== u.id) throw new ApiError('Không có quyền sửa bộ chơi này.', 'forbidden');
    const saved: GameSet = { ...input, id: input.id || newId('bo-'), createdBy: existing?.createdBy ?? u.id, createdAt: existing?.createdAt ?? now() };
    this.db.gameSets = this.db.gameSets.filter((s) => s.id !== saved.id).concat(saved);
    this.audit(u.id, 'luu-bo-tro-choi', saved.title);
    this.persist();
    return saved;
  }

  async deleteGameSet(id: string) {
    const u = this.requireRole('teacher', 'admin');
    const s = this.db.gameSets.find((x) => x.id === id);
    if (!s) return;
    if (u.role !== 'admin' && s.createdBy !== u.id) throw new ApiError('Không có quyền xóa bộ chơi này.', 'forbidden');
    this.db.gameSets = this.db.gameSets.filter((x) => x.id !== id);
    this.persist();
  }

  async gameReport(classId: string): Promise<GameReportRow[]> {
    const u = this.requireRole('teacher', 'admin');
    this.assertOwnsClass(u, classId);
    return this.db.users
      .filter((x) => x.classId === classId && x.role === 'student')
      .map((st) => {
        const gs = this.db.games.filter((g) => g.userId === st.id && g.details);
        const d = gs.map((g) => g.details!);
        const sum = (f: (x: SecretChestDetails) => number) => d.reduce((a, x) => a + f(x), 0);
        return {
          student: { id: st.id, displayName: st.displayName, isDemo: st.isDemo },
          plays: gs.length, solved: d.filter((x) => x.solved).length, keywords: [...new Set(d.map((x) => x.keyword))],
          mathCorrect: sum((x) => x.mathCorrect), mathWrong: sum((x) => x.mathWrong), hintsUsed: sum((x) => x.hintsUsed),
          guesses: sum((x) => x.guesses), points: sum((x) => x.points),
          lastPlayedAt: gs.map((g) => g.finishedAt).sort().pop() ?? null,
        };
      });
  }

  /* ================= TMath Game World ================= */

  /** Lượt chơi của khách (chưa đăng nhập): chỉ giữ trong bộ nhớ, không lưu vào hồ sơ. */
  private guestRuns = new Map<string, GameRun>();

  private mergedPairs(): (GamePair & { deleted?: boolean })[] {
    const base = DEFAULT_PAIRS.map((p) => this.db.pairEdits[p.id] ?? p);
    const custom = Object.values(this.db.pairEdits).filter((p) => !DEFAULT_PAIRS.some((b) => b.id === p.id));
    return [...base, ...custom];
  }

  private mergedWords(): (CipherWord & { deleted?: boolean })[] {
    const base = DEFAULT_WORDS.map((w) => this.db.wordEdits[w.id] ?? w);
    const custom = Object.values(this.db.wordEdits).filter((w) => !DEFAULT_WORDS.some((b) => b.id === w.id));
    return [...base, ...custom];
  }

  async getGameSettings(): Promise<GameSettings> {
    const lessons = this.mergedLessons().filter((l) => l.kind === 'lesson');
    const lessonGames: Record<string, GameId[]> = {};
    for (const l of lessons) lessonGames[l.id] = this.db.lessonGames[l.id] ?? (baseGameWorld.lessonGames[l.id] as GameId[] | undefined) ?? defaultLessonGames(l.id);
    return { lessonGames, disabledGenerators: [...this.db.disabledGenerators] };
  }

  private findRun(runId: string): GameRun {
    const u = this.currentUserSync();
    const run = this.db.gameRuns.find((r) => r.id === runId) ?? this.guestRuns.get(runId);
    if (!run) throw new ApiError('Không tìm thấy lượt chơi.', 'not_found');
    if (run.userId === null ? !!u : run.userId !== u?.id) throw new ApiError('Lượt chơi này không phải của em.', 'forbidden');
    return run;
  }

  private persistRun(run: GameRun) {
    if (run.userId) this.persist();
  }

  /** Kết thúc lượt: tính kết quả, điểm, lỗi sai, huy hiệu ở máy chủ. */
  private closeRun(run: GameRun, outcome?: GameRun['outcome']) {
    const ev = evaluate(run.rules, run.items, run.answers, run.guesses);
    run.outcome = outcome ?? (ev.outcome === 'dang-choi' ? 'chua-hoan-thanh' : ev.outcome);
    run.finishedAt = now();
    run.durationSec = Math.max(0, Math.round((new Date(run.finishedAt).getTime() - new Date(run.startedAt).getTime()) / 1000));
    run.correct = run.answers.filter((a) => a.correct).length;
    run.wrong = ev.wrong;
    run.slotsDone = ev.slotsDone;
    run.points = computeRunPoints({ ...ev, outcome: run.outcome }, run.scope.level);
    run.mistakes = mistakesOf(run.items, run.answers);
    // Bỏ câu dự phòng chưa dùng để bản ghi gọn (vẫn giữ mọi câu đã trả lời).
    const answered = new Set(run.answers.map((a) => a.itemId));
    const answeredSlots = new Set(run.answers.map((a) => a.slot));
    run.items = run.items.filter((it) => answered.has(it.id) || (!answeredSlots.has(it.slot) && run.items.find((o) => o.slot === it.slot) === it));
    if (run.userId) {
      const history = this.db.gameRuns.filter((r) => r.userId === run.userId && r.id !== run.id && r.outcome !== 'dang-choi').sort((a, b) => a.startedAt.localeCompare(b.startedAt));
      run.badges = awardBadges(run, history);
    }
  }

  private checkDeadline(run: GameRun) {
    if (run.outcome === 'dang-choi' && run.deadlineAt && Date.now() > new Date(run.deadlineAt).getTime() + 10_000) {
      this.closeRun(run, 'het-gio');
      this.persistRun(run);
    }
  }

  async startGameRun(input: StartGameInput): Promise<PublicGameRun> {
    const u = this.currentUserSync();
    if (!GAMES.some((g) => g.id === input.gameId) || input.gameId === ('ruong-bi-mat' as string)) throw new ApiError('Trò chơi không hợp lệ.');
    let { lessonIds, level } = input;
    let questionIds: string[] = [];
    let useGenerators = true;
    let deadlineAt: string | null = null;
    let missionId: string | null = null;
    if (input.missionId) {
      const ms = this.db.gameMissions.find((x) => x.id === input.missionId);
      if (!ms || ms.status !== 'published' || ms.gameId !== input.gameId) throw new ApiError('Nhiệm vụ không còn mở.', 'not_found');
      if (!u) throw new ApiError('Em cần đăng nhập để làm nhiệm vụ thầy cô giao.', 'unauthenticated');
      if (u.role === 'student' && ms.classId && ms.classId !== u.classId) throw new ApiError('Nhiệm vụ này dành cho lớp khác.', 'forbidden');
      // Nhiệm vụ: phạm vi, mức độ, bộ câu hỏi, thời gian do giáo viên đặt – học sinh không đổi được.
      lessonIds = ms.lessonIds; level = ms.level; questionIds = ms.questionIds; useGenerators = ms.useGenerators;
      deadlineAt = ms.timeLimitMin ? new Date(Date.now() + ms.timeLimitMin * 60_000).toISOString() : null;
      missionId = ms.id;
    }
    const cur = baseCurriculum;
    if (input.grade !== cur.grade) throw new ApiError(`TMath chưa có học liệu Toán lớp ${input.grade}. Khi giáo viên nhập bài học lớp ${input.grade}, trò chơi sẽ tự dùng câu hỏi của lớp đó.`, 'invalid');
    const staff = this.isStaff(u);
    const lessons = this.mergedLessons().filter((l) => (staff || l.status === 'published') && l.kind === 'lesson');
    lessonIds = [...new Set(lessonIds)].filter((id) => lessons.some((l) => l.id === id));
    if (!lessonIds.length) throw new ApiError('Em hãy chọn ít nhất một bài học.');
    if (!['co-ban', 'van-dung', 'thu-thach'].includes(level)) throw new ApiError('Mức độ không hợp lệ.');
    // Lượt đang dở của cùng trò chơi được kết thúc (lưu là "dừng giữa chừng"), không bị xóa.
    if (u) for (const r of this.db.gameRuns.filter((x) => x.userId === u.id && x.gameId === input.gameId && x.outcome === 'dang-choi')) this.closeRun(r);
    const bank = this.allQuestions().filter((q) => gameBankFilter(q, lessonIds) && (!questionIds.length || questionIds.includes(q.id)));
    const seed = newId('seed-');
    let composed;
    try {
      composed = composeRun({
        gameId: input.gameId, level, lessonIds, seed, bank,
        generators: generatorsFor(lessonIds, [...baseGameWorld.disabledGenerators, ...this.db.disabledGenerators]),
        pairs: this.mergedPairs().filter((p) => !p.deleted && p.status === 'published' && lessonIds.includes(p.lessonId)),
        words: this.mergedWords().filter((w) => !w.deleted && w.status === 'published' && lessonIds.includes(w.lessonId)),
        useGenerators,
      });
    } catch (e) {
      if (e instanceof ComposeError) throw new ApiError(e.message, 'invalid');
      throw e;
    }
    const titles = lessonIds.map((id) => lessons.find((l) => l.id === id)!).map((l) => (l.number ? `Bài ${l.number}` : l.title));
    const run: GameRun = {
      id: newId('gr-'), userId: u?.id ?? null, gameId: input.gameId,
      scope: { grade: input.grade, semesterId: input.semesterId ?? null, chapterId: input.chapterId ?? null, lessonIds, level, label: `${titles.length > 3 ? `${titles.length} bài` : titles.join(', ')} · ${GAME_LEVEL_LABELS[level]}` },
      missionId, seed, rules: composed.rules, items: composed.items, board: composed.board, answers: [],
      ...(composed.secret ? { secret: composed.secret, guesses: [] } : {}),
      startedAt: now(), finishedAt: null, deadlineAt, outcome: 'dang-choi', points: 0, correct: 0, wrong: 0, slotsDone: 0, durationSec: null, mistakes: [], badges: [],
    };
    if (u) { this.db.gameRuns.push(run); this.persist(); }
    else { this.guestRuns.set(run.id, run); }
    return publicRun(run);
  }

  async getActiveGameRun(gameId: EngineGameId) {
    const u = this.currentUserSync();
    if (!u) return null;
    const run = [...this.db.gameRuns].reverse().find((r) => r.userId === u.id && r.gameId === gameId && r.outcome === 'dang-choi');
    if (!run) return null;
    this.checkDeadline(run);
    return run.outcome === 'dang-choi' ? publicRun(run) : null;
  }

  async answerGameItem(runId: string, itemId: string, response: GameResponse): Promise<AnswerFeedback> {
    const run = this.findRun(runId);
    this.checkDeadline(run);
    if (run.outcome === 'het-gio') throw new ApiError('Đã hết thời gian của nhiệm vụ. Kết quả đến lúc hết giờ đã được lưu.', 'conflict');
    if (run.outcome !== 'dang-choi') throw new ApiError('Lượt chơi đã kết thúc.', 'conflict');
    const it = run.items.find((x) => x.id === itemId);
    if (!it) throw new ApiError('Câu hỏi không thuộc lượt chơi này.', 'invalid');
    const ev = evaluate(run.rules, run.items, run.answers, run.guesses);
    const slotLog = run.answers.filter((a) => a.slot === it.slot);
    const strict = ['du-hanh-vu-tru', 'thap-thu-thach', 'duong-dua', 'me-cung', 'kien-truc-su'].includes(run.gameId);
    if (strict && it.slot !== ev.current) throw new ApiError('Hãy trả lời câu hiện tại trước.', 'invalid');
    if (run.gameId === 'ghep-doi') {
      const curItem = run.items.find((x) => x.slot === ev.current);
      if (curItem && curItem.meta?.round !== it.meta?.round) throw new ApiError('Hãy ghép xong vòng hiện tại trước.', 'invalid');
    }
    if (run.rules.retry === 'none' && slotLog.length) throw new ApiError('Câu này đã được trả lời.', 'conflict');
    if (slotLog.some((a) => a.correct)) throw new ApiError('Câu này đã hoàn thành.', 'conflict');
    if (run.rules.retry === 'spare') {
      const answeredIds = new Set(slotLog.map((a) => a.itemId));
      const next = run.items.filter((x) => x.slot === it.slot && !answeredIds.has(x.id))[0];
      if (!next || next.id !== it.id) throw new ApiError('Câu hỏi này không còn dùng được.', 'conflict');
    }
    // Chấm
    let correct = false;
    let hint = it.hint ?? null;
    if (it.kind === 'choice') {
      const i = typeof response === 'number' ? response : Number(response);
      if (!Number.isInteger(i) || i < 0 || i >= (it.choices?.length ?? 0)) throw new ApiError('Em chưa chọn đáp án.', 'invalid');
      if (run.rules.retry === 'same' && slotLog.some((a) => a.response === i)) throw new ApiError('Em đã thử phương án này rồi.', 'conflict');
      correct = i === it.answer;
    } else if (it.kind === 'number' || it.kind === 'text') {
      const text = String(response ?? '').slice(0, 60);
      if (!text.trim()) throw new ApiError('Em chưa nhập câu trả lời.', 'invalid');
      correct = it.kind === 'number' ? isShortAnswerCorrect(String(it.answer), text) : [String(it.answer), ...(it.accept ?? [])].some((a) => a.trim().toLowerCase() === text.trim().toLowerCase());
    } else if (it.kind === 'cells') {
      if (!Array.isArray(response) || response.length > 48) throw new ApiError('Hình ghép không hợp lệ.', 'invalid');
      const cells = response.map(Number).filter((c) => Number.isInteger(c));
      correct = checkCells(it.cells!, cells).ok;
      if (!correct) hint = cellsHint(it.cells!, measureCells(it.cells!.cols, it.cells!.rows, cells));
    }
    run.answers.push({
      itemId: it.id, slot: it.slot, response: Array.isArray(response) ? response.slice(0, 48) : typeof response === 'string' ? response.slice(0, 60) : response, correct, at: now(),
      // Thám tử mật mã: chữ cái chỉ được ghi (và gửi cho em) khi trả lời đúng.
      ...(correct && it.reveal ? { reveal: it.reveal } : {}),
    });
    const after = evaluate(run.rules, run.items, run.answers, run.guesses);
    if (after.outcome !== 'dang-choi') this.closeRun(run, after.outcome);
    this.persistRun(run);
    const closedItem = correct || run.rules.retry !== 'same' || run.outcome !== 'dang-choi';
    const full = run.items.find((x) => x.id === it.id) ?? it;
    // Thám tử mật mã: trả lời sai thì mất manh mối – không cho biết đáp án/lời giải trong lúc chơi (xem lại sau khi kết thúc).
    const hide = !!run.rules.finalWord && !correct;
    return {
      correct,
      explanation: closedItem && !hide ? full.explanation : null,
      solution: closedItem && !hide ? full.solution ?? null : null,
      hint: correct || hide ? null : hint,
      correctAnswer: !correct && closedItem && !hide ? answerText(full) : null,
      reveal: correct ? full.reveal ?? null : null,
      run: viewRun(run),
    };
  }

  /** Thám tử mật mã: bỏ qua câu hỏi – mất chữ cái của câu đó (không mở lại được), không mất tim, không lộ đáp án. */
  async skipGameItem(runId: string, itemId: string): Promise<AnswerFeedback> {
    const run = this.findRun(runId);
    this.checkDeadline(run);
    if (run.outcome !== 'dang-choi') throw new ApiError('Lượt chơi đã kết thúc.', 'conflict');
    if (!run.rules.finalWord) throw new ApiError('Trò chơi này không có chức năng bỏ qua câu hỏi.', 'invalid');
    const it = run.items.find((x) => x.id === itemId);
    if (!it) throw new ApiError('Câu hỏi không thuộc lượt chơi này.', 'invalid');
    if (run.answers.some((a) => a.slot === it.slot)) throw new ApiError('Câu này đã kết thúc.', 'conflict');
    run.answers.push({ itemId: it.id, slot: it.slot, response: '', correct: false, skipped: true, at: now() });
    const after = evaluate(run.rules, run.items, run.answers, run.guesses);
    if (after.outcome !== 'dang-choi') this.closeRun(run, after.outcome);
    this.persistRun(run);
    return { correct: false, explanation: null, solution: null, hint: null, correctAnswer: null, reveal: null, run: viewRun(run) };
  }

  /** Thám tử mật mã: giải mật mã cuối cùng – chỉ khi mọi câu hỏi đã kết thúc. Đoán sai mất 1 tim, không lộ đáp án. */
  async guessGameWord(runId: string, guess: string): Promise<GuessFeedback> {
    const run = this.findRun(runId);
    this.checkDeadline(run);
    if (run.outcome !== 'dang-choi') throw new ApiError('Lượt chơi đã kết thúc.', 'conflict');
    if (!run.rules.finalWord || !run.secret) throw new ApiError('Trò chơi này không có mật mã.', 'invalid');
    const ev = evaluate(run.rules, run.items, run.answers, run.guesses);
    if (!canGuess(run.rules, ev.slotsDone, ev.outcome)) throw new ApiError('Hãy hoàn thành các câu hỏi để mở khóa phần giải mật mã.', 'conflict');
    const text = String(guess ?? '').normalize('NFC').trim().slice(0, 60);
    if (!text) throw new ApiError('Em chưa nhập mật mã.', 'invalid');
    const correct = checkGuess(run.secret.word, text);
    run.guesses = [...(run.guesses ?? []), { text, correct, at: now() }];
    if (correct) run.solved = { ...run.secret };
    const after = evaluate(run.rules, run.items, run.answers, run.guesses);
    if (after.outcome !== 'dang-choi') this.closeRun(run, after.outcome);
    this.persistRun(run);
    return { correct, word: correct ? run.secret.word : null, meaning: correct ? run.secret.meaning : null, run: viewRun(run) };
  }

  async finishGameRun(runId: string, opts: { abandon?: boolean } = {}) {
    const run = this.findRun(runId);
    this.checkDeadline(run);
    if (run.outcome === 'dang-choi') {
      if (!opts.abandon) throw new ApiError('Lượt chơi chưa kết thúc.', 'conflict');
      this.closeRun(run, 'chua-hoan-thanh');
      this.persistRun(run);
    }
    return finishedRun(run);
  }

  async getGameRun(runId: string) {
    const u = this.currentUserSync();
    const run = this.db.gameRuns.find((r) => r.id === runId) ?? this.guestRuns.get(runId);
    if (!run) throw new ApiError('Không tìm thấy lượt chơi.', 'not_found');
    if (run.userId) { if (!u) throw new ApiError('Em cần đăng nhập.', 'unauthenticated'); this.assertCanView(u as StoredUser, run.userId); }
    else if (u) throw new ApiError('Không tìm thấy lượt chơi.', 'not_found');
    this.checkDeadline(run);
    return viewRun(run);
  }

  async listMyGameRuns() {
    const u = this.requireUser();
    return this.db.gameRuns.filter((r) => r.userId === u.id && r.outcome !== 'dang-choi').map(finishedRun).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  }

  async listGameMissions() {
    const u = this.currentUserSync();
    if (!u) return [];
    if (u.role === 'student') return this.db.gameMissions.filter((m) => m.status === 'published' && (m.classId === null || m.classId === u.classId));
    return this.db.gameMissions.filter((m) => u.role === 'admin' || m.createdBy === u.id);
  }

  async saveGameMission(input: Omit<GameMission, 'createdBy' | 'createdAt'>) {
    const u = this.requireRole('teacher', 'admin');
    if (!input.title.trim()) throw new ApiError('Nhiệm vụ cần có tên.');
    if (!GAMES.some((g) => g.id === input.gameId) || input.gameId === ('ruong-bi-mat' as string)) throw new ApiError('Trò chơi không hợp lệ.');
    if (input.classId) this.assertOwnsClass(u, input.classId);
    const lessons = this.mergedLessons();
    const lessonIds = input.lessonIds.filter((id) => lessons.some((l) => l.id === id && l.kind === 'lesson'));
    if (!lessonIds.length) throw new ApiError('Hãy chọn ít nhất một bài học.');
    if (input.timeLimitMin !== null && (!Number.isInteger(input.timeLimitMin) || input.timeLimitMin < 1 || input.timeLimitMin > 120)) throw new ApiError('Thời gian từ 1 đến 120 phút (hoặc để trống: không giới hạn).');
    const qs = this.allQuestions();
    const questionIds = input.questionIds.filter((id) => qs.some((q) => q.id === id && gameBankFilter(q, lessonIds)));
    if (!input.useGenerators && !questionIds.length) throw new ApiError('Khi tắt câu sinh tự động, hãy chọn ít nhất một câu trong ngân hàng.');
    // Thử ghép màn chơi để bảo đảm nhiệm vụ chơi được.
    try {
      composeRun({ gameId: input.gameId, level: input.level, lessonIds, seed: 'kiem-tra', bank: qs.filter((q) => gameBankFilter(q, lessonIds) && (!questionIds.length || questionIds.includes(q.id))), generators: generatorsFor(lessonIds, [...baseGameWorld.disabledGenerators, ...this.db.disabledGenerators]), pairs: this.mergedPairs().filter((p) => !p.deleted && p.status === 'published' && lessonIds.includes(p.lessonId)), words: this.mergedWords().filter((w) => !w.deleted && w.status === 'published' && lessonIds.includes(w.lessonId)), useGenerators: input.useGenerators });
    } catch (e) {
      if (e instanceof ComposeError) throw new ApiError('Chưa tạo được màn chơi với lựa chọn này: ' + e.message, 'invalid');
      throw e;
    }
    const existing = this.db.gameMissions.find((m) => m.id === input.id);
    if (existing && u.role !== 'admin' && existing.createdBy !== u.id) throw new ApiError('Không có quyền sửa nhiệm vụ này.', 'forbidden');
    const saved: GameMission = { ...input, title: input.title.trim().slice(0, 120), note: input.note.trim().slice(0, 500), lessonIds, questionIds, id: input.id || newId('nv-'), createdBy: existing?.createdBy ?? u.id, createdAt: existing?.createdAt ?? now() };
    this.db.gameMissions = this.db.gameMissions.filter((m) => m.id !== saved.id).concat(saved);
    this.audit(u.id, existing ? 'sua-nhiem-vu-tro-choi' : 'tao-nhiem-vu-tro-choi', saved.title);
    this.persist();
    return saved;
  }

  async deleteGameMission(id: string) {
    const u = this.requireRole('teacher', 'admin');
    const m = this.db.gameMissions.find((x) => x.id === id);
    if (!m) return;
    if (u.role !== 'admin' && m.createdBy !== u.id) throw new ApiError('Không có quyền xóa nhiệm vụ này.', 'forbidden');
    // Kết quả học sinh đã làm vẫn giữ trong hồ sơ (chỉ xóa nhiệm vụ).
    this.db.gameMissions = this.db.gameMissions.filter((x) => x.id !== id);
    this.audit(u.id, 'xoa-nhiem-vu-tro-choi', m.title);
    this.persist();
  }

  async saveLessonGames(lessonId: string, gameIds: GameId[]) {
    const u = this.requireRole('teacher', 'admin');
    if (!this.mergedLessons().some((l) => l.id === lessonId)) throw new ApiError('Không tìm thấy bài học.', 'not_found');
    this.db.lessonGames[lessonId] = [...new Set(gameIds)].filter((g) => GAMES.some((x) => x.id === g));
    this.audit(u.id, 'chon-tro-choi-cho-bai', lessonId);
    this.persist();
  }

  async setGeneratorEnabled(generatorId: string, enabled: boolean) {
    const u = this.requireRole('teacher', 'admin');
    if (!GENERATORS.some((g) => g.id === generatorId)) throw new ApiError('Không tìm thấy mẫu câu hỏi.', 'not_found');
    this.db.disabledGenerators = enabled ? this.db.disabledGenerators.filter((x) => x !== generatorId) : [...new Set([...this.db.disabledGenerators, generatorId])];
    this.audit(u.id, enabled ? 'bat-mau-cau-hoi' : 'tat-mau-cau-hoi', generatorId);
    this.persist();
  }

  async listGamePairs(opts: { includeAll?: boolean } = {}) {
    const staff = this.isStaff(this.currentUserSync());
    return this.mergedPairs().filter((p) => !p.deleted && (p.status === 'published' || (staff && opts.includeAll))).map(({ deleted: _d, ...p }) => p);
  }

  async saveGamePair(p: GamePair) {
    const u = this.requireRole('teacher', 'admin');
    if (!p.left.trim() || !p.right.trim()) throw new ApiError('Cặp ghép cần có cả thẻ trái và thẻ phải.');
    if (!this.mergedLessons().some((l) => l.id === p.lessonId)) throw new ApiError('Hãy chọn bài học.');
    const saved: GamePair = { ...p, id: p.id || newId('cap-'), left: p.left.trim().slice(0, 200), right: p.right.trim().slice(0, 200), explanation: p.explanation.trim().slice(0, 500), origin: DEFAULT_PAIRS.some((d) => d.id === p.id) ? p.origin : 'giao-vien', updatedAt: now() };
    this.db.pairEdits[saved.id] = saved;
    this.audit(u.id, 'sua-cap-ghep-doi', `${saved.left} ↔ ${saved.right} (${saved.status})`);
    this.persist();
    return saved;
  }

  async deleteGamePair(id: string) {
    const u = this.requireRole('teacher', 'admin');
    const p = this.mergedPairs().find((x) => x.id === id);
    if (!p) return;
    this.db.pairEdits[id] = { ...p, deleted: true };
    this.audit(u.id, 'xoa-cap-ghep-doi', p.left);
    this.persist();
  }

  async listCipherWords(opts: { includeAll?: boolean } = {}) {
    const staff = this.isStaff(this.currentUserSync());
    return this.mergedWords().filter((w) => !w.deleted && (w.status === 'published' || (staff && opts.includeAll))).map(({ deleted: _d, ...w }) => w);
  }

  async saveCipherWord(w: CipherWord) {
    const u = this.requireRole('teacher', 'admin');
    const letters = [...w.word.normalize('NFC').toUpperCase()].filter((ch) => /\p{L}/u.test(ch));
    if (letters.length < 2 || letters.length > 12) throw new ApiError('Từ khóa gồm từ 2 đến 12 chữ cái (không tính dấu cách).');
    if ([...w.word].some((ch) => !/[\p{L} ]/u.test(ch))) throw new ApiError('Từ khóa chỉ gồm chữ cái và dấu cách.');
    if (!this.mergedLessons().some((l) => l.id === w.lessonId)) throw new ApiError('Hãy chọn bài học.');
    const saved: CipherWord = { ...w, id: w.id || newId('tk-'), word: w.word.trim().toUpperCase(), meaning: w.meaning.trim().slice(0, 300), origin: DEFAULT_WORDS.some((d) => d.id === w.id) ? w.origin : 'giao-vien', updatedAt: now() };
    this.db.wordEdits[saved.id] = saved;
    this.audit(u.id, 'sua-tu-khoa-mat-ma', saved.word);
    this.persist();
    return saved;
  }

  async deleteCipherWord(id: string) {
    const u = this.requireRole('teacher', 'admin');
    const w = this.mergedWords().find((x) => x.id === id);
    if (!w) return;
    this.db.wordEdits[id] = { ...w, deleted: true };
    this.audit(u.id, 'xoa-tu-khoa-mat-ma', w.word);
    this.persist();
  }

  async gameRunReport(filter: { classId: string; gameId?: EngineGameId | ''; missionId?: string | '' }): Promise<GameRunRow[]> {
    const u = this.requireRole('teacher', 'admin');
    this.assertOwnsClass(u, filter.classId);
    const students = this.db.users.filter((x) => x.classId === filter.classId && x.role === 'student');
    const rows: GameRunRow[] = [];
    for (const st of students) {
      for (const r of this.db.gameRuns.filter((x) => x.userId === st.id && x.outcome !== 'dang-choi')) {
        if (filter.gameId && r.gameId !== filter.gameId) continue;
        if (filter.missionId && r.missionId !== filter.missionId) continue;
        const mission = r.missionId ? this.db.gameMissions.find((m) => m.id === r.missionId) : null;
        rows.push({
          runId: r.id, student: { id: st.id, displayName: st.displayName, isDemo: st.isDemo, studentCode: st.studentCode }, gameId: r.gameId, scopeLabel: r.scope.label, level: r.scope.level,
          missionId: r.missionId, missionTitle: mission?.title ?? (r.missionId ? 'Nhiệm vụ đã xóa' : null), outcome: r.outcome, correct: r.correct, wrong: r.wrong, points: r.points, durationSec: r.durationSec,
          startedAt: r.startedAt, finishedAt: r.finishedAt, badges: r.badges.map((b) => b.title), skillsToReview: [...new Set(r.mistakes.map((x) => x.skill))],
        });
      }
    }
    return rows.sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  }

  async listAudit() {
    this.requireRole('admin');
    return this.db.audit.slice(0, 200);
  }
}
