// Ghép màn chơi: lấy câu hỏi từ ngân hàng TMath (đã duyệt) + bộ sinh câu hỏi theo bài, đúng phạm vi bài đã chọn.
import type { Question } from '../../domain/types';
import { parseVietnameseNumber } from '../../domain/grading';
import { makeRng, type Rng } from './rng';
import type { Generator, GenQ } from './generators';
import { generateMaze } from './maze';
import { measureCells } from './cells';
import { wordLetters } from './data';
import { wordGroups } from './cipher';
import { mn, m } from './mathutil';
import {
  LEVEL_RANK, SHAPE_LABELS, type CipherWord, type EngineGameId, type GameBoard, type GameItem, type GameLevel, type GamePair, type GameRules, type ShapeName,
} from './types';

export interface ComposeInput {
  gameId: EngineGameId;
  level: GameLevel;
  lessonIds: string[];
  seed: string;
  /** Câu hỏi đã xuất bản, dùng được trong trò chơi, thuộc đúng các bài trong phạm vi. */
  bank: Question[];
  generators: Generator[];
  pairs: GamePair[];
  words: CipherWord[];
  useGenerators: boolean;
}

export interface Composed {
  rules: GameRules;
  items: GameItem[];
  board: GameBoard;
  /** Chỉ máy chủ giữ (từ khóa Thám tử mật mã). */
  secret?: { word: string; meaning: string };
}

export class ComposeError extends Error {}

type Draft = Omit<GameItem, 'id' | 'slot'>;
const levelOf = (q: Question): GameLevel => (q.difficulty === 'nang-cao' ? 'thu-thach' : q.difficulty === 'van-dung' ? 'van-dung' : 'co-ban');

/* ---------- Câu hỏi ngân hàng → lượt chơi ---------- */
function bankDrafts(q: Question, want: 'choice' | 'number' | 'any', maxChoices: number, r: Rng): Draft[] {
  const base = { lessonId: q.lessonId, level: levelOf(q), skill: q.tag && q.tag !== 'kiem-tra-nhanh' ? q.tag : 'Ngân hàng câu hỏi', source: { type: 'bank' as const, questionId: q.id, version: q.version }, solution: q.solution };
  if (q.type === 'single' && want !== 'number' && q.options && typeof q.answer === 'number') {
    const right = q.options[q.answer];
    const wrong = r.shuffle(q.options.filter((_, i) => i !== q.answer)).slice(0, Math.max(1, maxChoices - 1));
    const choices = r.shuffle([right, ...wrong]);
    return [{ ...base, kind: 'choice', prompt: '', stem: q.stem, choices, answer: choices.indexOf(right), explanation: `Đáp án đúng: ${right}.`, hint: q.hints[0] ?? 'Đọc kĩ đề và loại trừ từng phương án.' }];
  }
  if (q.type === 'true-false' && want !== 'number' && maxChoices >= 2 && q.options && Array.isArray(q.answer)) {
    const ans = q.answer;
    return q.options.map((st, i) => ({
      ...base, kind: 'choice' as const, prompt: `Phát biểu: ${st}`, stem: q.stem, choices: ['Đúng', 'Sai'], answer: ans[i] ? 0 : 1,
      explanation: `Phát biểu “${st}” là ${ans[i] ? 'đúng' : 'sai'}.`, hint: q.hints[0] ?? 'Kiểm tra lại từng phát biểu.',
    }));
  }
  if (q.type === 'short' && want !== 'choice' && typeof q.answer === 'string' && parseVietnameseNumber(q.answer) !== null) {
    return [{ ...base, kind: 'number', prompt: '', stem: q.stem, answer: q.answer, explanation: `Đáp số: ${q.answer}.`, hint: q.hints[0] ?? 'Trình bày ra nháp từng bước.' }];
  }
  return [];
}

