import { describe, expect, it } from 'vitest';
import { GENERATORS } from '../../src/games/engine/generators';
import { composeRun, ComposeError, gameBankFilter, rightKey } from '../../src/games/engine/compose';
import { makeRng } from '../../src/games/engine/rng';
import { gcd, lcm, fromRoman, isPrime } from '../../src/games/engine/mathutil';
import { checkCells, measureCells } from '../../src/games/engine/cells';
import { generateMaze, openNeighbors } from '../../src/games/engine/maze';
import { evaluate, awardBadges, computeRunPoints } from '../../src/games/engine/rules';
import { DEFAULT_PAIRS, DEFAULT_WORDS, wordLetters } from '../../src/games/engine/data';
import { baseQuestions, baseCurriculum } from '../../src/content';

/** Bài có bộ sinh câu hỏi trò chơi (15 bài Toán 6 của Chương I, II, IV). */
const GENERATED_LESSONS = [...new Set(GENERATORS.map((g) => g.lessonId))];
import type { EngineGameId, GameLevel, GameRun } from '../../src/games/engine/types';

const LEVELS: GameLevel[] = ['co-ban', 'van-dung', 'thu-thach'];
const GAMES: EngineGameId[] = ['du-hanh-vu-tru', 'me-cung', 'kien-truc-su', 'duong-dua', 'thap-thu-thach', 'ghep-doi', 'tham-tu'];
const num = (s: string) => Number(s.replace(/\\,/g, '').replace(/\s/g, ''));

/** Tính lại biểu thức LaTeX của Bài 7 một cách độc lập (chuyển sang biểu thức JS). */
function evalTex(tex: string): number {
  const js = tex.replace(/\\,/g, '').replace(/\\cdot/g, '*').replace(/:/g, '/').replace(/\^\{(\d+)\}/g, '**$1').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\s/g, '');
  // eslint-disable-next-line no-new-func
  return Function(`return (${js});`)();
}

