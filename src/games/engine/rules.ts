// Luật chung: kết quả lượt chơi, điểm thưởng và huy hiệu – tính ở MÁY CHỦ từ nhật kí trả lời, không nhận điểm từ trình duyệt.
import type { GameAnswerLog, GameBadge, GameGuessLog, GameItem, GameLevel, GameMistake, GameOutcome, GameRules, GameRun } from './types';

export interface Evaluation {
  outcome: GameOutcome;
  wrong: number;
  livesLeft: number | null;
  /** Vị trí đã hoàn thành (đúng; với luật "none": đã trả lời). */
  slotsDone: number;
  correctSlots: number;
  firstTry: number;
  /** Vị trí đang chơi (nhỏ nhất chưa xong). */
  current: number;
}

export function evaluate(rules: GameRules, items: GameItem[], log: GameAnswerLog[], guesses: GameGuessLog[] = []): Evaluation {
  // Bỏ qua (Thám tử mật mã) không mất tim; đoán sai mật mã mất 1 tim.
  const wrong = log.filter((a) => !a.correct && !a.skipped).length + guesses.filter((g) => !g.correct).length;
  const bySlot = new Map<number, GameAnswerLog[]>();
  for (const a of log) bySlot.set(a.slot, [...(bySlot.get(a.slot) ?? []), a]);
  let correctSlots = 0, firstTry = 0, slotsDone = 0;
  for (let s = 0; s < rules.slots; s++) {
    const xs = bySlot.get(s) ?? [];
    const ok = xs.some((a) => a.correct);
    if (ok) correctSlots++;
    if (xs.length && xs[0].correct) firstTry++;
    if (rules.retry === 'none' ? xs.length > 0 : ok) slotsDone++;
  }
  const livesLeft = rules.lives === null ? null : Math.max(0, rules.lives - wrong);
  let current = 0;
  while (current < rules.slots && (rules.retry === 'none' ? (bySlot.get(current) ?? []).length > 0 : (bySlot.get(current) ?? []).some((a) => a.correct))) current++;
  let outcome: GameOutcome = 'dang-choi';
  if (rules.lives !== null && wrong >= rules.lives) outcome = 'thua';
  for (const st of rules.stages ?? []) {
    let answered = 0, ok = 0;
    for (let s = st.from; s < st.to; s++) { const xs = bySlot.get(s) ?? []; if (xs.length) answered++; if (xs.some((a) => a.correct)) ok++; }
    // Thua chặng ngay khi không còn đủ câu để đạt yêu cầu.
    if (answered - ok > st.to - st.from - st.minCorrect) outcome = 'thua';
  }
  if (rules.finalWord) {
    // Thám tử mật mã: hết câu hỏi chưa phải là thắng – phải giải đúng mật mã cuối cùng.
    if (outcome === 'dang-choi' && guesses.some((g) => g.correct)) outcome = 'thang';
  } else if (outcome === 'dang-choi' && slotsDone === rules.slots) outcome = 'thang';
  void items;
  return { outcome, wrong, livesLeft, slotsDone, correctSlots, firstTry, current };
}

const LEVEL_FACTOR: Record<GameLevel, number> = { 'co-ban': 1, 'van-dung': 1.2, 'thu-thach': 1.5 };

/** Điểm thưởng: 10 điểm mỗi vị trí đúng ngay lần đầu, 5 điểm nếu đúng sau khi sửa; +20 khi hoàn thành. Không cộng điểm tốc độ. */
export function computeRunPoints(ev: Evaluation, level: GameLevel): number {
  const base = ev.firstTry * 10 + (ev.correctSlots - ev.firstTry) * 5 + (ev.outcome === 'thang' ? 20 : 0);
  return Math.round(base * LEVEL_FACTOR[level]);
}

export function accuracy(run: Pick<GameRun, 'answers'>): number {
  return run.answers.length ? run.answers.filter((a) => a.correct).length / run.answers.length : 0;
}

export function plainPrompt(item: Pick<GameItem, 'prompt' | 'stem'>): string {
  const text = item.prompt || (item.stem ?? []).map((b) => ('text' in b ? b.text : '')).join(' ');
  return text.replace(/\*\*/g, '').slice(0, 160);
}

export function mistakesOf(items: GameItem[], log: GameAnswerLog[]): GameMistake[] {
  const out: GameMistake[] = [];
  for (const a of log) {
    if (a.correct) continue;
    const it = items.find((x) => x.id === a.itemId);
    if (!it || out.some((x) => x.itemId === it.id)) continue;
    out.push({ itemId: it.id, lessonId: it.lessonId, skill: it.skill, prompt: plainPrompt(it) });
  }
  return out;
}

export const BADGES: Record<string, Omit<GameBadge, 'id'>> = {
  'khoi-dau': { title: 'Khởi đầu', description: 'Hoàn thành trò chơi đầu tiên.' },
  'chinh-xac': { title: 'Chính xác tuyệt đối', description: 'Hoàn thành một lượt chơi mà không sai câu nào.' },
  'tien-bo': { title: 'Tiến bộ', description: 'Tỉ lệ đúng cao hơn lần chơi tốt nhất trước đó của chính em (cùng trò chơi, cùng bài).' },
  'kien-tri': { title: 'Kiên trì', description: 'Chơi lại và hoàn thành sau một lần chưa vượt qua.' },
  'dung-cam': { title: 'Dũng cảm thử thách', description: 'Hoàn thành một trò chơi ở mức Thử thách.' },
  'nha-tham-hiem': { title: 'Nhà thám hiểm', description: 'Hoàn thành 4 trò chơi khác nhau.' },
  'nhiem-vu': { title: 'Hoàn thành nhiệm vụ', description: 'Hoàn thành một nhiệm vụ thầy cô giao.' },
};

const sameScope = (a: GameRun, b: GameRun) => a.gameId === b.gameId && a.scope.lessonIds.join(',') === b.scope.lessonIds.join(',');

/** Huy hiệu ghi nhận sự tiến bộ và kiên trì – không thưởng theo tốc độ. `history`: các lượt ĐÃ KẾT THÚC trước đó của cùng học sinh. */
export function awardBadges(run: GameRun, history: GameRun[]): GameBadge[] {
  const ids: string[] = [];
  const owned = new Set(history.flatMap((h) => h.badges.map((b) => b.id)));
  const won = run.outcome === 'thang';
  const prevSame = history.filter((h) => sameScope(h, run));
  if (won && !history.some((h) => h.outcome === 'thang')) ids.push('khoi-dau');
  if (won && run.wrong === 0 && !owned.has('chinh-xac')) ids.push('chinh-xac');
  if (prevSame.length && run.answers.length >= 3) {
    const best = Math.max(...prevSame.map(accuracy));
    if (accuracy(run) > best + 1e-9) ids.push('tien-bo');
  }
  if (won && prevSame.length && prevSame[prevSame.length - 1].outcome !== 'thang') ids.push('kien-tri');
  if (won && run.scope.level === 'thu-thach' && !owned.has('dung-cam')) ids.push('dung-cam');
  const gamesWon = new Set([...history.filter((h) => h.outcome === 'thang').map((h) => h.gameId), ...(won ? [run.gameId] : [])]);
  if (gamesWon.size >= 4 && !owned.has('nha-tham-hiem')) ids.push('nha-tham-hiem');
  if (won && run.missionId) ids.push('nhiem-vu');
  return ids.map((id) => ({ id, ...BADGES[id] }));
}