/* ---------- Câu sinh tự động → lượt chơi ---------- */
function genDraft(g: Generator, q: GenQ, want: 'choice' | 'number' | 'any', maxChoices: number, r: Rng): Draft | null {
  const base = { lessonId: g.lessonId, level: g.level, skill: g.skill, source: { type: 'gen' as const, generator: g.id }, figure: q.figure, explanation: q.explanation, hint: q.hint };
  const useNumber = want === 'number' || (want === 'any' && q.numeric && r.chance(0.5));
  if (useNumber) {
    if (!q.numeric || typeof q.value !== 'number') return null;
    return { ...base, kind: 'number', prompt: q.prompt, answer: String(q.value) };
  }
  const right = q.display ?? mn(q.value as number);
  const wrong = [...new Set(q.distractors.filter((d) => d !== right))].slice(0, Math.max(1, maxChoices - 1));
  if (!wrong.length) return null;
  const choices = r.shuffle([right, ...wrong]);
  return { ...base, kind: 'choice', prompt: q.prompt, choices, answer: choices.indexOf(right) };
}

interface Picker {
  draw(want: 'choice' | 'number' | 'any', opts?: { maxChoices?: number; level?: GameLevel; exclude?: Set<string> }): Draft;
}

function makePicker(input: ComposeInput, r: Rng): Picker {
  const target = LEVEL_RANK[input.level];
  const gens = input.useGenerators ? input.generators.filter((g) => LEVEL_RANK[g.level] <= target) : [];
  const gensAll = input.useGenerators ? input.generators : [];
  const bank = r.shuffle(input.bank.filter((q) => LEVEL_RANK[levelOf(q)] <= target));
  const used = new Set<string>();
  let bankTurn = 0;
  const key = (d: Draft) => d.prompt + '|' + (d.stem ? JSON.stringify(d.stem).slice(0, 200) : '') + '|' + d.answer + '|' + (d.choices ?? []).join();
  return {
    draw(want, opts = {}) {
      const maxChoices = opts.maxChoices ?? 4;
      const lv = opts.level ? LEVEL_RANK[opts.level] : target;
      // Xen kẽ: khoảng 1/3 lượt lấy câu ngân hàng (nếu còn), còn lại từ bộ sinh câu hỏi.
      const tryBank = () => {
        for (let i = 0; i < bank.length; i++) {
          const q = bank[(bankTurn + i) % bank.length];
          if (used.has('bank:' + q.id) || LEVEL_RANK[levelOf(q)] > lv) continue;
          const ds = bankDrafts(q, want, maxChoices, r).filter((d) => !opts.exclude?.has(key(d)));
          if (!ds.length) continue;
          used.add('bank:' + q.id);
          bankTurn = (bankTurn + i + 1) % Math.max(1, bank.length);
          return r.pick(ds);
        }
        return null;
      };
      const tryGen = () => {
        const exact = gens.filter((g) => LEVEL_RANK[g.level] === lv);
        const lower = gens.filter((g) => LEVEL_RANK[g.level] < lv);
        for (let k = 0; k < 40; k++) {
          const pool = exact.length && (r.chance(0.65) || !lower.length) ? exact : lower.length ? lower : gensAll;
          if (!pool.length) return null;
          const g = r.pick(pool);
          const d = genDraft(g, g.make(r), want, maxChoices, r);
          if (!d) continue;
          const kk = key(d);
          if (used.has(kk) || opts.exclude?.has(kk)) continue;
          used.add(kk);
          return d;
        }
        // Phạm vi hẹp (ít dạng câu): cho phép lặp lại câu đã gặp trong lượt, thay vì báo thiếu câu.
        for (let k = 0; k < 20; k++) {
          const pool = exact.length ? exact : lower.length ? lower : gensAll;
          if (!pool.length) return null;
          const g = r.pick(pool);
          const d = genDraft(g, g.make(r), want, maxChoices, r);
          if (d && !opts.exclude?.has(key(d))) return d;
        }
        return null;
      };
      const preferBank = bank.length > 0 && (r.chance(0.34) || !gens.length);
      const d = (preferBank ? tryBank() ?? tryGen() : tryGen() ?? tryBank());
      if (!d) throw new ComposeError('Phạm vi em chọn chưa có đủ câu hỏi cho trò chơi này. Hãy chọn thêm bài hoặc chọn cả chương.');
      return d;
    },
  };
}