describe('Bộ sinh câu hỏi – đáp án đúng (kiểm tra độc lập)', () => {
  it('mỗi mẫu sinh 300 câu: đáp án hợp lệ, phương án nhiễu khác đáp án và khác nhau', () => {
    for (const g of GENERATORS) {
      for (let i = 0; i < 300; i++) {
        const q = g.make(makeRng(`${g.id}-${i}`));
        expect(q.prompt.length, g.id).toBeGreaterThan(5);
        // Chương III (Số nguyên) được có đáp số âm; các bài khác đáp số là số tự nhiên.
        if (q.numeric) expect(Number.isInteger(q.value) && ((q.value as number) >= 0 || g.lessonId.startsWith('t6-c3')), `${g.id} ${q.prompt} → ${q.value}`).toBe(true);
        const right = q.display ?? `$${String(q.value)}$`;
        expect(new Set(q.distractors).size, `${g.id} trùng nhiễu`).toBe(q.distractors.length);
        expect(q.distractors.length, g.id).toBeGreaterThanOrEqual(2);
        if (typeof q.value === 'number') for (const d of q.distractors) expect(num(d.replace(/\$/g, '')) !== q.value || d.includes('cm'), `${g.id}: nhiễu ${d} trùng đáp án ${q.value}`).toBe(true);
        else expect(q.distractors.includes(right), `${g.id}: nhiễu trùng đáp án`).toBe(false);
        expect(q.explanation.length).toBeGreaterThan(10);
      }
    }
  });

  it('tính lại đáp án từ đề: ƯCLN, BCNN, lũy thừa, La Mã, thứ tự phép tính, chia có dư, dấu hiệu chia hết, chu vi – diện tích', () => {
    let checked = 0;
    for (const g of GENERATORS) {
      for (let i = 0; i < 300; i++) {
        const q = g.make(makeRng(`v-${g.id}-${i}`));
        const p = q.prompt;
        let mm: RegExpExecArray | null;
        if ((mm = /\\text\{ƯCLN\}\(([\d,]+)\)/.exec(p)) && g.id !== 'b11-bai-toan') { const xs = mm[1].split(',').map(Number); expect(q.value).toBe(xs.reduce(gcd)); checked++; }
        else if ((mm = /\\text\{BCNN\}\(([\d,]+)\)/.exec(p))) { const xs = mm[1].split(',').map(Number); expect(q.value).toBe(xs.reduce(lcm)); checked++; }
        else if (g.id === 'b6-gia-tri' && (mm = /\$(\d+)\^\{(\d+)\}\$/.exec(p))) { expect(q.value).toBe(Number(mm[1]) ** Number(mm[2])); checked++; }
        else if (g.id === 'b2-la-ma-doc' && (mm = /\\mathrm\{([IVX]+)\}/.exec(p))) { expect(q.value).toBe(fromRoman(mm[1])); checked++; }
        else if (g.id === 'b2-la-ma-viet') { expect(fromRoman(String(q.value))).toBe(Number(/\$(\d+)\$/.exec(p)![1])); checked++; }
        else if (g.id.startsWith('b7-') && (mm = /biểu thức \$(.+)\$/.exec(p))) { expect(q.value).toBe(evalTex(mm[1])); checked++; }
        else if (g.id === 'b5-chia-du' && (mm = /chia \$(\d+)\$ cho \$(\d+)\$, (số dư|thương)/.exec(p))) { const a = +mm[1], b = +mm[2]; expect(q.value).toBe(mm[3] === 'số dư' ? a % b : Math.floor(a / b)); checked++; }
        else if (g.id === 'b9-dien' && (mm = /\\overline\{([\d*]+)\}\}\$ chia hết cho \$(\d)\$/.exec(p))) {
          const ok = [...Array(10).keys()].filter((d) => Number(mm![1].replace('*', String(d))) % Number(mm![2]) === 0);
          const want = p.includes('lớn nhất') ? ok[ok.length - 1] : p.includes('nhỏ nhất') ? ok[0] : (expect(ok).toHaveLength(1), ok[0]);
          expect(q.value).toBe(want); checked++;
        }
        else if (g.id === 'b10-chon') { const v = q.value as number; expect(isPrime(v)).toBe(p.includes('số nguyên tố')); for (const d of q.distractors) expect(isPrime(num(d.replace(/\$/g, '')))).toBe(!p.includes('số nguyên tố')); checked++; }
        else if (g.id === 'b20-vuong-chu-nhat') {
          const ns = [...p.matchAll(/\$(\d+)\$/g)].map((x) => +x[1]);
          const per = /chu vi/i.test(p);
          const v = ns.length === 1 ? (per ? 4 * ns[0] : ns[0] ** 2) : (per ? 2 * (ns[0] + ns[1]) : ns[0] * ns[1]);
          expect(q.value).toBe(v); checked++;
        }
      }
    }
    expect(checked).toBeGreaterThan(2500);
  });

  it('mỗi bài Học kì I (trừ ôn tập) có mẫu sinh câu hỏi ở mức Cơ bản – cả Chương III, V', () => {
    // Học liệu HK2 mới gồm kiến thức; bộ sinh trò chơi hiện được biên soạn cho HK1.
    const chapterIds = baseCurriculum.semesters.find((s) => s.id === 'hk1')!.chapterIds;
    const lessons = baseCurriculum.lessons.filter((l) => l.kind === 'lesson' && chapterIds.includes(l.chapterId)).map((l) => l.id);
    expect(lessons).toEqual(expect.arrayContaining(['t6-c3-b13', 't6-c3-b17', 't6-c5-b21', 't6-c5-b22']));
    for (const l of lessons) expect(GENERATORS.some((g) => g.lessonId === l && g.level === 'co-ban'), l).toBe(true);
  });
});

describe('Lưới ô vuông và mê cung', () => {
  it('đo diện tích, chu vi, lỗ thủng, hình chữ nhật', () => {
    const rect = [0, 1, 2, 8, 9, 10]; // 3 × 2 trên lưới 8 cột
    expect(measureCells(8, 6, rect)).toMatchObject({ area: 6, perimeter: 10, connected: true, holes: false, rect: true });
    const ring = [0, 1, 2, 8, 10, 16, 17, 18];
    expect(measureCells(8, 6, ring).holes).toBe(true);
    expect(measureCells(8, 6, [0, 2]).connected).toBe(false);
    expect(checkCells({ cols: 8, rows: 6, area: 6, perimeter: 10, rect: true }, rect).ok).toBe(true);
    expect(checkCells({ cols: 8, rows: 6, area: 6, perimeter: 14, rect: false }, [0, 1, 2, 3, 4, 5]).ok).toBe(true);
    expect(checkCells({ cols: 8, rows: 6, area: 6, perimeter: 14, rect: false }, rect).ok).toBe(false);
  });

  it('mê cung: đường đi duy nhất, ngã rẽ có cửa đúng là ô tiếp theo trên đường ra', () => {
    for (let i = 0; i < 50; i++) {
      const mz = generateMaze('mz' + i, 7, 6);
      expect(mz.junctions).toHaveLength(6);
      expect(mz.path[0]).toBe(0);
      expect(mz.path[mz.path.length - 1]).toBe(48);
      for (const j of mz.junctions) {
        expect(j.doors).toContain(j.next);
        expect(openNeighbors(7, mz.walls, j.cell)).toContain(j.next);
      }
    }
  });
});

