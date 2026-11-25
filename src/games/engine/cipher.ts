// Thám tử mật mã – logic MỞ MẬT MÃ (tách khỏi logic chấm câu hỏi ở máy chủ).
// Mỗi chữ cái của từ khóa gắn với đúng MỘT câu hỏi (vị trí slot = vị trí chữ cái).
// - Chưa làm: ô "?"            - Đúng: lộ chữ cái (máy chủ ghi chữ vào nhật kí khi chấm đúng)
// - Sai hoặc bỏ qua: ô mất chữ (trống, viền nét đứt), không bao giờ mở lại, không tự lộ khi kết thúc.
import type { GameAnswerLog, GameBoard, GameGuessLog, GameRules } from './types';
import { wordLetters } from './data';

export type CipherCellState = 'an' | 'mo' | 'mat';
export interface CipherCell { slot: number; state: CipherCellState; ch: string | null }

type CipherBoard = Extract<GameBoard, { type: 'cipher' }>;

/** Trạng thái từng ô chữ, tính từ nhật kí trả lời (dùng chung ở máy chủ và trình duyệt). */
export function cipherCells(board: CipherBoard, log: GameAnswerLog[]): CipherCell[] {
  return board.wordSlots.map((slot) => {
    const xs = log.filter((a) => a.slot === slot);
    if (!xs.length) return { slot, state: 'an', ch: null };
    const ok = xs.find((a) => a.correct);
    return ok ? { slot, state: 'mo', ch: ok.reveal ?? null } : { slot, state: 'mat', ch: null };
  });
}

/** Số chữ cái của từng từ (để chia nhóm ô chữ, ví dụ "TẬP HỢP" → [3, 3]). */
export function wordGroups(word: string): number[] {
  return word.normalize('NFC').trim().split(/\s+/).map((w) => wordLetters(w).length).filter((n) => n > 0);
}

/** So sánh mật mã: không phân biệt hoa/thường, bỏ khoảng trắng; dấu tiếng Việt phải đúng. */
export function normalizeGuess(s: string): string {
  return s.normalize('NFC').toLocaleLowerCase('vi').replace(/\s+/g, '');
}
export function checkGuess(word: string, guess: string): boolean {
  const g = normalizeGuess(guess);
  return g.length > 0 && g === normalizeGuess(word);
}

/** Chỉ được giải mật mã khi mọi câu hỏi đã kết thúc (đúng, sai hoặc bỏ qua) và lượt chơi còn mở. */
export function canGuess(rules: GameRules, slotsDone: number, outcome: string): boolean {
  return !!rules.finalWord && outcome === 'dang-choi' && slotsDone >= rules.slots;
}

export const wrongGuesses = (guesses: GameGuessLog[] = []) => guesses.filter((g) => !g.correct).length;