let counter = 0;
const withSlot = (d: Draft, slot: number, meta?: GameItem['meta']): GameItem => ({ ...d, id: `i${slot}-${(counter++).toString(36)}`, slot, meta: { ...(d.meta ?? {}), ...(meta ?? {}) } });

/* ---------- Từng trò chơi ---------- */

function space(input: ComposeInput, r: Rng): Composed {
  const slots = input.level === 'co-ban' ? 5 : input.level === 'van-dung' ? 6 : 7;
  const p = makePicker(input, r);
  const items: GameItem[] = [];
  for (let s = 0; s < slots; s++) for (let k = 0; k < 3; k++) items.push(withSlot(p.draw('choice', { maxChoices: 3 }), s, { spare: k }));
  return { rules: { lives: 3, retry: 'spare', slots }, items, board: { type: 'none' } };
}

function tower(input: ComposeInput, r: Rng): Composed {
  const slots = input.level === 'co-ban' ? 6 : 9;
  const tiers: GameLevel[] = ['co-ban', 'van-dung', 'thu-thach'];
  const p = makePicker(input, r);
  const items: GameItem[] = [];
  for (let s = 0; s < slots; s++) {
    const tier = tiers[Math.min(Math.floor(s / 3), LEVEL_RANK[input.level] - 1)];
    for (let k = 0; k < 3; k++) items.push(withSlot(p.draw('any', { level: tier }), s, { spare: k, floor: s + 1, tier }));
  }
  return { rules: { lives: 3, retry: 'spare', slots }, items, board: { type: 'none' } };
}

function race(input: ComposeInput, r: Rng): Composed {
  const per = 4, stages = 3, slots = per * stages;
  const p = makePicker(input, r);
  const items: GameItem[] = [];
  for (let s = 0; s < slots; s++) items.push(withSlot(p.draw('number'), s, { stage: Math.floor(s / per) + 1 }));
  return {
    rules: { lives: null, retry: 'none', slots, stages: Array.from({ length: stages }, (_, i) => ({ from: i * per, to: (i + 1) * per, minCorrect: 2 })) },
    items, board: { type: 'none' },
  };
}

function maze(input: ComposeInput, r: Rng): Composed {
  const slots = input.level === 'co-ban' ? 4 : input.level === 'van-dung' ? 5 : 6;
  const size = input.level === 'co-ban' ? 6 : 7;
  const mz = generateMaze(input.seed, size, slots);
  const p = makePicker(input, r);
  const items: GameItem[] = [];
  const junctions: { cell: number; slot: number; doors: number[] }[] = [];
  mz.junctions.forEach((j, s) => {
    const d = p.draw('choice', { maxChoices: j.doors.length });
    const nChoices = d.choices!.length;
    // Số cửa = số phương án; cửa thứ i mang phương án thứ i. Cửa đúng (đi tiếp đường ra) mang đáp án đúng.
    const doors = j.doors.slice(0, nChoices);
    if (!doors.includes(j.next)) doors[doors.length - 1] = j.next;
    const others = r.shuffle(doors.filter((x) => x !== j.next));
    const ordered: number[] = [];
    for (let i = 0; i < nChoices; i++) ordered.push(i === d.answer ? j.next : others.shift()!);
    junctions.push({ cell: j.cell, slot: s, doors: ordered });
    items.push(withSlot(d, s, { cell: j.cell }));
  });
  return { rules: { lives: 3, retry: 'same', slots }, items, board: { type: 'maze', size, walls: mz.walls, start: mz.start, exit: mz.exit, junctions } };
}