describe('Ghép màn chơi cho từng trò chơi', () => {
  const bankAll = baseQuestions.filter((q) => q.status === 'published');
  const lessons = GENERATED_LESSONS;
  const pairs = DEFAULT_PAIRS.map((p) => ({ ...p, status: 'published' as const }));

  it('mọi trò chơi × bài × mức độ: đúng số vị trí, đáp án hợp lệ, chỉ dùng câu của bài đã chọn', () => {
    const failures: string[] = [];
    for (const gameId of GAMES) for (const l of lessons) for (const level of LEVELS) for (let s = 0; s < 6; s++) {
      const input = {
        gameId, level, lessonIds: [l], seed: `${gameId}-${l}-${level}-${s}`,
        bank: bankAll.filter((q) => gameBankFilter(q, [l])), generators: GENERATORS.filter((g) => g.lessonId === l),
        pairs: pairs.filter((p) => p.lessonId === l), words: DEFAULT_WORDS.filter((w) => w.lessonId === l), useGenerators: true,
      };
      let c;
      try { c = composeRun(input); } catch (e) {
        if (e instanceof ComposeError) { failures.push(`${gameId}/${l}/${level}`); continue; }
        throw e;
      }
      for (let slot = 0; slot < c.rules.slots; slot++) expect(c.items.some((it) => it.slot === slot), `${gameId} slot ${slot}`).toBe(true);
      for (const it of c.items) {
        expect(it.lessonId === l || it.lessonId === null || it.source.type === 'gen', `${gameId}: câu ngoài phạm vi ${it.lessonId}`).toBe(true);
        if (it.source.type === 'bank') expect(it.lessonId).toBe(l);
        if (it.kind === 'choice') {
          expect(it.choices!.length).toBeGreaterThanOrEqual(2);
          expect(new Set(it.choices).size, `${gameId} trùng phương án`).toBe(it.choices!.length);
          expect(it.answer as number).toBeGreaterThanOrEqual(0);
          expect(it.answer as number).toBeLessThan(it.choices!.length);
        }
      }
      if (c.board.type === 'maze') {
        for (const j of c.board.junctions) {
          const it = c.items.find((x) => x.slot === j.slot)!;
          expect(j.doors).toHaveLength(it.choices!.length);
          const mz = generateMaze(input.seed, c.board.size, c.board.junctions.length);
          const real = mz.junctions.find((x) => x.cell === j.cell)!;
          expect(j.doors[it.answer as number]).toBe(real.next);
        }
      }
      if (c.board.type === 'cipher') {
        // Luật mới: mỗi câu ↔ một chữ cái, không có bảng mã, không có câu phụ.
        expect(c.board.table).toBeUndefined();
        expect(c.board.wordSlots).toHaveLength(c.items.length);
        expect(c.items.every((it) => typeof it.reveal === 'string' && it.reveal.length === 1)).toBe(true);
      }
      if (gameId === 'ghep-doi') {
        for (const round of [1, 2, 3]) {
          const its = c.items.filter((x) => x.meta?.round === round);
          expect(new Set(its.map((x) => rightKey(x.choices![x.answer as number]))).size, 'hai thẻ phải cùng giá trị').toBe(its.length);
        }
      }
    }
    // Chỉ chấp nhận thiếu câu ở những tổ hợp có lí do (Kiến trúc sư chỉ dành cho hình học; bài 19 không có phép tính ở mức cơ bản…)
    // Kiến trúc sư nhí chỉ dành cho Chương IV (hình phẳng) – các bài khác không ghép được là đúng.
    if (process.env.SHOW_FAILURES) console.log('KHÔNG GHÉP ĐƯỢC:', failures.join(' '));
    const unexpected = failures.filter((f) => !(f.startsWith('kien-truc-su/') && !f.startsWith('kien-truc-su/t6-c4')));
    expect(unexpected, unexpected.join('\n')).toEqual([]);
  });

  it('cùng seed → cùng màn chơi (tái lập được để kiểm tra kết quả)', () => {
    const input = { gameId: 'me-cung' as const, level: 'van-dung' as const, lessonIds: ['t6-c2-b11'], seed: 'abc', bank: [], generators: GENERATORS.filter((g) => g.lessonId === 't6-c2-b11'), pairs: [], words: [], useGenerators: true };
    const a = composeRun(input), b = composeRun(input);
    expect(a.items.map((x) => [x.prompt, x.answer])).toEqual(b.items.map((x) => [x.prompt, x.answer]));
    expect(a.board).toEqual(b.board);
  });

  it('từ khóa mật mã chỉ gồm chữ cái, không quá 12 chữ', () => {
    for (const w of DEFAULT_WORDS) { const ls = wordLetters(w.word); expect(ls.length).toBeGreaterThan(1); expect(ls.length).toBeLessThanOrEqual(12); }
  });
});

