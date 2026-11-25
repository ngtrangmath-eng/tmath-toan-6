// TMath Game World – kiểu dữ liệu của Game Engine (thuần TypeScript, không phụ thuộc giao diện).
import type { Block } from '../../domain/types';

export type GameId =
  | 'ruong-bi-mat'
  | 'du-hanh-vu-tru'
  | 'me-cung'
  | 'kien-truc-su'
  | 'duong-dua'
  | 'thap-thu-thach'
  | 'ghep-doi'
  | 'tham-tu';

/** Các trò chơi chạy trên engine chung (Cái rương bí mật có luật riêng từ trước). */
export type EngineGameId = Exclude<GameId, 'ruong-bi-mat'>;

export type GameLevel = 'co-ban' | 'van-dung' | 'thu-thach';
export const GAME_LEVEL_LABELS: Record<GameLevel, string> = { 'co-ban': 'Cơ bản', 'van-dung': 'Vận dụng', 'thu-thach': 'Thử thách' };
export const LEVEL_RANK: Record<GameLevel, number> = { 'co-ban': 1, 'van-dung': 2, 'thu-thach': 3 };

/** Hình vẽ hình học (vẽ bằng SVG theo đúng số đo – không dùng ảnh ngoài). */
export type FigureSpec =
  | { type: 'rect'; w: number; h: number; unit?: string }
  | { type: 'square'; a: number; unit?: string }
  | { type: 'parallelogram'; a: number; h: number; b?: number; unit?: string }
  | { type: 'rhombus'; d1: number; d2: number; unit?: string }
  | { type: 'trapezoid'; a: number; b: number; h: number; unit?: string }
  | { type: 'hexagon'; a: number; unit?: string }
  | { type: 'shape'; name: ShapeName; seed: number };

export type ShapeName = 'tam-giac-deu' | 'hinh-vuong' | 'luc-giac-deu' | 'hinh-chu-nhat' | 'hinh-thoi' | 'hinh-binh-hanh' | 'hinh-thang-can';
export const SHAPE_LABELS: Record<ShapeName, string> = {
  'tam-giac-deu': 'Tam giác đều',
  'hinh-vuong': 'Hình vuông',
  'luc-giac-deu': 'Lục giác đều',
  'hinh-chu-nhat': 'Hình chữ nhật',
  'hinh-thoi': 'Hình thoi',
  'hinh-binh-hanh': 'Hình bình hành',
  'hinh-thang-can': 'Hình thang cân',
};

/** Nhiệm vụ ghép ô vuông (Kiến trúc sư nhí). */
export interface CellsTask {
  cols: number;
  rows: number;
  area: number;
  perimeter: number;
  /** true: phải là một hình chữ nhật (hoặc hình vuông) kín. */
  rect: boolean;
}

export type ItemSource =
  | { type: 'bank'; questionId: string; version: number }
  | { type: 'gen'; generator: string }
  | { type: 'data'; id: string };

/** Một lượt hỏi trong trò chơi. Đáp án (`answer`), giải thích, gợi ý chỉ nằm ở máy chủ cho tới khi trả lời. */
export interface GameItem {
  id: string;
  /** Vị trí trong màn chơi (hành tinh, tầng, ngã rẽ, cặp thẻ…). Nhiều câu dự phòng có thể cùng một vị trí. */
  slot: number;
  kind: 'choice' | 'number' | 'text' | 'cells';
  prompt: string;
  stem?: Block[];
  figure?: FigureSpec;
  choices?: string[];
  cells?: CellsTask;
  /** Chỉ số đáp án đúng (choice), số/chữ (number/text) – KHÔNG gửi cho học sinh trước khi trả lời. */
  answer: number | string;
  /** Các cách viết khác được chấp nhận (text). */
  accept?: string[];
  explanation: string;
  solution?: Block[];
  hint?: string;
  /** Thông tin chỉ hiện sau khi trả lời đúng (chữ cái giải mã…). */
  reveal?: string;
  lessonId: string | null;
  level: GameLevel;
  skill: string;
  source: ItemSource;
  /** Thông tin công khai riêng cho từng trò chơi (vòng ghép đôi, tầng tháp…). */
  meta?: Record<string, string | number | boolean>;
}

export type PublicGameItem = Omit<GameItem, 'answer' | 'accept' | 'explanation' | 'solution' | 'hint' | 'reveal'>;

export type GameResponse = number | string | number[];

export interface GameAnswerLog {
  itemId: string;
  slot: number;
  response: GameResponse;
  correct: boolean;
  at: string;
  /** Học sinh chủ động bỏ qua (Thám tử mật mã): mất manh mối nhưng không mất tim. */
  skipped?: boolean;
  /** Chữ cái mở được khi trả lời đúng (Thám tử mật mã) – chỉ ghi khi đúng. */
  reveal?: string;
}

/** Một lần đoán mật mã cuối cùng (Thám tử mật mã). */
export interface GameGuessLog {
  text: string;
  correct: boolean;
  at: string;
}