function matching(input: ComposeInput, r: Rng): Composed {
  const per = input.level === 'co-ban' ? 4 : 5;
  const rounds = 3;
  const target = LEVEL_RANK[input.level];
  // Nguồn cặp: dữ liệu giáo viên đã duyệt + dạng rút gọn của bộ sinh câu hỏi.
  type Pair = { left: string; right: string; leftFigure?: GameItem['figure']; key?: string; explanation: string; lessonId: string; level: GameLevel; skill: string; source: GameItem['source'] };
  const pool: Pair[] = input.pairs.filter((x) => LEVEL_RANK[x.level] <= target).map((x) => ({ left: x.left, right: x.right, key: CONCEPT_KEY(x.lessonId), explanation: x.explanation, lessonId: x.lessonId, level: x.level, skill: 'Khái niệm', source: { type: 'data', id: x.id } }));
  const gens = input.useGenerators ? input.generators.filter((g) => LEVEL_RANK[g.level] <= target) : [];
  const withPairs = gens;
  for (let k = 0; k < 120 && withPairs.length; k++) {
    const g = r.pick(withPairs);
    const q = g.make(r);
    if (q.pair) pool.push({ ...q.pair, explanation: q.explanation, lessonId: g.lessonId, level: g.level, skill: g.skill, source: { type: 'gen', generator: g.id } });
  }
  const shuffled = r.shuffle(pool);
  const items: GameItem[] = [];
  let slot = 0;
  const usedLeft = new Set<string>();
  for (let round = 1; round <= rounds; round++) {
    const chosen: Pair[] = [];
    const rights = new Set<string>();
    const keys = new Set<string>();
    for (const x of shuffled) {
      if (chosen.length === per) break;
      const lk = x.left + JSON.stringify(x.leftFigure ?? '');
      const rk = rightKey(x.right);
      // Hai thẻ phải cùng giá trị (dù viết khác) hoặc cùng nhóm khái niệm (hình học, dấu hiệu chia hết) không đứng chung một vòng.
      if (rights.has(rk) || usedLeft.has(lk) || (x.key && keys.has(x.key))) continue;
      chosen.push(x); rights.add(rk); usedLeft.add(lk);
      if (x.key) keys.add(x.key);
    }
    if (chosen.length < per) {
      if (round > 2) break; // đủ 2 vòng là chơi được
      throw new ComposeError('Phạm vi em chọn chưa có đủ cặp để ghép. Hãy chọn thêm bài (hoặc nhờ thầy cô duyệt thêm cặp khái niệm).');
    }
    const choices = r.shuffle(chosen.map((c) => c.right));
    // Thứ tự thẻ trái cũng xáo riêng để hai cột không thẳng hàng theo cặp.
    let lefts = r.shuffle(chosen);
    for (let k = 0; k < 5 && lefts.every((c, i) => choices[i] === c.right); k++) lefts = r.shuffle(chosen);
    for (const c of lefts) {
      items.push(withSlot({
        kind: 'choice', prompt: c.left, figure: c.leftFigure, choices, answer: choices.indexOf(c.right), explanation: `${c.left.length < 80 ? c.left + ' ↔ ' + c.right + '. ' : ''}${c.explanation}`,
        hint: 'Chưa khớp. Đọc lại thẻ bên trái và thử thẻ khác.', lessonId: c.lessonId, level: c.level, skill: c.skill, source: c.source,
      }, slot++, { round }));
    }
  }
  return { rules: { lives: 6, retry: 'same', slots: items.length }, items, board: { type: 'none' } };
}

/** Khóa so sánh thẻ phải: bỏ kí hiệu công thức, "x =", "số", "phần tử" – giữ đơn vị (cm khác cm²). */
export function rightKey(right: string): string {
  return right.replace(/\$/g, '').replace(/\\,|\s/g, '').replace(/^(x|\*)=/, '').replace(/(phầntử|số)$/, '').toLowerCase();
}
/** Nhóm khái niệm dễ trùng nghĩa: các hình (Bài 18–20) và dấu hiệu chia hết (Bài 9). */
const CONCEPT_KEY = (lessonId: string) => (['t6-c4-b18', 't6-c4-b19', 't6-c4-b20'].includes(lessonId) ? 'hinh' : lessonId === 't6-c2-b9' ? 'dau-hieu' : undefined);