describe('Luật chơi, điểm, huy hiệu (tính ở máy chủ)', () => {
  const rules = { lives: 3, retry: 'spare' as const, slots: 3 };
  it('thắng / thua / đang chơi', () => {
    const a = (slot: number, correct: boolean) => ({ itemId: 'x' + slot + correct, slot, response: 0, correct, at: '' });
    expect(evaluate(rules, [], [a(0, true), a(1, true)]).outcome).toBe('dang-choi');
    expect(evaluate(rules, [], [a(0, true), a(1, false), a(1, true), a(2, true)]).outcome).toBe('thang');
    expect(evaluate(rules, [], [a(0, false), a(0, false), a(0, false)]).outcome).toBe('thua');
    const race = { lives: null, retry: 'none' as const, slots: 4, stages: [{ from: 0, to: 2, minCorrect: 2 }, { from: 2, to: 4, minCorrect: 1 }] };
    expect(evaluate(race, [], [a(0, true), a(1, false)]).outcome).toBe('thua');
    expect(evaluate(race, [], [a(0, true), a(1, true), a(2, false), a(3, true)]).outcome).toBe('thang');
  });
  it('điểm không phụ thuộc thời gian; sửa sai vẫn có điểm', () => {
    const ev = { outcome: 'thang' as const, wrong: 1, livesLeft: 2, slotsDone: 3, correctSlots: 3, firstTry: 2, current: 3 };
    expect(computeRunPoints(ev, 'co-ban')).toBe(2 * 10 + 5 + 20);
  });
  it('huy hiệu Tiến bộ và Kiên trì so với chính em, không so với bạn khác', () => {
    const mk = (o: Partial<GameRun>): GameRun => ({ id: 'r', userId: 'u', gameId: 'me-cung', scope: { grade: 6, semesterId: null, chapterId: null, lessonIds: ['b'], level: 'co-ban', label: '' }, missionId: null, seed: '', rules, items: [], board: { type: 'none' }, answers: [], startedAt: '', finishedAt: '', deadlineAt: null, outcome: 'thua', points: 0, correct: 0, wrong: 0, slotsDone: 0, durationSec: 1, mistakes: [], badges: [], ...o });
    const ans = (c: boolean[]) => c.map((x, i) => ({ itemId: 'i' + i, slot: i, response: 0, correct: x, at: '' }));
    const prev = mk({ answers: ans([true, false, false, true]), outcome: 'thua' });
    const now = mk({ answers: ans([true, true, false, true]), outcome: 'thang', wrong: 1 });
    const ids = awardBadges(now, [prev]).map((b) => b.id);
    expect(ids).toContain('tien-bo');
    expect(ids).toContain('kien-tri');
    expect(ids).toContain('khoi-dau');
  });
});


