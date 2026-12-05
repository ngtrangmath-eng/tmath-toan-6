// Hợp đồng dữ liệu của TMath. Giao diện chỉ gọi qua interface này,
// nhờ vậy có thể thay bộ lưu cục bộ (LocalApi) bằng máy chủ thật (Supabase) mà không sửa trang.
import type {
  Assessment, Attempt, AttemptAnswer, AuditLog, ClassRoom, Curriculum, GameSession, Goal, Journal, Lesson,
  LessonOverride, LessonProgress, Notice, PracticeSet, PublicQuestion, Question, QuickQuiz, TeacherMessage, TutorEvent, User,
} from '../domain/types';
import type { StudentData } from '../domain/insights';
import type { GameSet, HistoryKeyword, SecretChestDetails } from '../domain/keywords';
import type { TrialData } from '../lib/trial';
import type {
  AnswerFeedback, CipherWord, GuessFeedback, EngineGameId, GameId, GameLevel, GameMission, GamePair, GameResponse, GameRun, PublicGameRun,
} from '../games/engine/types';

export class ApiError extends Error {
  constructor(message: string, public code: 'unauthenticated' | 'forbidden' | 'not_found' | 'invalid' | 'conflict' | 'unavailable' = 'invalid') {
    super(message);
  }
}

export interface RegisterInput {
  username: string;
  password: string;
  displayName: string;
  /** Khối lớp 6–9 (tùy chọn). */
  grade?: number | null;
  /** Học sinh xác nhận bố mẹ/người giám hộ đã biết và đồng ý (bắt buộc). */
  guardianConsent: boolean;
  /** Mã lớp – TÙY CHỌN. Không có mã vẫn đăng ký và tự học được. */
  joinCode?: string;
  /** Ô bẫy chống đăng ký tự động – người thật để trống. */
  website?: string;
}

export interface ManagedUserInput {
  username: string;
  password: string;
  displayName: string;
  role: User['role'];
  classId?: string | null;
  grade?: number | null;
  guardianConsent?: boolean;
}
export interface ManagedUserPatch {
  displayName: string;
  role: User['role'];
  classId: string | null;
  grade: number | null;
}
export interface LegacyImportPreview { users: number; students: number; teachers: number; classes: number; recoded: number; conflicts: string[] }
export interface LegacyStudentAccount {
  id: string; username: string; displayName: string; role: 'student';
  salt: string; passwordHash: string; recoverySalt?: string | null; recoveryHash?: string | null;
  grade?: number | null; consentAt: string; createdAt?: string; status?: string;
}
export interface LegacyStudentResult { imported: number; already: number; conflicts: string[] }

export interface ClassPreview {
  name: string;
  schoolYear: string;
  teacherName: string;
  isCurrent: boolean;
  hasCurrentClass: boolean;
}

export interface SystemInfo {
  schema: number;
  storage: 'local' | 'remote';
  students: number;
  demoStudents: number;
  lastStudentCode: string | null;
  migrations: { from: number; to: number; at: string; backupKey: string | null; studentsCoded: number; demoCoded: number; note: string }[];
}

export interface QuickResultRow {
  attemptId: string;
  lessonId: string | null;
  title: string;
  submittedAt: string;
  seconds: number | null;
  attemptNo: number;
  student: Pick<User, 'id' | 'displayName' | 'studentCode' | 'classId' | 'isDemo'>;
  mcScore: number;
  mcMax: number;
  essayStates: ('cho-cham' | 'hoc-sinh' | 'giao-vien' | 'bo-trong')[];
  pending: number;
  total: number | null;
  official: boolean;
}

export interface QuestionFilter {
  lessonId?: string;
  chapter?: number;
  ids?: string[];
  includeUnpublished?: boolean;
}

export interface ClassReportRow {
  student: Pick<User, 'id' | 'displayName' | 'username' | 'isDemo' | 'studentCode'>;
  lessonsCompleted: number;
  lessonsInProgress: number;
  attempts: number;
  accuracy: number | null;
  goals: number;
  goalsDone: number;
  journals: number;
  selfRatings: { 'da-hieu': number; 'can-luyen': number; 'can-ho-tro': number };
  fixedMistakes: number;
  tutorUses: number;
  lastActiveAt: string | null;
  needsSupport: string[]; // lý do có thể giải thích
}