/* Thám tử mật mã: dãy số có quy luật + giải mã từ khóa */
const SEQ_LESSONS: Record<string, string[]> = {
  cong: ['t6-c1-b1', 't6-c1-b3', 't6-c1-b4', 't6-c1-b7', 't6-c2-b9', 't6-c2-b11', 't6-c2-b12', 't6-c4-b18', 't6-c4-b19', 't6-c4-b20', 't6-c1-b2'],
  nhan: ['t6-c1-b5', 't6-c1-b6', 't6-c1-b7'],
  binhphuong: ['t6-c1-b6', 't6-c1-b7'],
  boi: ['t6-c2-b8', 't6-c2-b9', 't6-c2-b12'],
  nguyento: ['t6-c2-b10', 't6-c2-b11'],
  // Chương III: dãy số nguyên giảm dần qua 0 (cộng với số âm); Chương V dùng dãy cộng quen thuộc.
  'cong-am': ['t6-c3-b13', 't6-c3-b14', 't6-c3-b15', 't6-c3-b16', 't6-c3-b17'],
  'cong-v': ['t6-c5-b21', 't6-c5-b22'],
};
function sequenceDraft(lessonIds: string[], level: GameLevel, r: Rng): Draft {
  const kinds = Object.entries(SEQ_LESSONS).filter(([, ls]) => ls.some((l) => lessonIds.includes(l))).map(([k]) => k);
  const kind = r.pick(kinds.length ? kinds : ['cong']);
  const lessonId = SEQ_LESSONS[kind].find((l) => lessonIds.includes(l)) ?? lessonIds[0] ?? null;
  let seq: number[] = [], rule = '', skill = 'Tìm quy luật dãy số';
  if (kind === 'cong-am') {
    const d = level === 'co-ban' ? r.int(2, 5) : r.int(3, 9);
    const a = r.int(2, 3) * d - r.int(0, d - 1);
    seq = Array.from({ length: 6 }, (_, i) => a - i * d); rule = `Mỗi số bằng số liền trước trừ đi ${d} (cộng với ${m(`-${d}`)}).`;
    skill = 'Phép cộng và phép trừ số nguyên';
  } else if (kind === 'cong' || kind === 'cong-v') {
    const a = r.int(1, 30), d = level === 'co-ban' ? r.int(2, 9) : r.int(6, 25);
    if (level === 'thu-thach' && r.chance(0.6)) {
      const d2 = r.int(1, 5);
      seq = [a]; for (let i = 1; i < 6; i++) seq.push(seq[i - 1] + d + (i - 1) * d2);
      rule = `Khoảng cách giữa hai số liên tiếp tăng dần thêm ${d2}: ${seq.slice(1).map((x, i) => x - seq[i]).join(', ')}.`;
    } else { seq = Array.from({ length: 6 }, (_, i) => a + i * d); rule = `Mỗi số bằng số liền trước cộng thêm ${d}.`; }
  } else if (kind === 'nhan') {
    const k = r.pick([2, 3]), a = r.int(1, 5);
    seq = Array.from({ length: 6 }, (_, i) => a * k ** i); rule = `Mỗi số bằng số liền trước nhân với ${k}.`;
  } else if (kind === 'binhphuong') {
    const s = r.int(1, 6);
    seq = Array.from({ length: 6 }, (_, i) => (s + i) ** 2); rule = `Các số là bình phương của ${s}; ${s + 1}; ${s + 2}; … nên số tiếp theo là ${m(`${s + 5}^{2}`)}.`;
  } else if (kind === 'boi') {
    const k = r.int(3, 13), st = r.int(0, 4);
    seq = Array.from({ length: 6 }, (_, i) => k * (st + i)); rule = `Các bội liên tiếp của ${k}.`;
  } else {
    const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
    const st = r.int(0, P.length - 6);
    seq = P.slice(st, st + 6); rule = 'Các số nguyên tố liên tiếp.'; skill = 'Số nguyên tố';
  }
  const shown = seq.slice(0, 5);
  const v = seq[5];
  return {
    kind: 'number', prompt: `Manh mối dãy số: ${m(shown.join(';\\ ') + ';\\ ?')}. Số tiếp theo là bao nhiêu?`, answer: String(v),
    explanation: `${rule} Số tiếp theo là ${m(String(v))}.`, hint: 'So sánh hai số liên tiếp: hơn kém nhau bao nhiêu, gấp nhau mấy lần?',
    lessonId, level, skill, source: { type: 'gen', generator: `day-so-${kind}` },
  };
}

