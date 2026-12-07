// Kiểu dữ liệu dùng chung cho toàn bộ TMath.

/* ---------- Học liệu dạng khối (chuyển từ .tex) ---------- */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'math'; tex: string }
  | { t: 'subtitle'; text: string }
  | { t: 'sep' }
  | { t: 'figure'; id: string }
  | { t: 'image'; asset: string; alt: string; width?: number }
  | { t: 'grid'; cols: number; children: Block[] }
  | { t: 'card'; kicker: string; title: string; cond?: string; children: Block[] }
  | { t: 'box'; variant: 'formula' | 'gray' | 'highlight' | 'labeled' | 'hint' | 'warning'; title?: string; children: Block[] }
  | { t: 'tip'; n?: number; title: string; children: Block[] }
  | { t: 'list'; ordered?: boolean; lettered?: boolean; items: Block[][] }
  | { t: 'note'; items: { label: string; text: string }[] }
  | { t: 'props'; items: { sym: string; text: string }[] }
  | { t: 'table'; rows: { text: string; span?: number }[][] }
  | { t: 'rich'; source: string }; // nội dung giáo viên soạn trong Quản trị

export type PartKind = 'core' | 'example' | 'summary';
export interface LessonPart {
  title: string;
  kind: PartKind;
  blocks: Block[];
}

export type ExpansionCategory = 'nang-cao' | 'meo' | 'kham-pha' | 'thuc-tien';
export const EXPANSION_LABELS: Record<ExpansionCategory, string> = {
  'nang-cao': 'Toán học nâng cao vừa sức',
  meo: 'Mẹo Toán học',
  'kham-pha': 'Khám phá / lịch sử Toán học',
  'thuc-tien': 'Toán học và thực tiễn',
};

export interface ExpansionItem {
  id: string;
  category: ExpansionCategory;
  title: string;
  body: string; // định dạng RichText
}

export type PublishStatus = 'draft' | 'published' | 'hidden';

export interface Lesson {
  id: string;
  kind: 'lesson' | 'review';
  chapterId: string;
  number: number | null;
  title: string;
  kicker: string;
  chips: string[];
  source?: string;
  parts: LessonPart[];
  // Phần do giáo viên quản lý (ghép từ bản ghi chỉnh sửa)
  objectives: string;
  expansion: ExpansionItem[];
  expansionEnabled: boolean;
  status: PublishStatus;
  custom?: boolean;
  updatedAt?: string;
}

export interface Chapter {
  id: string;
  roman: string;
  short: string;
  title: string;
  semesterId: string;
  lessonIds: string[];
}

export interface Semester {
  id: string;
  title: string;
  chapterIds: string[];
}

export interface Curriculum {
  subject: string;
  grade: number;
  book: string;
  semesters: Semester[];
  chapters: Chapter[];
  lessons: Lesson[];
}

/* ---------- Câu hỏi ---------- */
export type QuestionType = 'single' | 'true-false' | 'short' | 'essay';
export type Difficulty = 'co-ban' | 'van-dung' | 'nang-cao';
export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  'co-ban': 'Cơ bản',
  'van-dung': 'Vận dụng',
  'nang-cao': 'Nâng cao',
};
export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  single: 'Trắc nghiệm 1 đáp án',
  'true-false': 'Đúng / Sai',
  short: 'Trả lời ngắn',
  essay: 'Tự luận',
};

export interface Question {
  id: string;
  source?: string;
  position?: number;
  part?: string | null;
  tag?: string | null;
  chapter: number | null;
  lessonId: string | null;
  level?: string | null;
  difficulty: Difficulty | null;
  type: QuestionType;
  stem: Block[];
  options?: string[];
  answer?: number | boolean[] | string;
  solution: Block[];
  hints: string[];
  points?: number;
  version: number;
  status: PublishStatus;
  gameEligible: boolean;
  updatedAt?: string;
  /** Nguồn soạn: tệp .tex của giáo viên, giáo viên soạn trên web, hay bản nháp trợ lý soạn (phải được giáo viên duyệt). */
  origin?: 'tex' | 'giao-vien' | 'tro-ly';
  /** Hướng dẫn chấm tự luận: các ý và điểm thành phần (theo điểm mặc định `points`; tự co giãn khi đổi điểm câu). */
  rubric?: RubricItem[];
  /** Đáp số có cấu trúc rõ ràng – hệ thống tự kiểm tra bằng quy tắc và GỢI Ý điểm cho ý được đánh dấu `final`. */
  finalAnswer?: { label: string; kind: 'number' | 'set' | 'text'; accept: string[] };
}

export interface RubricItem {
  text: string;
  points: number;
  /** Ý chấm gắn với ô "Đáp số" (được hệ thống gợi ý điểm). */
  final?: boolean;
}