export interface ClassReport {
  classRoom: ClassRoom;
  rows: ClassReportRow[];
  lessonCompletion: { lessonId: string; title: string; completed: number; inProgress: number }[];
  hardestQuestions: { questionId: string; wrong: number; total: number }[];
}

export interface GameReportRow {
  student: Pick<User, 'id' | 'displayName' | 'isDemo'>;
  plays: number;
  solved: number;
  keywords: string[];
  mathCorrect: number;
  mathWrong: number;
  hintsUsed: number;
  guesses: number;
  points: number;
  lastPlayedAt: string | null;
}

/** Một dòng báo cáo lượt chơi (TMath Game World) cho giáo viên. */
export interface GameRunRow {
  runId: string;
  student: Pick<User, 'id' | 'displayName' | 'isDemo' | 'studentCode'>;
  gameId: EngineGameId;
  scopeLabel: string;
  level: GameLevel;
  missionId: string | null;
  missionTitle: string | null;
  outcome: GameRun['outcome'];
  correct: number;
  wrong: number;
  points: number;
  durationSec: number | null;
  startedAt: string;
  finishedAt: string | null;
  badges: string[];
  skillsToReview: string[];
}

export interface GameSettings {
  /** Trò chơi gợi ý cho từng bài (giáo viên chọn). */
  lessonGames: Record<string, GameId[]>;
  disabledGenerators: string[];
}

export interface StartGameInput {
  gameId: EngineGameId;
  grade: number;
  semesterId?: string | null;
  chapterId?: string | null;
  lessonIds: string[];
  level: GameLevel;
  missionId?: string | null;
}

export interface TMathApi {
  readonly mode: 'local' | 'remote';
  readonly storageAvailable: boolean;

  /* Tài khoản */
  getSession(): Promise<User | null>;
  needsSetup(): Promise<boolean>;
  setupFirstAdmin(input: { username: string; password: string; displayName: string }): Promise<User>;
  /** Học sinh tự đăng ký (không cần mã lớp). Trả về mã khôi phục – chỉ hiện một lần. */
  register(input: RegisterInput): Promise<{ user: User; recoveryCode: string }>;
  previewClass(joinCode: string): Promise<ClassPreview>;
  /** Tham gia/chuyển lớp: không tạo tài khoản hay mã học sinh mới. */
  joinClass(joinCode: string): Promise<User>;
  recoverAccount(input: { username: string; recoveryCode: string; newPassword: string }): Promise<{ recoveryCode: string }>;
  regenerateRecoveryCode(password: string): Promise<{ recoveryCode: string }>;
  hasRecoveryCode(): Promise<boolean>;
  login(username: string, password: string): Promise<User>;
  logout(): Promise<void>;
  changePassword(oldPassword: string, newPassword: string): Promise<void>;
  updateMyProfile(input: { displayName: string; grade?: number | null; avatar?: string | null }): Promise<User>;

  /* Học liệu */
  getCurriculum(): Promise<Curriculum>;
  getLesson(id: string): Promise<Lesson | null>;
  listQuestions(filter?: QuestionFilter): Promise<Question[]>;
  getQuestionVersion(id: string, version: number): Promise<Question | null>;
  listAssessments(): Promise<Assessment[]>;
  listPracticeSets(): Promise<PracticeSet[]>;

  /* Tự học */
  listMyProgress(): Promise<LessonProgress[]>;
  getMyProgress(lessonId: string): Promise<LessonProgress | null>;
  saveMyProgress(lessonId: string, patch: Partial<Omit<LessonProgress, 'userId' | 'lessonId'>>): Promise<LessonProgress>;