function detective(input: ComposeInput, r: Rng): Composed {
  // Mỗi chữ cái của từ khóa ↔ đúng một câu hỏi (slot = vị trí chữ). Không có bảng mã, không có câu phụ:
  // số câu hỏi luôn bằng số chữ cái. Vài câu là "manh mối dãy số" (giữ nội dung cũ), còn lại là phép tính của bài.
  const p = makePicker(input, r);
  const words = input.words.filter((w) => input.lessonIds.includes(w.lessonId));
  const w = words.length ? r.pick(words) : { word: 'TMATH', meaning: 'Tên website học Toán của em.', lessonId: input.lessonIds[0] ?? null };
  const letters = wordLetters(w.word);
  if (letters.length < 2 || letters.length > 12) throw new ComposeError('Từ khóa mật mã phải có từ 2 đến 12 chữ cái.');
  const nSeq = Math.min(input.level === 'co-ban' ? 1 : 2, Math.max(0, letters.length - 2));
  const seqPos = new Set(r.shuffle(letters.map((_, i) => i)).slice(0, nSeq));
  const items: GameItem[] = letters.map((ch, i) => {
    const d: Draft = seqPos.has(i) ? sequenceDraft(input.lessonIds, input.level, r) : p.draw('number');
    if (!d) throw new ComposeError('Chưa đủ câu hỏi tính toán để lập mật mã cho phạm vi này.');
    return withSlot({ ...d, reveal: ch }, i, { clue: seqPos.has(i) ? 'day-so' : 'mat-ma', pos: i });
  });
  return {
    rules: { lives: 5, retry: 'none', slots: items.length, finalWord: true },
    items,
    board: { type: 'cipher', word: letters.map(() => '•').join(''), wordSlots: items.map((it) => it.slot), meaning: '', groups: wordGroups(w.word) },
    secret: { word: w.word.normalize('NFC').trim().toUpperCase(), meaning: w.meaning },
  };
}

/* Kiến trúc sư nhí: phân loại hình (kéo thả), tính chu vi – diện tích, ghép hình trên lưới ô vuông */
const GEO_LESSONS = ['t6-c4-b18', 't6-c4-b19', 't6-c4-b20'];
const SHAPES_BY_LESSON: Record<string, ShapeName[]> = {
  't6-c4-b18': ['tam-giac-deu', 'hinh-vuong', 'luc-giac-deu'],
  't6-c4-b19': ['hinh-chu-nhat', 'hinh-thoi', 'hinh-binh-hanh', 'hinh-thang-can'],
  't6-c4-b20': ['hinh-vuong', 'hinh-chu-nhat', 'hinh-thoi', 'hinh-binh-hanh', 'hinh-thang-can'],
};
/** Không đưa "hình lớn hơn" làm phương án (ví dụ hình vuông cũng là hình chữ nhật, hình thoi) để mỗi hình chỉ có một ô đúng. */
const SUPER: Partial<Record<ShapeName, ShapeName[]>> = {
  'hinh-vuong': ['hinh-chu-nhat', 'hinh-thoi', 'hinh-binh-hanh', 'hinh-thang-can'],
  'hinh-chu-nhat': ['hinh-binh-hanh', 'hinh-thang-can'],
  'hinh-thoi': ['hinh-binh-hanh'],
};
const SHAPE_WHY: Record<ShapeName, string> = {
  'tam-giac-deu': 'Ba cạnh bằng nhau, ba góc bằng nhau.',
  'hinh-vuong': 'Bốn cạnh bằng nhau và bốn góc vuông.',
  'luc-giac-deu': 'Sáu cạnh bằng nhau, sáu góc bằng nhau.',
  'hinh-chu-nhat': 'Bốn góc vuông, hai cạnh kề không bằng nhau.',
  'hinh-thoi': 'Bốn cạnh bằng nhau, các góc không vuông.',
  'hinh-binh-hanh': 'Các cạnh đối song song và bằng nhau, không có góc vuông, hai cạnh kề không bằng nhau.',
  'hinh-thang-can': 'Hai đáy song song, hai cạnh bên bằng nhau, hai đáy dài khác nhau.',
};