/** Câu hỏi đã bỏ đáp án và lời giải – dạng được gửi tới màn hình làm kiểm tra. */
export type PublicQuestion = Omit<Question, 'answer' | 'solution' | 'hints' | 'rubric' | 'finalAnswer'> & { finalLabel?: string };

export type AssessmentType = 'kiem-tra-ngan' | 'thuong-xuyen' | 'giua-ki' | 'cuoi-ki' | 'tu-luyen';
export const ASSESSMENT_TYPE_LABELS: Record<AssessmentType, string> = {
  'kiem-tra-ngan': 'Kiểm tra ngắn',
  'thuong-xuyen': 'Luyện kiểm tra thường xuyên',
  'giua-ki': 'Ôn giữa học kì',
  'cuoi-ki': 'Ôn cuối học kì',
  'tu-luyen': 'Đề tự luyện',
};

export interface Assessment {
  id: string;
  type: AssessmentType;
  title: string;
  variant?: string;
  source?: string;
  questionIds: string[];
  durationMinutes: number | null;
  mode: 'tu-luyen' | 'chinh-thuc';
  status: PublishStatus;
  lessonId?: string;
  shuffle?: boolean;
  custom?: boolean;
  /** Điểm từng câu trong đề (ghi đè điểm mặc định của câu hỏi). */
  points?: Record<string, number>;
  /** 'quick': Kiểm tra nhanh cuối bài (4 câu: 2 trắc nghiệm, 2 tự luận, tổng 10 điểm). */
  kind?: 'quick';
}

/** Cấu hình "Kiểm tra nhanh – Em đã hiểu bài chưa?" của một bài học. */
export interface QuickQuiz {
  lessonId: string;
  /** Đúng 4 câu theo thứ tự: trắc nghiệm, trắc nghiệm, tự luận, tự luận (vận dụng/phân hóa). */
  questionIds: string[];
  /** Điểm từng câu, tổng luôn bằng 10. */
  points: number[];
  status: PublishStatus;
  updatedAt?: string;
  updatedBy?: string;
}

export interface PracticeSet {
  id: string;
  title: string;
  chapterId?: string;
  lessonId?: string;
  questionIds: string[];
}

/* ---------- Người dùng và lớp ---------- */
export type Role = 'student' | 'teacher' | 'admin';
export const ROLE_LABELS: Record<Role, string> = { student: 'Học sinh', teacher: 'Giáo viên', admin: 'Quản trị viên' };

export interface ClassMembership {
  classId: string;
  className: string;
  joinedAt: string;
  leftAt: string | null;
}

export interface User {
  mustChangePassword?: boolean;
  /** Khóa chính nội bộ (UUID, không đoán được). Dùng cho mọi liên kết dữ liệu và phân quyền. */
  id: string;
  username: string;
  displayName: string;
  role: Role;
  /** Lớp hiện tại (null: tự học, chưa tham gia lớp). */
  classId: string | null;
  createdAt: string;
  isDemo: boolean;
  status: 'active' | 'locked';
  /** Mã hiển thị TM.HS.001… do hệ thống cấp, không đổi, không tái sử dụng. Chỉ để nhận diện – không dùng để xác thực. */
  studentCode: string | null;
  /** Khối lớp hiện tại (6–9) do học sinh chọn; null nếu chưa cập nhật. */
  grade: number | null;
  /** Ảnh đại diện chọn từ bộ hình có sẵn (không tải ảnh lên để hạn chế dữ liệu cá nhân). */
  avatar: string | null;
  /** Lịch sử tham gia lớp (giữ khi chuyển lớp). */
  classHistory: ClassMembership[];
  /** Thời điểm học sinh xác nhận đã được bố mẹ/người giám hộ đồng ý (đăng ký tự do). */
  consentAt: string | null;
}

export const STUDENT_CODE_PREFIX = 'TM.HS.';
export const DEMO_CODE_PREFIX = 'TM.MH.';
/** TM.HS.001 … TM.HS.999, TM.HS.1000 … */
export function formatStudentCode(n: number, prefix = STUDENT_CODE_PREFIX): string {
  return prefix + String(n).padStart(3, '0');
}
export const GRADES = [6, 7, 8, 9] as const;

export interface ClassRoom {
  id: string;
  name: string;
  schoolYear: string;
  teacherId: string;
  joinCode: string;
  joinCodeExpiresAt: string;
  joinCodePermanent?: boolean;
  createdAt: string;
  isDemo: boolean;
}

/* ---------- Dữ liệu học tập ---------- */
export type ProgressStatus = 'not_started' | 'in_progress' | 'completed' | 'needs_review';
export type Confidence = 'da-hieu' | 'can-luyen' | 'can-ho-tro';
export const CONFIDENCE_LABELS: Record<Confidence, string> = {
  'da-hieu': 'Đã hiểu',
  'can-luyen': 'Cần luyện thêm',
  'can-ho-tro': 'Cần hỗ trợ',
};