  /* Luyện tập và kiểm tra */
  savePracticeAttempt(input: { activityId: string; title: string; lessonId?: string | null; chapterId?: string | null; questionIds: string[]; answers: AttemptAnswer[]; startedAt: string }): Promise<Attempt>;
  startAssessment(assessmentId: string): Promise<{ attempt: Attempt; questions: PublicQuestion[] }>;
  saveAssessmentDraft(attemptId: string, responses: Record<string, AttemptAnswer['response']>): Promise<void>;
  submitAssessment(attemptId: string, responses: Record<string, AttemptAnswer['response']>): Promise<Attempt>;
  selfGrade(attemptId: string, questionId: string, grade: NonNullable<AttemptAnswer['selfGrade']>): Promise<Attempt>;
  /* Kiểm tra nhanh cuối bài (4 câu, tổng 10 điểm) */
  listQuickQuizzes(): Promise<QuickQuiz[]>;
  saveQuickQuiz(input: { lessonId: string; questionIds: string[]; points: number[]; status: QuickQuiz['status'] }): Promise<QuickQuiz>;
  selfGradeRubric(attemptId: string, questionId: string, scores: number[]): Promise<Attempt>;
  gradeEssay(attemptId: string, questionId: string, input: { scores: number[]; feedback: string }): Promise<Attempt>;
  listQuickQuizResults(filter?: { classId?: string; lessonId?: string }): Promise<QuickResultRow[]>;
  getAttemptReview(attemptId: string): Promise<{ attempt: Attempt; questions: Question[]; owner: Pick<User, 'id' | 'displayName'> }>;
  listMyAttempts(): Promise<Attempt[]>;

  /* Hồ sơ */
  listMyGoals(): Promise<Goal[]>;
  saveGoal(goal: Partial<Goal> & { text: string; dueDate: string }): Promise<Goal>;
  deleteGoal(id: string): Promise<void>;
  listMyJournals(): Promise<Journal[]>;
  saveJournal(entry: Partial<Journal> & { learned: string; confidence: Journal['confidence'] }): Promise<Journal>;
  deleteJournal(id: string): Promise<void>;
  /** `guess`: từ khóa học sinh đoán đúng (Cái rương bí mật) – máy chủ kiểm tra lại. */
  saveGameSession(s: Omit<GameSession, 'id' | 'userId'> & { guess?: string }): Promise<GameSession>;
  updateMyGameSession(id: string, patch: Partial<SecretChestDetails>): Promise<GameSession>;
  getGameDraft<T = unknown>(gameId: string): Promise<T | null>;
  saveGameDraft(gameId: string, state: unknown): Promise<void>;
  clearGameDraft(gameId: string): Promise<void>;
  logTutorEvent(e: Omit<TutorEvent, 'id' | 'userId' | 'at'>): Promise<void>;
  sendTeacherMessage(m: Pick<TeacherMessage, 'kind' | 'text' | 'lessonId' | 'questionId'>): Promise<TeacherMessage>;
  listMyNotices(): Promise<Notice[]>;
  getStudentData(userId?: string): Promise<StudentData & { user: User }>;

  /* Giáo viên */
  listClasses(): Promise<ClassRoom[]>;
  createClass(input: { name: string; schoolYear: string; validDays: number }): Promise<ClassRoom>;
  regenerateJoinCode(classId: string, validDays: number): Promise<ClassRoom>;
  listStudents(classId: string): Promise<User[]>;
  resetStudentPassword(userId: string, newPassword: string): Promise<void>;
  removeStudentFromClass(userId: string): Promise<void>;
  setUserStatus(userId: string, status: User['status']): Promise<void>;
  saveLessonOverride(o: Omit<LessonOverride, 'updatedAt' | 'updatedBy'>): Promise<Lesson>;
  createLesson(input: { chapterId: string; title: string; number: number | null; core: string; examples: string; summary: string }): Promise<Lesson>;
  saveQuestion(q: Omit<Question, 'version'> & { version?: number }): Promise<Question>;
  saveAssessment(a: Assessment): Promise<Assessment>;
  createNotice(n: Pick<Notice, 'classId' | 'title' | 'body' | 'assignment'>): Promise<Notice>;
  archiveAssignment(id: string): Promise<void>;
  listTeacherMessages(): Promise<(TeacherMessage & { studentName: string })[]>;
  markMessageRead(id: string): Promise<void>;
  classReport(classId: string): Promise<ClassReport>;

  /* Học thử (khách) – chỉ nội dung công khai, không lưu trên máy chủ */
  getTrialQuiz(): Promise<PublicQuestion[]>;
  gradeTrialQuiz(responses: Record<string, AttemptAnswer['response']>): Promise<{ questions: Question[]; answers: AttemptAnswer[]; score: number; maxScore: number }>;
  /** Chuyển kết quả học thử vào tài khoản học sinh MỚI (chưa có dữ liệu), khi học sinh đồng ý. */
  importTrial(data: TrialData): Promise<{ lessons: number; attempts: number; games: number }>;