function builder(input: ComposeInput, r: Rng): Composed {
  const geo = input.lessonIds.filter((l) => GEO_LESSONS.includes(l));
  if (!geo.length) throw new ComposeError('Kiến trúc sư nhí dùng kiến thức hình học Chương IV (Bài 18–20). Em hãy chọn một trong các bài đó.');
  const shapes = [...new Set(geo.flatMap((l) => SHAPES_BY_LESSON[l]))];
  const plan = input.level === 'co-ban' ? { classify: 3, compute: 2, build: 1 } : input.level === 'van-dung' ? { classify: 2, compute: 2, build: 2 } : { classify: 2, compute: 2, build: 2 };
  const items: GameItem[] = [];
  let slot = 0;
  // 1. Phân loại
  for (const name of r.shuffle(shapes).concat(r.shuffle(shapes)).slice(0, plan.classify)) {
    const ok = (x: string) => x !== name && !(SUPER[name] ?? []).includes(x as ShapeName);
    // Ưu tiên tên hình của chính các bài đã chọn (không đưa hình của bài chưa học làm phương án).
    const inScope = shapes.filter(ok);
    const bins = (inScope.length >= 2 ? r.shuffle(inScope) : r.shuffle([...inScope, ...Object.keys(SHAPE_LABELS).filter((x) => ok(x) && !inScope.includes(x as ShapeName))])).slice(0, 3);
    const choices = r.shuffle([SHAPE_LABELS[name], ...bins.map((b) => SHAPE_LABELS[b as ShapeName])]);
    items.push(withSlot({
      kind: 'choice', prompt: 'Kéo hình vào đúng ô tên gọi của nó.', figure: { type: 'shape', name, seed: r.int(1, 9999) }, choices, answer: choices.indexOf(SHAPE_LABELS[name]),
      explanation: `Đây là ${SHAPE_LABELS[name].toLowerCase()}: ${SHAPE_WHY[name]}`, hint: 'Quan sát số cạnh, các cạnh bằng nhau, góc vuông, cạnh song song.',
      lessonId: geo.find((l) => SHAPES_BY_LESSON[l].includes(name)) ?? geo[0], level: 'co-ban', skill: 'Nhận biết hình', source: { type: 'gen', generator: 'kts-phan-loai' },
    }, slot++, { stage: 'phan-loai' }));
  }
  // 2. Tính chu vi, diện tích (ưu tiên câu có hình vẽ)
  const p = makePicker({ ...input, lessonIds: geo, generators: input.generators.filter((g) => geo.includes(g.lessonId)), bank: input.bank.filter((q) => q.lessonId && geo.includes(q.lessonId)) }, r);
  for (let k = 0; k < plan.compute; k++) {
    let d: Draft | null = null;
    for (let t = 0; t < 12 && !d; t++) {
      let c: Draft;
      try { c = p.draw('number'); } catch { c = p.draw('choice'); }
      if (c.figure || t > 8) d = c;
    }
    items.push(withSlot(d!, slot++, { stage: 'tinh' }));
  }
  // 3. Ghép hình trên lưới ô vuông 1 cm
  const cols = 8, rows = 6;
  for (let k = 0; k < plan.build; k++) {
    const free = input.level === 'thu-thach' && k === plan.build - 1;
    if (!free) {
      const square = input.level === 'co-ban';
      const w = square ? r.int(2, 5) : r.int(2, 6), h = square ? w : r.int(2, 5);
      if (!square && w === h) { k--; continue; }
      const area = w * h, perimeter = 2 * (w + h);
      items.push(withSlot({
        kind: 'cells', prompt: square ? `Ghép một **hình vuông** có chu vi ${m(String(perimeter))} cm (mỗi ô vuông có cạnh ${m('1')} cm).` : `Ghép một **hình chữ nhật** có diện tích ${m(String(area))} cm² và chu vi ${m(String(perimeter))} cm (mỗi ô vuông có cạnh ${m('1')} cm).`,
        cells: { cols, rows, area, perimeter, rect: true }, answer: 'cells',
        explanation: square ? `Cạnh hình vuông ${m(`=${perimeter}:4=${w}`)} cm, nên ghép ${m(`${w}\\times ${w}`)} ô (diện tích ${area} cm²).` : `Hình chữ nhật ${m(`${w}\\times ${h}`)}: diện tích ${m(`${w}\\cdot ${h}=${area}`)} cm², chu vi ${m(`2\\cdot(${w}+${h})=${perimeter}`)} cm.`,
        hint: square ? 'Cạnh = chu vi : 4.' : 'Tìm hai số có tích bằng diện tích và tổng bằng nửa chu vi.',
        lessonId: geo.includes('t6-c4-b20') ? 't6-c4-b20' : geo[0], level: square ? 'co-ban' : 'van-dung', skill: 'Chu vi, diện tích hình chữ nhật', source: { type: 'gen', generator: square ? 'kts-xay-vuong' : 'kts-xay-chu-nhat' },
      }, slot++, { stage: 'xay' }));
    } else {
      // Hình tự do: sinh một hình mẫu bằng cách "mọc" ô, đo chu vi → bảo đảm đề luôn có lời giải.
      const area = r.int(7, 11);
      const set = new Set<number>([2 * cols + 3]);
      while (set.size < area) {
        const c = r.pick([...set]);
        const x = c % cols, y = Math.floor(c / cols);
        const [dx, dy] = r.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < cols && ny < rows) set.add(ny * cols + nx);
      }
      const meas = measureCells(cols, rows, [...set]);
      if (meas.holes || meas.rect) { k--; continue; }
      items.push(withSlot({
        kind: 'cells', prompt: `Ghép một hình (không nhất thiết là hình chữ nhật) gồm đúng ${m(String(area))} ô vuông và có chu vi ${m(String(meas.perimeter))} cm. Các ô phải liền cạnh nhau, không có lỗ thủng.`,
        cells: { cols, rows, area, perimeter: meas.perimeter, rect: false }, answer: 'cells',
        explanation: `Diện tích là số ô (${area} cm²); chu vi là số cạnh ô nằm trên đường viền (${meas.perimeter} cm). Mỗi khi hai ô chung một cạnh, chu vi giảm đi 2 cm so với khi tách rời.`,
        hint: 'Hình càng “dài, nhiều góc” thì chu vi càng lớn; càng gọn thì chu vi càng nhỏ.',
        lessonId: geo.includes('t6-c4-b20') ? 't6-c4-b20' : geo[0], level: 'thu-thach', skill: 'Chu vi, diện tích', source: { type: 'gen', generator: 'kts-xay-tu-do' },
      }, slot++, { stage: 'xay' }));
    }
  }
  return { rules: { lives: 4, retry: 'same', slots: items.length }, items, board: { type: 'none' } };
}

export function composeRun(input: ComposeInput): Composed {
  const r = makeRng(input.seed);
  if (!input.lessonIds.length) throw new ComposeError('Em hãy chọn ít nhất một bài học.');
  switch (input.gameId) {
    case 'du-hanh-vu-tru': return space(input, r);
    case 'thap-thu-thach': return tower(input, r);
    case 'duong-dua': return race(input, r);
    case 'me-cung': return maze(input, r);
    case 'ghep-doi': return matching(input, r);
    case 'tham-tu': return detective(input, r);
    case 'kien-truc-su': return builder(input, r);
  }
}

/** Câu hỏi ngân hàng dùng được trong trò chơi (đã xuất bản, đúng bài, dạng chấm tự động được). */
export function gameBankFilter(q: Question, lessonIds: string[]): boolean {
  return q.status === 'published' && q.gameEligible && !!q.lessonId && lessonIds.includes(q.lessonId) && ['single', 'true-false', 'short'].includes(q.type);
}