describe('Bộ sinh câu hỏi Chương III, V – tính lại đáp án độc lập', () => {
  const AXES: Record<string, number> = { 'Hình thang cân': 1, 'Hình chữ nhật': 2, 'Hình thoi': 2, 'Tam giác đều': 3, 'Hình vuông': 4, 'Lục giác đều': 6, 'Hình bình hành': 0 };
  const NO_CENTER = ['Tam giác đều', 'Hình thang cân'];
  const num = (t: string) => Number(t.replace(/\\,/g, ''));
  it('số nguyên: cộng, trừ, nhân, chia, dấu ngoặc, tìm x, đếm, so sánh, số đối, nhiệt độ; đối xứng: số trục, tâm', () => {
    let checked = 0;
    for (const g of GENERATORS.filter((x) => /t6-c[35]/.test(x.lessonId))) {
      for (let i = 0; i < 300; i++) {
        const q = g.make(makeRng(`z-${g.id}-${i}`));
        const p = q.prompt;
        let mm: RegExpExecArray | null;
        if (['b14-cong', 'b14-tru', 'b16-nhan', 'b17-chia', 'b15-bo-ngoac', 'b15-hop-li', 'b14-hop-li', 'b16-hop-li'].includes(g.id)) {
          mm = /Tính(?: hợp lí:)? \$(.+)\$\.$/.exec(p)!;
          expect(q.value, p).toBe(evalTex(mm[1]));
          if (g.id === 'b17-chia') expect(Number.isInteger(evalTex(mm[1]))).toBe(true);
        } else if (g.id === 'b15-tim-x') {
          mm = /\$(\d+)-\(x-(\d+)\)=(-?\d+)\$/.exec(p)!;
          expect(+mm[1] - ((q.value as number) - +mm[2]), p).toBe(+mm[3]);
        } else if (g.id === 'b17-tim-x') {
          mm = /\$x(\\cdot|:)(\(?-?\d+\)?)=(-?\d+)\$/.exec(p)!;
          const b = evalTex(mm[2]);
          expect(mm[1] === ':' ? (q.value as number) / b : (q.value as number) * b, p).toBe(+mm[3]);
        } else if (g.id === 'b13-dem') {
          mm = /\$(-\d+)<x<(\d+)\$/.exec(p)!;
          let n = 0; for (let x = +mm[1] + 1; x < +mm[2]; x++) n++;
          expect(q.value, p).toBe(n);
        } else if (g.id === 'b13-nho-nhat') {
          const xs = [...p.matchAll(/\$(-?\d+)\$/g)].map((x) => +x[1]);
          expect(q.value, p).toBe(p.includes('lớn nhất') ? Math.max(...xs) : Math.min(...xs));
        } else if (g.id === 'b13-truc-so') {
          const k = +/khoảng \$(\d+)\$/.exec(p)![1];
          expect(q.value, p).toBe(p.includes('**trái**') ? -k : k);
        } else if (g.id === 'b14-so-doi') {
          expect(q.value, p).toBe(-num(/của \$(-?[\d\\,]+)\$/.exec(p)![1]));
        } else if (g.id === 'b14-nhiet-do') {
          mm = /là \$(-?\d+)\^\\circ\\mathrm\{C\}\$\. Đến trưa nhiệt độ (tăng thêm|giảm đi) \$(\d+)/.exec(p)!;
          expect(q.value, p).toBe(mm[2] === 'tăng thêm' ? +mm[1] + +mm[3] : +mm[1] - +mm[3]);
        } else if (g.id === 'b17-uoc') {
          const n = +/của \$(-?\d+)\$/.exec(p)![1];
          expect(n % (q.value as number) === 0, p).toBe(true);
          for (const d of q.distractors) expect(n % +d.replace(/\$/g, '') !== 0, d).toBe(true);
        } else if (g.id === 'b21-so-truc') {
          const name = Object.keys(AXES).find((k) => p.startsWith(k))!;
          expect(q.value, p).toBe(AXES[name]);
        } else if (g.id === 'b21-tong-truc') {
          const names = Object.keys(AXES).filter((k) => p.replace(/\([^)]*\)/g, '').includes(k.toLowerCase()));
          expect(names).toHaveLength(2);
          expect(q.value, p).toBe(AXES[names[0]] + AXES[names[1]]);
        } else if (g.id === 'b21-khong-truc') {
          expect(AXES[q.value as string]).toBe(0);
          for (const d of q.distractors) expect(AXES[d]).toBeGreaterThan(0);
        } else if (g.id === 'b21-nhieu-nhat') {
          expect(q.distractors.every((d) => AXES[d] < AXES[q.value as string])).toBe(true);
        } else if (g.id === 'b22-khong-tam') {
          expect(NO_CENTER).toContain(q.value);
          for (const d of q.distractors) expect(NO_CENTER).not.toContain(d);
        } else if (g.id === 'b22-ca-hai') {
          expect(NO_CENTER).not.toContain(q.value);
          expect(AXES[q.value as string] ?? 99).toBeGreaterThan(0);
        } else if (g.id === 'b22-do-dai') {
          const n = +/\$(\d+)\$ cm/.exec(p)?.[1]! || +/OA=(\d+)/.exec(p)![1];
          expect(q.value, p).toBe(p.includes('Đường chéo') ? 2 * +/OA=(\d+)/.exec(p)![1] : n / 2);
        } else continue;
        checked++;
      }
    }
    expect(checked).toBeGreaterThanOrEqual(300 * 20);
  });
});