  /* Trò chơi Cái rương bí mật */
  listKeywords(opts?: { includeHidden?: boolean }): Promise<HistoryKeyword[]>;
  saveKeyword(k: HistoryKeyword): Promise<HistoryKeyword>;
  deleteKeyword(id: string): Promise<void>;
  listGameSets(): Promise<GameSet[]>;
  saveGameSet(s: Omit<GameSet, 'createdBy' | 'createdAt'>): Promise<GameSet>;
  deleteGameSet(id: string): Promise<void>;
  gameReport(classId: string): Promise<GameReportRow[]>;
  /** Chấm một câu Toán trong Cái rương bí mật ở máy chủ (kết quả được đối chiếu khi lưu lượt chơi). */
  checkGameAnswer(questionId: string, response: AttemptAnswer['response']): Promise<{ correct: boolean }>;

  /* TMath Game World – máy chủ tạo màn chơi, giữ đáp án, chấm từng câu, tính điểm và huy hiệu */
  getGameSettings(): Promise<GameSettings>;
  startGameRun(input: StartGameInput): Promise<PublicGameRun>;
  getActiveGameRun(gameId: EngineGameId): Promise<PublicGameRun | null>;
  answerGameItem(runId: string, itemId: string, response: GameResponse): Promise<AnswerFeedback>;
  /** Thám tử mật mã: bỏ qua câu hỏi (mất chữ cái của câu đó). */
  skipGameItem(runId: string, itemId: string): Promise<AnswerFeedback>;
  /** Thám tử mật mã: giải mật mã cuối cùng (chỉ khi đã kết thúc mọi câu hỏi). */
  guessGameWord(runId: string, guess: string): Promise<GuessFeedback>;
  /** Kết thúc lượt (abandon: dừng giữa chừng). Trả về lượt đầy đủ, kèm đáp án để xem lại. */
  finishGameRun(runId: string, opts?: { abandon?: boolean }): Promise<GameRun>;
  getGameRun(runId: string): Promise<GameRun | PublicGameRun>;
  listMyGameRuns(): Promise<GameRun[]>;
  listGameMissions(): Promise<GameMission[]>;
  saveGameMission(m: Omit<GameMission, 'createdBy' | 'createdAt'>): Promise<GameMission>;
  deleteGameMission(id: string): Promise<void>;
  saveLessonGames(lessonId: string, gameIds: GameId[]): Promise<void>;
  setGeneratorEnabled(generatorId: string, enabled: boolean): Promise<void>;
  listGamePairs(opts?: { includeAll?: boolean }): Promise<GamePair[]>;
  saveGamePair(p: GamePair): Promise<GamePair>;
  deleteGamePair(id: string): Promise<void>;
  listCipherWords(opts?: { includeAll?: boolean }): Promise<CipherWord[]>;
  saveCipherWord(w: CipherWord): Promise<CipherWord>;
  deleteCipherWord(id: string): Promise<void>;
  gameRunReport(filter: { classId: string; gameId?: EngineGameId | ''; missionId?: string | '' }): Promise<GameRunRow[]>;

  /* Quản trị */
  listUsers(): Promise<User[]>;
  importLegacyStudents(accounts: LegacyStudentAccount[]): Promise<LegacyStudentResult>;
  createTeacher(input: { username: string; password: string; displayName: string }): Promise<User>;
  createManagedUser(input: ManagedUserInput): Promise<User>;
  updateManagedUser(id: string, patch: ManagedUserPatch): Promise<User>;
  updateClass(id: string, patch: { name: string; schoolYear: string; teacherId: string }): Promise<ClassRoom>;
  previewLegacyImport(json: string): Promise<LegacyImportPreview>;
  importLegacyData(json: string): Promise<LegacyImportPreview>;
  createDemoData(): Promise<{ classRoom: ClassRoom; students: { username: string; password: string }[] }>;
  clearDemoData(): Promise<number>;
  listAudit(): Promise<AuditLog[]>;
  getSystemInfo(): Promise<SystemInfo>;
  exportBackup(): Promise<string>;
  restoreBackup(json: string): Promise<{ users: number; savedCurrentAs: string }>;
}