export interface GameRules {
  /** Số lần sai tối đa (null: không giới hạn). Sai đến mức này thì thua. */
  lives: number | null;
  /** same: làm lại chính câu đó; spare: chuyển sang câu dự phòng cùng vị trí; none: mỗi vị trí trả lời một lần. */
  retry: 'same' | 'spare' | 'none';
  slots: number;
  /** Chặng (Đường đua): phải đúng ít nhất minCorrect câu trong các vị trí [from, to). */
  stages?: { from: number; to: number; minCorrect: number }[];
  /** Thám tử mật mã: hết câu hỏi mới được giải mật mã; thắng khi đoán đúng từ khóa (đoán sai mất 1 tim). */
  finalWord?: boolean;
}

export type GameOutcome = 'dang-choi' | 'thang' | 'thua' | 'chua-hoan-thanh' | 'het-gio';
export const OUTCOME_LABELS: Record<GameOutcome, string> = {
  'dang-choi': 'Đang chơi',
  thang: 'Hoàn thành',
  thua: 'Chưa vượt qua',
  'chua-hoan-thanh': 'Dừng giữa chừng',
  'het-gio': 'Hết thời gian',
};

export interface GameScope {
  grade: number;
  semesterId: string | null;
  chapterId: string | null;
  lessonIds: string[];
  level: GameLevel;
  label: string;
}

/** Bàn chơi công khai (mê cung, bảng mã…). */
export type GameBoard =
  | { type: 'maze'; size: number; walls: number[]; start: number; exit: number; junctions: { cell: number; slot: number; doors: number[] }[] }
  | {
      type: 'cipher';
      /** Bảng mã số → chữ của phiên bản cũ (lượt chơi đã lưu trước đây). Lượt mới không có bảng mã. */
      table?: { n: number; ch: string }[];
      /** Chỉ là dấu chấm theo số chữ – không chứa từ khóa. */
      word: string;
      /** Vị trí câu hỏi mở từng chữ cái, theo thứ tự chữ trong từ khóa. */
      wordSlots: number[];
      meaning: string;
      /** Số chữ của từng từ để chia nhóm ô (ví dụ TẬP HỢP → [3, 3]). */
      groups?: number[];
    }
  | { type: 'none' };

export interface GameBadge {
  id: string;
  title: string;
  description: string;
}

export interface GameMistake {
  itemId: string;
  lessonId: string | null;
  skill: string;
  prompt: string;
}

/** Một lượt chơi do máy chủ tạo và chấm (không ghi đè lượt cũ). */
export interface GameRun {
  id: string;
  userId: string | null;
  gameId: EngineGameId;
  scope: GameScope;
  missionId: string | null;
  seed: string;
  rules: GameRules;
  items: GameItem[];
  board: GameBoard;
  answers: GameAnswerLog[];
  startedAt: string;
  finishedAt: string | null;
  deadlineAt: string | null;
  outcome: GameOutcome;
  points: number;
  correct: number;
  wrong: number;
  slotsDone: number;
  durationSec: number | null;
  mistakes: GameMistake[];
  badges: GameBadge[];
  /** Thám tử mật mã: các lần đoán mật mã. */
  guesses?: GameGuessLog[];
  /** Thám tử mật mã: từ khóa – CHỈ máy chủ giữ, không gửi cho trình duyệt. */
  secret?: { word: string; meaning: string };
  /** Thám tử mật mã: từ khóa và ý nghĩa – chỉ có khi em đã giải mã thành công. */
  solved?: { word: string; meaning: string };
}

export type PublicGameRun = Omit<GameRun, 'items' | 'secret'> & { items: PublicGameItem[] };

/** Kết quả đoán mật mã. */
export interface GuessFeedback {
  correct: boolean;
  /** Từ khóa (chỉ khi đoán đúng). */
  word: string | null;
  meaning: string | null;
  run: PublicGameRun;
}

export interface AnswerFeedback {
  correct: boolean;
  /** Giải thích (luôn có khi đúng; khi sai: có nếu câu đã kết thúc, ngược lại chỉ có gợi ý). */
  explanation: string | null;
  solution: Block[] | null;
  hint: string | null;
  /** Đáp án đúng (chỉ trả về khi câu không được làm lại). */
  correctAnswer: string | null;
  reveal: string | null;
  run: PublicGameRun;
}

/** Cặp ghép đôi do giáo viên quản lý (khái niệm ↔ nội dung). */
export interface GamePair {
  id: string;
  left: string;
  right: string;
  lessonId: string;
  level: GameLevel;
  explanation: string;
  status: 'draft' | 'published' | 'hidden';
  origin: 'tro-ly' | 'giao-vien';
  updatedAt?: string;
}

/** Từ khóa của Thám tử mật mã. */
export interface CipherWord {
  id: string;
  word: string;
  lessonId: string;
  meaning: string;
  status: 'draft' | 'published' | 'hidden';
  origin: 'tro-ly' | 'giao-vien';
  updatedAt?: string;
}

/** Nhiệm vụ / thử thách giáo viên giao cho lớp. */
export interface GameMission {
  id: string;
  title: string;
  gameId: EngineGameId;
  classId: string | null;
  lessonIds: string[];
  level: GameLevel;
  /** Câu hỏi có sẵn trong ngân hàng giáo viên chọn (để trống: dùng toàn bộ câu phù hợp của bài). */
  questionIds: string[];
  useGenerators: boolean;
  timeLimitMin: number | null;
  dueDate: string | null;
  note: string;
  status: 'published' | 'hidden';
  createdBy: string;
  createdAt: string;
}