export type LessonSectionKey = 'muc-tieu' | 'trong-tam' | 'vi-du' | 'mo-rong' | 'tong-ket' | 'tu-danh-gia' | 'kiem-tra-nhanh';

export interface LessonProgress {
  /** Những ngày đã học bài này (YYYY-MM-DD, giờ Việt Nam). Giữ lịch sử khi mở lại bài. */
  studyDates?: string[];
  userId: string;
  lessonId: string;
  status: ProgressStatus;
  viewedSections: LessonSectionKey[];
  lastSection: LessonSectionKey;
  personalGoal: string;
  selfRating: Confidence | null;
  note: string;
  reviewCount: number;
  lastOpenedAt: string;
  completedAt: string | null;
  updatedAt: string;
}

/** Bài làm tự luận: lời giải (có kí hiệu Toán) và đáp số (nếu câu có ô đáp số). */
export interface EssayResponse { work: string; final: string }

export interface AttemptAnswer {
  questionId: string;
  version: number;
  /** Tự luận nhiều ý a), b), c): string[] – mỗi ý một bài làm. */
  response: number | boolean[] | string | string[] | EssayResponse | null;
  correct: boolean | null; // null: tự luận chờ tự chấm
  earned: number;
  max: number;
  usedHints: number;
  selfGrade?: 'dung' | 'mot-phan' | 'chua-dung';
  /** Tự luận Kiểm tra nhanh: điểm từng ý theo hướng dẫn chấm. */
  rubricScores?: number[];
  /** Ai chấm câu tự luận: học sinh tự chấm (tham khảo) hay giáo viên (chính thức trong TMath). */
  gradedBy?: 'hoc-sinh' | 'giao-vien';
  gradedAt?: string;
  feedback?: string;
  /** Kiểm tra đáp số bằng quy tắc: đúng/sai/không có; và điểm GỢI Ý cho ý gắn với đáp số (không phải điểm chính thức). */
  finalCheck?: boolean | null;
  suggested?: number;
}

export type ActivityType = 'practice' | 'assessment' | 'game';

export interface Attempt {
  id: string;
  userId: string;
  activityType: ActivityType;
  activityId: string;
  title: string;
  lessonId?: string | null;
  chapterId?: string | null;
  mode: 'tu-luyen' | 'chinh-thuc';
  status: 'in_progress' | 'submitted';
  questionIds: string[];
  questionVersions: Record<string, number>;
  answers: AttemptAnswer[];
  startedAt: string;
  submittedAt: string | null;
  deadlineAt: string | null;
  score: number;
  maxScore: number;
  pendingSelfGrade: number;
}

export interface Goal {
  id: string;
  userId: string;
  weekStart: string;
  text: string;
  lessonIds: string[];
  dueDate: string;
  status: 'dang-thuc-hien' | 'hoan-thanh' | 'dieu-chinh';
  reflection: string;
  createdAt: string;
  updatedAt: string;
}

export interface Journal {
  id: string;
  userId: string;
  date: string;
  lessonId: string | null;
  learned: string;
  difficulty: string;
  confidence: Confidence;
  nextAction: string;
  createdAt: string;
  updatedAt: string;
}

export interface GameSession {
  id: string;
  userId: string;
  gameId: string;
  scopeLabel: string;
  lessonId: string | null;
  chapterId: string | null;
  score: number;
  maxScore: number;
  answers: { questionId: string; correct: boolean; usedHint: boolean }[];
  startedAt: string;
  finishedAt: string;
  /** Chi tiết riêng của trò chơi "Cái rương bí mật – Giải mã lịch sử". */
  details?: import('./keywords').SecretChestDetails;
}

export interface TutorEvent {
  id: string;
  userId: string;
  lessonId: string | null;
  questionId: string | null;
  mode: 'explain' | 'hint' | 'check' | 'reflect' | 'ask-teacher';
  hintLevel: number;
  at: string;
}

export interface TeacherMessage {
  id: string;
  userId: string;
  classId: string | null;
  lessonId: string | null;
  questionId: string | null;
  kind: 'cau-hoi' | 'bao-loi';
  text: string;
  status: 'moi' | 'da-xem';
  createdAt: string;
}

export interface Notice {
  assignment?: { lessonIds: string[]; assessmentIds: string[]; dueAt: string | null; archivedAt?: string | null };
  id: string;
  classId: string | null; // null: toàn trường
  title: string;
  body: string;
  authorId: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  target: string;
  at: string;
}

/* ---------- Bản ghi chỉnh sửa học liệu ---------- */
export interface LessonOverride {
  lessonId: string;
  objectives?: string;
  expansion?: ExpansionItem[];
  expansionEnabled?: boolean;
  status?: PublishStatus;
  title?: string;
  updatedAt: string;
  updatedBy: string;
}
