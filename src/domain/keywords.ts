// Trò chơi "Cái rương bí mật – Giải mã lịch sử": dữ liệu từ khóa và luật chơi (thuần, có kiểm thử).

export type KeywordCategory = 'dia-danh' | 'moc-thoi-gian' | 'su-kien';
export const KEYWORD_CATEGORY_LABELS: Record<KeywordCategory, string> = {
  'dia-danh': 'Địa danh lịch sử',
  'moc-thoi-gian': 'Mốc thời gian',
  'su-kien': 'Sự kiện lịch sử',
};
export type KeywordDifficulty = 'de' | 'trung-binh' | 'kho';
export const KEYWORD_DIFFICULTY_LABELS: Record<KeywordDifficulty, string> = { de: 'Dễ', 'trung-binh': 'Trung bình', kho: 'Khó' };

export interface KeywordImage {
  url: string; // https://… hoặc data:image/… (ảnh giáo viên tải lên)
  alt: string;
  credit?: string;
  pageUrl?: string;
}

export interface HistoryKeyword {
  id: string;
  keyword: string; // dạng hiển thị, có dấu
  accept?: string[]; // các cách viết khác được chấp nhận
  category: KeywordCategory;
  difficulty: KeywordDifficulty;
  hint1: string; // Mô tả
  hint2: string; // Dấu mốc
  explanation: string;
  keyFacts: string[];
  quiz: { question: string; options: string[]; answer: number; explanation: string };
  image: KeywordImage | null;
  sources: string[];
  status: 'published' | 'hidden';
  custom?: boolean;
  updatedAt?: string;
}

export interface GameSet {
  id: string;
  title: string;
  classId: string | null;
  chapter: number | null;
  lessonId: string | null;
  keywordIds: string[];
  createdBy: string;
  createdAt: string;
  status: 'published' | 'hidden';
}

/** Bỏ dấu tiếng Việt, đưa về chữ hoa, bỏ khoảng trắng và kí tự không phải chữ/số. */
export function normalizeVi(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

const DATE_RE = /^\s*(\d{1,2})\s*[/.\-\s]\s*(\d{1,2})\s*[/.\-\s]\s*(\d{4})\s*$/;

/** Đọc ngày theo cách viết của học sinh: 2/9/1945, 02-09-1945, 2.9.1945, "ngày 2 tháng 9 năm 1945". */
export function parseVietnameseDate(input: string): string | null {
  const plain = input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/\bngay\b|\bnam\b/g, ' ')
    .replace(/\bthang\b/g, '/')
    .replace(/\s*\/\s*/g, '/')
    .trim();
  const m = DATE_RE.exec(plain) ?? DATE_RE.exec(plain.replace(/\s+/g, '/'));
  if (!m) return null;
  const d = Number(m[1]);
  const mo = Number(m[2]);
  const y = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return `${d}/${mo}/${y}`;
}

export function isDateKeyword(k: Pick<HistoryKeyword, 'keyword'>): boolean {
  return parseVietnameseDate(k.keyword) !== null;
}

export function isGuessCorrect(k: Pick<HistoryKeyword, 'keyword' | 'accept'>, guess: string): boolean {
  if (!guess.trim()) return false;
  const target = parseVietnameseDate(k.keyword);
  if (target) return parseVietnameseDate(guess) === target;
  const g = normalizeVi(guess);
  return [k.keyword, ...(k.accept ?? [])].some((a) => normalizeVi(a) === g);
}

export interface Tile {
  ch: string;
  hideable: boolean; // chữ/số – được che; dấu cách, "/" luôn hiện
}

export function toTiles(keyword: string): Tile[] {
  return [...keyword.normalize('NFC')].map((ch) => ({ ch: ch.toUpperCase(), hideable: /[\p{L}\p{N}]/u.test(ch) }));
}

export const GUESS_LIMIT = 3;

/** Số chữ mở thêm khi trả lời đúng: theo mức độ câu hỏi, và đủ để mở hết sau khoảng 6 câu đúng. */
export function lettersPerCorrect(totalHideable: number, questionDifficulty: string | null): number {
  const base = questionDifficulty === 'nang-cao' ? 3 : questionDifficulty === 'van-dung' ? 2 : 1;
  return Math.max(base, Math.ceil(totalHideable / 6));
}

export interface ScoreInput {
  mathCorrect: number;
  hintsUsed: number;
  solved: boolean;
  hiddenWhenSolved: number; // số chữ còn che khi đoán đúng
}

/** Điểm thưởng: 10 điểm mỗi câu Toán đúng; đoán đúng +50 và +5 cho mỗi chữ còn che; mỗi gợi ý −5. */
export function computePoints(s: ScoreInput): number {
  const pts = s.mathCorrect * 10 + (s.solved ? 50 + 5 * s.hiddenWhenSolved : 0) - 5 * s.hintsUsed;
  return Math.max(0, pts);
}

export interface SecretChestDetails {
  keywordId: string;
  keyword: string;
  category: KeywordCategory;
  solved: boolean;
  guesses: number;
  hintsUsed: number;
  mathCorrect: number;
  mathWrong: number;
  hiddenWhenSolved: number;
  points: number;
  topic: string;
  gameSetId: string | null;
  quizCorrect: boolean | null;
  remembered: boolean;
}
