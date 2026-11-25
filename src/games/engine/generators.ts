// Bộ sinh câu hỏi theo từng bài Toán 6 (KNTT). Mỗi mẫu chỉ dùng kiến thức của bài đó và các bài trước.
// Đáp số do máy tính; phương án nhiễu được lọc để không trùng đáp án đúng.
// Giáo viên xem mẫu, tắt/bật từng mẫu trong Khu vực giáo viên → Trò chơi → Mẫu sinh câu hỏi.
import type { FigureSpec, GameLevel, ShapeName } from './types';
import type { Rng } from './rng';
import { divisors, factorize, factorTex, gcd, isPrime, lcm, m, mn, texNum, toRoman } from './mathutil';

export interface GenQ {
  prompt: string;
  value: number | string;
  /** Cách hiển thị đáp án đúng khi làm trắc nghiệm (mặc định: số dạng công thức). */
  display?: string;
  distractors: string[];
  /** true: có thể nhập số trực tiếp. */
  numeric: boolean;
  explanation: string;
  hint: string;
  figure?: FigureSpec;
  /** Dạng rút gọn cho Ghép đôi thần tốc. */
  /** key: nhóm khái niệm – mỗi vòng ghép đôi chỉ có một cặp cùng nhóm (tránh hai thẻ cùng đúng). */
  pair?: { left: string; right: string; leftFigure?: FigureSpec; key?: string };
}

export interface Generator {
  id: string;
  lessonId: string;
  level: GameLevel;
  skill: string;
  title: string;
  make(r: Rng): GenQ;
}

const L = {
  b1: 't6-c1-b1', b2: 't6-c1-b2', b3: 't6-c1-b3', b4: 't6-c1-b4', b5: 't6-c1-b5', b6: 't6-c1-b6', b7: 't6-c1-b7',
  b8: 't6-c2-b8', b9: 't6-c2-b9', b10: 't6-c2-b10', b11: 't6-c2-b11', b12: 't6-c2-b12',
  b13: 't6-c3-b13', b14: 't6-c3-b14', b15: 't6-c3-b15', b16: 't6-c3-b16', b17: 't6-c3-b17',
  b18: 't6-c4-b18', b19: 't6-c4-b19', b20: 't6-c4-b20',
  b21: 't6-c5-b21', b22: 't6-c5-b22',
} as const;

/** Phương án nhiễu dạng số: khác đáp án, không âm, không trùng nhau. */
function nearNums(r: Rng, v: number, extra: number[] = [], count = 3): string[] {
  const candidates = [...extra, ...r.shuffle([v + 1, v - 1, v + 2, v - 2, v + 10, v - 10, v * 2, v + 3])];
  const out: number[] = [];
  for (const x of candidates) {
    if (Number.isInteger(x) && x >= 0 && x !== v && !out.includes(x)) out.push(x);
    if (out.length === count) break;
  }
  let k = 4;
  while (out.length < count) { const x = v + k++; if (!out.includes(x)) out.push(x); }
  return out.map(mn);
}

function distinct(r: Rng, n: number, min: number, max: number, not: number[] = []): number[] {
  const out: number[] = [];
  let guard = 0;
  while (out.length < n && guard++ < 1000) {
    const x = r.int(min, max);
    if (!out.includes(x) && !not.includes(x)) out.push(x);
  }
  return out;
}

/** Viết phân tích thừa số; số nguyên tố thì ghi rõ. */
const ftx = (n: number) => (isPrime(n) ? `${m(String(n))} là số nguyên tố` : m(`${n}=${factorTex(factorize(n))}`));
const setTex = (xs: number[]) => `\\{${xs.map(texNum).join(';\\,')}\\}`;

/* ============================== Bài 1. Tập hợp ============================== */
const b1: Generator[] = [
  {
    id: 'b1-thuoc', lessonId: L.b1, level: 'co-ban', skill: 'Phần tử của tập hợp', title: 'Chọn số thuộc tập hợp',
    make(r) {
      const A = distinct(r, 5, 0, 20).sort((a, b) => a - b);
      const x = r.pick(A);
      const wrong = distinct(r, 3, 0, 20, A);
      return {
        prompt: `Cho ${m('A=' + setTex(A))}. Số nào **thuộc** tập hợp ${m('A')}?`,
        value: x, numeric: false, distractors: wrong.map(mn),
        explanation: `${m(`${x}\\in A`)} vì ${m(String(x))} được liệt kê trong ${m('A')}. Các số còn lại không có trong ${m('A')}.`,
        hint: 'Số thuộc A phải có mặt trong danh sách các phần tử giữa hai dấu ngoặc nhọn.',
      };
    },
  },
  {
    id: 'b1-dem-nho-hon', lessonId: L.b1, level: 'co-ban', skill: 'Số phần tử của tập hợp', title: 'Đếm phần tử {x ∈ ℕ | x < n}',
    make(r) {
      const n = r.int(3, 25);
      if (r.chance(0.4)) return {
        prompt: `Tập hợp ${m(`A=\\{x\\in\\mathbb N^*\\mid x\\le ${n}\\}`)} có bao nhiêu phần tử?`,
        value: n, numeric: true, distractors: nearNums(r, n, [n + 1, n - 1]),
        explanation: `${m(`A=\\{1;2;\\dots;${n}\\}`)} gồm ${m(String(n))} phần tử (${m('\\mathbb N^*')} không chứa số ${m('0')}).`,
        hint: 'ℕ* là tập hợp các số tự nhiên khác 0.',
        pair: { left: m(`\\{x\\in\\mathbb N^*\\mid x\\le ${n}\\}`), right: `${n} phần tử` },
      };
      return {
        prompt: `Tập hợp ${m(`A=\\{x\\in\\mathbb N\\mid x<${n}\\}`)} có bao nhiêu phần tử?`,
        value: n, numeric: true, distractors: nearNums(r, n, [n - 1, n + 1]),
        explanation: `${m(`A=\\{0;1;\\dots;${n - 1}\\}`)} gồm ${m(String(n))} phần tử (nhớ tính cả số ${m('0')} vì ${m('0\\in\\mathbb N')}).`,
        hint: 'Liệt kê các phần tử, bắt đầu từ 0.',
        pair: { left: m(`\\{x\\in\\mathbb N\\mid x<${n}\\}`), right: `${n} phần tử` },
      };
    },
  },
  {
    id: 'b1-dem-khoang', lessonId: L.b1, level: 'van-dung', skill: 'Số phần tử của tập hợp', title: 'Đếm phần tử theo điều kiện kẹp',
    make(r) {
      const a = r.int(2, 12);
      const b = a + r.int(4, 11);
      const form = r.int(0, 2);
      const cond = form === 0 ? `${a}<x<${b}` : form === 1 ? `${a}\\le x\\le ${b}` : `${a}\\le x<${b}`;
      const els: number[] = [];
      for (let x = 0; x <= b + 1; x++) if (form === 0 ? a < x && x < b : form === 1 ? a <= x && x <= b : a <= x && x < b) els.push(x);
      const v = els.length;
      return {
        prompt: `Tập hợp ${m(`B=\\{x\\in\\mathbb N\\mid ${cond}\\}`)} có bao nhiêu phần tử?`,
        value: v, numeric: true, distractors: nearNums(r, v, [v + 1, v - 1, v + 2]),
        explanation: `${m(`B=\\{${els.length <= 6 ? els.join(';') : `${els[0]};${els[1]};\\dots;${els[els.length - 1]}`}\\}`)} có ${m(String(v))} phần tử. Chú ý dấu ${m('<')} không lấy hai đầu, dấu ${m('\\le')} có lấy.`,
        hint: 'Viết phần tử nhỏ nhất và lớn nhất của B rồi đếm.',
        pair: { left: m(`\\{x\\in\\mathbb N\\mid ${cond}\\}`), right: `${v} phần tử` },
      };
    },
  },
  {
    id: 'b1-dem-chan-le', lessonId: L.b1, level: 'thu-thach', skill: 'Số phần tử của tập hợp', title: 'Đếm số chẵn/lẻ trong khoảng',
    make(r) {
      const even = r.chance(0.5);
      const a = r.int(5, 20);
      const b = a + r.int(12, 30);
      const els: number[] = [];
      for (let x = a + 1; x < b; x++) if ((x % 2 === 0) === even) els.push(x);
      const v = els.length;
      return {
        prompt: `Có bao nhiêu số tự nhiên **${even ? 'chẵn' : 'lẻ'}** lớn hơn ${m(String(a))} và nhỏ hơn ${m(String(b))}?`,
        value: v, numeric: true, distractors: nearNums(r, v, [v + 1, v - 1, b - a - 1]),
        explanation: `Các số đó là ${m(`${els[0]};\\,${els[1]};\\,\\dots;\\,${els[els.length - 1]}`)}. Hai số liên tiếp cách nhau ${m('2')} nên có ${m(`(${els[els.length - 1]}-${els[0]}):2+1=${v}`)} số.`,
        hint: 'Tìm số đầu, số cuối; các số cách đều 2 đơn vị.',
        pair: { left: `Số ${even ? 'chẵn' : 'lẻ'} lớn hơn ${m(String(a))}, nhỏ hơn ${m(String(b))}`, right: `${v} số` },
      };
    },
  },
];

/* ============================== Bài 2. Cách ghi số tự nhiên ============================== */
const b2: Generator[] = [
  {
    id: 'b2-la-ma-doc', lessonId: L.b2, level: 'co-ban', skill: 'Số La Mã', title: 'Đọc số La Mã (1–30)',
    make(r) {
      const n = r.int(4, 30);
      const s = toRoman(n);
      return {
        prompt: `Số La Mã ${m(`\\mathrm{${s}}`)} có giá trị là bao nhiêu?`,
        value: n, numeric: true, distractors: nearNums(r, n, [n + 2, n - 2, n + 10].filter((x) => x <= 30)),
        explanation: `${m(`\\mathrm{${s}}`)} ${explainRoman(s)} ${m(`=${n}`)}.`,
        hint: 'I = 1, V = 5, X = 10; IV = 4, IX = 9 (chữ nhỏ đứng trước chữ lớn là phép trừ).',
        pair: { left: m(`\\mathrm{${s}}`), right: m(String(n)) },
      };
    },
  },
  {
    id: 'b2-la-ma-viet', lessonId: L.b2, level: 'co-ban', skill: 'Số La Mã', title: 'Viết số bằng số La Mã',
    make(r) {
      const n = r.int(4, 29);
      const others = r.shuffle([n - 1, n + 1, n - 2, n + 2, n + 10, n - 10].filter((x) => x >= 1 && x <= 30 && x !== n)).slice(0, 3);
      return {
        prompt: `Số ${m(String(n))} viết bằng số La Mã là`,
        value: toRoman(n), display: m(`\\mathrm{${toRoman(n)}}`), numeric: false,
        distractors: others.map((x) => m(`\\mathrm{${toRoman(x)}}`)),
        explanation: `${m(String(n))} ${m('=')} ${romanParts(n)} nên viết là ${m(`\\mathrm{${toRoman(n)}}`)}.`,
        hint: 'Tách số thành chục và đơn vị: mỗi chục là X.',
      };
    },
  },
  {
    id: 'b2-gia-tri-chu-so', lessonId: L.b2, level: 'van-dung', skill: 'Giá trị chữ số', title: 'Giá trị của một chữ số',
    make(r) {
      const digits = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6);
      const N = Number(digits.join(''));
      const pos = r.int(1, 5); // 0 = hàng đơn vị
      const d = digits[digits.length - 1 - pos];
      const v = d * 10 ** pos;
      const names = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn'];
      return {
        prompt: `Trong số ${mn(N)}, chữ số ${m(String(d))} có giá trị là bao nhiêu?`,
        value: v, numeric: true, distractors: nearNums(r, v, [d, d * 10 ** (pos - 1), d * 10 ** (pos + 1)]),
        explanation: `Chữ số ${m(String(d))} ở hàng ${names[pos]} nên có giá trị ${m(`${d}\\cdot ${texNum(10 ** pos)}=${texNum(v)}`)}.`,
        hint: 'Xác định chữ số đó nằm ở hàng nào (đếm từ phải sang trái).',
      };
    },
  },
  {
    id: 'b2-khac-nhau', lessonId: L.b2, level: 'thu-thach', skill: 'Cấu tạo số', title: 'Số lớn nhất/nhỏ nhất có các chữ số khác nhau',
    make(r) {
      const k = r.int(3, 5);
      const largest = r.chance(0.5);
      const v = largest ? Number('9876543210'.slice(0, k)) : Number(('10' + '23456789').slice(0, k));
      const near = largest ? [Number('9'.repeat(k)), v - 9, Number('9876543210'.slice(0, k - 1) + '0')] : [10 ** (k - 1), v + 1, Number('1' + '0'.repeat(k - 2) + '1')];
      return {
        prompt: `Số tự nhiên **${largest ? 'lớn nhất' : 'nhỏ nhất'}** có ${m(String(k))} chữ số **khác nhau** là`,
        value: v, numeric: true, distractors: nearNums(r, v, near),
        explanation: largest
          ? `Chọn chữ số lớn nhất cho từng hàng từ trái sang phải, không lặp lại: ${mn(v)}.`
          : `Chữ số đầu nhỏ nhất khác ${m('0')} là ${m('1')}; các hàng sau lần lượt dùng ${m('0;2;3;\\dots')} không lặp lại: ${mn(v)}.`,
        hint: largest ? 'Ưu tiên chữ số lớn ở hàng cao.' : 'Chữ số đầu tiên không được là 0.',
      };
    },
  },
];

function explainRoman(s: string): string {
  const parts = s.match(/IX|IV|X|V|I/g) ?? [];
  const val: Record<string, number> = { X: 10, IX: 9, V: 5, IV: 4, I: 1 };
  return `${m('=')} ${parts.map((p) => m(`\\mathrm{${p}}`)).join(' + ')} ${m('=')} ${parts.map((p) => m(String(val[p]))).join(' + ')}`;
}
function romanParts(n: number): string {
  const tens = Math.floor(n / 10);
  const u = n % 10;
  const p: string[] = [];
  for (let i = 0; i < tens; i++) p.push('10');
  if (u) p.push(String(u));
  return m(p.join('+'));
}

/* ============================== Bài 3. Thứ tự trong tập hợp số tự nhiên ============================== */
const b3: Generator[] = [
  {
    id: 'b3-lien-ke', lessonId: L.b3, level: 'co-ban', skill: 'Số liền trước, liền sau', title: 'Số liền trước / liền sau',
    make(r) {
      const base = r.pick([9, 99, 999, 9999, 99999]);
      const N = r.chance(0.5) ? (r.int(1, 8) * (base + 1)) - (r.chance(0.5) ? 1 : 0) : r.int(1000, 99999);
      const after = r.chance(0.5);
      const v = after ? N + 1 : N - 1;
      return {
        prompt: `Số **liền ${after ? 'sau' : 'trước'}** của ${mn(N)} là`,
        value: v, numeric: true, distractors: nearNums(r, v, [after ? N - 1 : N + 1, N, v + 10]),
        explanation: `Số liền ${after ? 'sau' : 'trước'} của ${m('a')} là ${m(after ? 'a+1' : 'a-1')}: ${m(`${texNum(N)}${after ? '+' : '-'}1=${texNum(v)}`)}.`,
        hint: after ? 'Cộng thêm 1.' : 'Bớt đi 1.',
        pair: { left: `Liền ${after ? 'sau' : 'trước'} ${mn(N)}`, right: mn(v) },
      };
    },
  },
  {
    id: 'b3-lon-nhat', lessonId: L.b3, level: 'co-ban', skill: 'So sánh số tự nhiên', title: 'Chọn số lớn nhất / nhỏ nhất',
    make(r) {
      const ds = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
      const perms = r.shuffle([[0, 1, 2, 3], [0, 2, 1, 3], [1, 0, 2, 3], [0, 1, 3, 2], [2, 0, 1, 3], [0, 3, 1, 2]]).slice(0, 4);
      const nums = perms.map((p) => Number(p.map((i) => ds[i]).join('')));
      const big = r.chance(0.5);
      const v = big ? Math.max(...nums) : Math.min(...nums);
      return {
        prompt: `Trong các số ${nums.map(mn).join('; ')}, số **${big ? 'lớn nhất' : 'nhỏ nhất'}** là`,
        value: v, numeric: false, distractors: nums.filter((x) => x !== v).map(mn),
        explanation: `So sánh từng hàng từ trái sang phải: chữ số đầu tiên khác nhau quyết định số nào lớn hơn. Số ${big ? 'lớn' : 'nhỏ'} nhất là ${mn(v)}.`,
        hint: 'Các số cùng số chữ số: so sánh từ hàng cao nhất.',
      };
    },
  },
  {
    id: 'b3-dem', lessonId: L.b3, level: 'van-dung', skill: 'Thứ tự số tự nhiên', title: 'Đếm số tự nhiên trong khoảng',
    make(r) {
      const a = r.int(10, 60);
      const b = a + r.int(5, 25);
      const v = b - a;
      return {
        prompt: `Có bao nhiêu số tự nhiên ${m('x')} thỏa mãn ${m(`${a}\\le x<${b}`)}?`,
        value: v, numeric: true, distractors: nearNums(r, v, [v + 1, v - 1]),
        explanation: `${m('x\\in\\{' + a + ';' + (a + 1) + ';\\dots;' + (b - 1) + '\\}')}: có ${m(`${b - 1}-${a}+1=${v}`)} số.`,
        hint: 'Có lấy số nhỏ nhất (dấu ≤), không lấy số lớn nhất (dấu <).',
      };
    },
  },
  {
    id: 'b3-dem-chan', lessonId: L.b3, level: 'thu-thach', skill: 'Thứ tự số tự nhiên', title: 'Số tự nhiên chẵn/lẻ thỏa điều kiện',
    make(r) {
      const a = r.int(100, 300);
      const b = a + r.int(9, 25);
      const even = r.chance(0.5);
      let v = 0;
      for (let x = a + 1; x < b; x++) if ((x % 2 === 0) === even) v++;
      return {
        prompt: `Có bao nhiêu số tự nhiên ${even ? 'chẵn' : 'lẻ'} ${m('x')} thỏa mãn ${m(`${a}<x<${b}`)}?`,
        value: v, numeric: true, distractors: nearNums(r, v, [v + 1, v - 1, b - a - 1]),
        explanation: `Các số tự nhiên lớn hơn ${m(String(a))} và nhỏ hơn ${m(String(b))} là từ ${m(String(a + 1))} đến ${m(String(b - 1))}; trong đó có ${m(String(v))} số ${even ? 'chẵn' : 'lẻ'}.`,
        hint: 'Liệt kê số đầu và số cuối thỏa mãn rồi đếm cách 2.',
      };
    },
  },
];

/* ============================== Bài 4. Phép cộng và phép trừ ============================== */
const b4: Generator[] = [
  {
    id: 'b4-cong-tru', lessonId: L.b4, level: 'co-ban', skill: 'Cộng, trừ số tự nhiên', title: 'Tính tổng / hiệu',
    make(r) {
      const a = r.int(120, 4999);
      const b = r.int(60, 2999);
      const plus = r.chance(0.5) || a <= b;
      const v = plus ? a + b : a - b;
      return {
        prompt: `Tính ${m(`${texNum(a)}${plus ? '+' : '-'}${texNum(b)}`)}`,
        value: v, numeric: true, distractors: nearNums(r, v, [v + 10, v - 10, v + 100]),
        explanation: `Đặt tính rồi ${plus ? 'cộng' : 'trừ'} từ hàng đơn vị: ${m(`${texNum(a)}${plus ? '+' : '-'}${texNum(b)}=${texNum(v)}`)}.`,
        hint: 'Nhớ sang hàng bên trái khi tổng một hàng vượt quá 9 (hoặc mượn khi trừ).',
        pair: { left: m(`${texNum(a)}${plus ? '+' : '-'}${texNum(b)}`), right: mn(v) },
      };
    },
  },
  {
    id: 'b4-tim-x', lessonId: L.b4, level: 'van-dung', skill: 'Tìm số chưa biết', title: 'Tìm x trong phép cộng, trừ',
    make(r) {
      const form = r.int(0, 2);
      const a = r.int(15, 250);
      const x = r.int(10, 300);
      const ask = (eq: string, v: number, why: string, hint: string, extra: number[]): GenQ => ({
        prompt: `Tìm số tự nhiên ${m('x')}, biết ${m(eq)}`, value: v, numeric: true, distractors: nearNums(r, v, extra),
        explanation: why, hint, pair: { left: m(eq), right: m(`x=${v}`) },
      });
      if (form === 0) return ask(`x+${a}=${a + x}`, x, `${m(`x=${a + x}-${a}=${x}`)} (số hạng chưa biết = tổng − số hạng đã biết).`, 'Số hạng chưa biết bằng tổng trừ đi số hạng đã biết.', [2 * a + x, x + 10]);
      if (form === 1) return ask(`x-${a}=${x}`, x + a, `${m(`x=${x}+${a}=${x + a}`)} (số bị trừ = hiệu + số trừ).`, 'Số bị trừ bằng hiệu cộng với số trừ.', [Math.abs(x - a), x + a + 10, x]);
      return ask(`${a + x}-x=${a}`, x, `${m(`x=${a + x}-${a}=${x}`)} (số trừ = số bị trừ − hiệu).`, 'Số trừ bằng số bị trừ trừ đi hiệu.', [2 * a + x, x + 10]);
    },
  },
  {
    id: 'b4-tinh-nhanh', lessonId: L.b4, level: 'thu-thach', skill: 'Tính nhanh', title: 'Tính nhanh bằng tính chất kết hợp',
    make(r) {
      const h = r.pick([100, 200, 300, 500]);
      const a = r.int(11, h - 11);
      const c = h - a;
      const b = r.int(101, 899);
      const v = a + b + c;
      return {
        prompt: `Tính nhanh ${m(`${a}+${b}+${c}`)}`,
        value: v, numeric: true, distractors: nearNums(r, v, [v + 100, v - 100, v + 10]),
        explanation: `${m(`${a}+${b}+${c}=(${a}+${c})+${b}=${h}+${b}=${texNum(v)}`)} (giao hoán và kết hợp).`,
        hint: `Tìm hai số có tổng tròn trăm.`,
      };
    },
  },
];

/* ============================== Bài 5. Phép nhân và phép chia ============================== */
const b5: Generator[] = [
  {
    id: 'b5-nhan-chia', lessonId: L.b5, level: 'co-ban', skill: 'Nhân, chia số tự nhiên', title: 'Tính tích / thương',
    make(r) {
      const a = r.int(12, 99);
      const b = r.int(3, 25);
      if (r.chance(0.5)) {
        const v = a * b;
        return {
          prompt: `Tính ${m(`${a}\\cdot ${b}`)}`, value: v, numeric: true, distractors: nearNums(r, v, [v + a, v - b, a + b]),
          explanation: `${m(`${a}\\cdot ${b}=${texNum(v)}`)}.`, hint: 'Đặt tính nhân.', pair: { left: m(`${a}\\cdot ${b}`), right: mn(v) },
        };
      }
      const p = a * b;
      return {
        prompt: `Tính ${m(`${texNum(p)}:${b}`)}`, value: a, numeric: true, distractors: nearNums(r, a, [a + 1, a - 1, b]),
        explanation: `${m(`${texNum(p)}:${b}=${a}`)} vì ${m(`${a}\\cdot ${b}=${texNum(p)}`)}.`, hint: 'Thử lại bằng phép nhân.',
        pair: { left: m(`${texNum(p)}:${b}`), right: m(String(a)) },
      };
    },
  },
  {
    id: 'b5-chia-du', lessonId: L.b5, level: 'van-dung', skill: 'Phép chia có dư', title: 'Thương và số dư',
    make(r) {
      const b = r.int(4, 15);
      const q = r.int(5, 40);
      const rem = r.int(1, b - 1);
      const a = b * q + rem;
      const askRem = r.chance(0.5);
      const v = askRem ? rem : q;
      return {
        prompt: `Trong phép chia ${m(String(a))} cho ${m(String(b))}, ${askRem ? 'số dư' : 'thương'} là`,
        value: v, numeric: true, distractors: nearNums(r, v, askRem ? [q, rem + 1, b] : [rem, q + 1, q - 1]),
        explanation: `${m(`${a}=${b}\\cdot ${q}+${rem}`)} với ${m(`0<${rem}<${b}`)}, nên thương là ${m(String(q))}, số dư là ${m(String(rem))}.`,
        hint: 'Số dư luôn nhỏ hơn số chia.',
      };
    },
  },
  {
    id: 'b5-tim-x', lessonId: L.b5, level: 'van-dung', skill: 'Tìm số chưa biết', title: 'Tìm x trong phép nhân, chia',
    make(r) {
      const a = r.int(3, 15);
      const x = r.int(4, 60);
      if (r.chance(0.5)) {
        const eq = `${a}\\cdot x=${a * x}`;
        return {
          prompt: `Tìm số tự nhiên ${m('x')}, biết ${m(eq)}`, value: x, numeric: true, distractors: nearNums(r, x, [a * x - a, x + a]),
          explanation: `${m(`x=${a * x}:${a}=${x}`)} (thừa số chưa biết = tích : thừa số đã biết).`, hint: 'Lấy tích chia cho thừa số đã biết.',
          pair: { left: m(eq), right: m(`x=${x}`) },
        };
      }
      const eq = `x:${a}=${x}`;
      return {
        prompt: `Tìm số tự nhiên ${m('x')}, biết ${m(eq)}`, value: a * x, numeric: true, distractors: nearNums(r, a * x, [x, a + x, a * x + a]),
        explanation: `${m(`x=${x}\\cdot ${a}=${a * x}`)} (số bị chia = thương · số chia).`, hint: 'Số bị chia bằng thương nhân số chia.',
        pair: { left: m(eq), right: m(`x=${a * x}`) },
      };
    },
  },
  {
    id: 'b5-bqr', lessonId: L.b5, level: 'thu-thach', skill: 'Phép chia có dư', title: 'Tìm số bị chia từ thương và số dư',
    make(r) {
      const b = r.int(6, 20);
      const q = r.int(7, 35);
      const rem = r.int(1, b - 1);
      const v = b * q + rem;
      return {
        prompt: `Một số tự nhiên chia cho ${m(String(b))} được thương là ${m(String(q))} và số dư là ${m(String(rem))}. Số đó là`,
        value: v, numeric: true, distractors: nearNums(r, v, [b * q, b * q - rem, q * rem + b]),
        explanation: `Số bị chia ${m(`=\\text{số chia}\\cdot\\text{thương}+\\text{số dư}=${b}\\cdot ${q}+${rem}=${v}`)}.`,
        hint: 'a = b · q + r.',
      };
    },
  },
];

/* ============================== Bài 6. Lũy thừa ============================== */
const b6: Generator[] = [
  {
    id: 'b6-gia-tri', lessonId: L.b6, level: 'co-ban', skill: 'Giá trị lũy thừa', title: 'Tính giá trị lũy thừa',
    make(r) {
      const [a, n] = r.pick([[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2], [5, 3], [6, 2], [7, 2], [8, 2], [9, 2], [10, 3], [10, 4]]);
      const v = a ** n;
      return {
        prompt: `Giá trị của ${m(`${a}^{${n}}`)} là`,
        value: v, numeric: true, distractors: nearNums(r, v, [a * n, a ** (n - 1), a ** (n + 1)].filter((x) => x !== v)),
        explanation: `${m(`${a}^{${n}}=${Array(n).fill(a).join('\\cdot ')}=${texNum(v)}`)} (tích của ${n} thừa số ${a}, không phải ${m(`${a}\\cdot ${n}`)}).`,
        hint: 'Lũy thừa là phép nhân lặp lại.',
        pair: { left: m(`${a}^{${n}}`), right: mn(v) },
      };
    },
  },
  {
    id: 'b6-cung-co-so', lessonId: L.b6, level: 'van-dung', skill: 'Nhân, chia lũy thừa cùng cơ số', title: 'Nhân / chia hai lũy thừa cùng cơ số',
    make(r) {
      const a = r.pick([2, 3, 5, 7, 10]);
      const p = r.int(3, 9);
      const mult = r.chance(0.5);
      const q = r.int(2, mult ? p - 1 : p - 2);
      const e = mult ? p + q : p - q;
      const expr = mult ? `${a}^{${p}}\\cdot ${a}^{${q}}` : `${a}^{${p}}:${a}^{${q}}`;
      const wrongE = mult ? [p * q, p - q] : [p + q, Math.max(1, Math.round(p / q))];
      const wrong = [...new Set([...wrongE.filter((x) => x !== e).map((x) => `${a}^{${x}}`), `${a * a}^{${e}}`])].slice(0, 3);
      return {
        prompt: `Viết ${m(expr)} dưới dạng một lũy thừa`,
        value: `${a}^{${e}}`, display: m(`${a}^{${e}}`), numeric: false, distractors: wrong.map(m),
        explanation: mult
          ? `${m(`a^m\\cdot a^n=a^{m+n}`)}: ${m(`${expr}=${a}^{${p}+${q}}=${a}^{${e}}`)}.`
          : `${m(`a^m:a^n=a^{m-n}`)} (${m('a\\ne 0,\\ m\\ge n')}): ${m(`${expr}=${a}^{${p}-${q}}=${a}^{${e}}`)}.`,
        hint: mult ? 'Giữ nguyên cơ số, cộng các số mũ.' : 'Giữ nguyên cơ số, trừ các số mũ.',
        pair: { left: m(expr), right: m(`${a}^{${e}}`) },
      };
    },
  },
  {
    id: 'b6-tim-n', lessonId: L.b6, level: 'thu-thach', skill: 'Giá trị lũy thừa', title: 'Tìm số mũ / cơ số',
    make(r) {
      if (r.chance(0.5)) {
        const [a, n] = r.pick([[2, 4], [2, 5], [2, 6], [2, 7], [3, 3], [3, 4], [5, 3], [10, 4]]);
        const v = a ** n;
        return {
          prompt: `Tìm số tự nhiên ${m('n')}, biết ${m(`${a}^{n}=${texNum(v)}`)}`,
          value: n, numeric: true, distractors: nearNums(r, n, [n + 1, n - 1, Math.round(v / a)].filter((x) => x !== n)),
          explanation: `${m(`${texNum(v)}=${a}^{${n}}`)} nên ${m(`n=${n}`)}.`, hint: `Nhân ${a} liên tiếp đến khi được ${v}.`,
        };
      }
      const b = r.int(4, 15);
      return {
        prompt: `Tìm số tự nhiên ${m('x')}, biết ${m(`x^{2}=${b * b}`)}`,
        value: b, numeric: true, distractors: nearNums(r, b, [Math.round((b * b) / 2), b + 1, b - 1]),
        explanation: `${m(`${b}^{2}=${b}\\cdot ${b}=${b * b}`)} nên ${m(`x=${b}`)}.`, hint: 'Tìm số nhân với chính nó.',
        pair: { left: m(`x^{2}=${b * b}`), right: m(`x=${b}`) },
      };
    },
  },
];

/* ============================== Bài 7. Thứ tự thực hiện các phép tính ============================== */
interface Expr { tex: string; steps: string[]; v: number }
function expr7(r: Rng, level: GameLevel): Expr {
  const t = level === 'co-ban' ? r.int(0, 2) : level === 'van-dung' ? r.int(3, 5) : r.int(6, 7);
  if (t === 0) { const a = r.int(5, 60), b = r.int(2, 9), c = r.int(2, 12); return { tex: `${a}+${b}\\cdot ${c}`, steps: [`${a}+${b * c}`], v: a + b * c }; }
  if (t === 1) { const b = r.int(3, 12), c = r.int(2, 9), a = r.int(1, b * c); return { tex: `${b}\\cdot ${c}-${a}`, steps: [`${b * c}-${a}`], v: b * c - a }; }
  if (t === 2) { const a = r.int(2, 20), b = r.int(2, 20), c = r.int(2, 6); return { tex: `(${a}+${b})\\cdot ${c}`, steps: [`${a + b}\\cdot ${c}`], v: (a + b) * c }; }
  if (t === 3) { const c = r.int(2, 9), q = r.int(2, 12), b = c * q, a = q + r.int(0, 80); return { tex: `${a}-${b}:${c}`, steps: [`${a}-${q}`], v: a - q }; }
  if (t === 4) { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9); return { tex: `${a}^{2}+${b}\\cdot ${c}`, steps: [`${a * a}+${b}\\cdot ${c}`, `${a * a}+${b * c}`], v: a * a + b * c }; }
  if (t === 5) { const b = r.int(2, 30), a = b + r.int(2, 20), c = r.int(2, 9); return { tex: `${c}\\cdot(${a}-${b})`, steps: [`${c}\\cdot ${a - b}`], v: c * (a - b) }; }
  if (t === 6) {
    const c = r.int(2, 15), d = r.int(2, 15), b = c + d + r.int(1, 20), a = r.int(2, 9);
    return { tex: `${a}\\cdot[${b}-(${c}+${d})]`, steps: [`${a}\\cdot[${b}-${c + d}]`, `${a}\\cdot ${b - c - d}`], v: a * (b - c - d) };
  }
  const a = r.int(2, 6), b = r.int(2, 9), d = r.int(2, 6), q = r.int(1, 10), c = d * q;
  const v = a * a * a * b - q;
  return { tex: `${a}^{3}\\cdot ${b}-${c}:${d}`, steps: [`${a ** 3}\\cdot ${b}-${c}:${d}`, `${a ** 3 * b}-${q}`], v };
}
const b7: Generator[] = (['co-ban', 'van-dung', 'thu-thach'] as GameLevel[]).map((level) => ({
  id: `b7-bieu-thuc-${level}`, lessonId: L.b7, level, skill: 'Thứ tự thực hiện phép tính',
  title: level === 'co-ban' ? 'Biểu thức có nhân/chia và cộng/trừ' : level === 'van-dung' ? 'Biểu thức có lũy thừa, ngoặc tròn' : 'Biểu thức có ngoặc vuông, lũy thừa',
  make(r: Rng): GenQ {
    const e = expr7(r, level);
    const wrongLeft = level === 'co-ban' ? evalLeftToRight(e.tex) : null;
    return {
      prompt: `Tính giá trị biểu thức ${m(e.tex)}`,
      value: e.v, numeric: true, distractors: nearNums(r, e.v, [wrongLeft ?? e.v + 10, e.v + 1, e.v - 1].filter((x) => x !== e.v && x >= 0)),
      explanation: `${m(`${e.tex}=${[...e.steps, texNum(e.v)].join('=')}`)}. Thứ tự: ngoặc → lũy thừa → nhân, chia → cộng, trừ.`,
      hint: 'Trong ngoặc trước; lũy thừa trước nhân chia; nhân chia trước cộng trừ.',
      pair: level === 'co-ban' ? { left: m(e.tex), right: mn(e.v) } : undefined,
    };
  },
}));
/** Kết quả nếu tính sai thứ tự (từ trái sang phải) – dùng làm phương án nhiễu cho dạng a+b·c. */
function evalLeftToRight(tex: string): number | null {
  const mt = /^(\d+)\+(\d+)\\cdot (\d+)$/.exec(tex);
  return mt ? (Number(mt[1]) + Number(mt[2])) * Number(mt[3]) : null;
}

/* ============================== Bài 8. Quan hệ chia hết ============================== */
const b8: Generator[] = [
  {
    id: 'b8-uoc', lessonId: L.b8, level: 'co-ban', skill: 'Ước và bội', title: 'Chọn ước của một số',
    make(r) {
      const n = r.pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 54, 56, 60]);
      const ds = divisors(n).filter((d) => d > 1 && d < n);
      const d = r.pick(ds);
      const non: number[] = [];
      for (const x of r.shuffle([...Array(n - 2)].map((_, i) => i + 2))) { if (n % x !== 0 && non.length < 3) non.push(x); }
      return {
        prompt: `Số nào là **ước** của ${m(String(n))}?`,
        value: d, numeric: false, distractors: non.map(mn),
        explanation: `${m(`${n}:${d}=${n / d}`)} nên ${m(`${d}\\in\\text{Ư}(${n})`)}. Các số còn lại chia ${m(String(n))} đều có dư.`,
        hint: `Thử chia ${n} cho từng số.`,
        pair: { left: m(`\\text{Ư}(${n})`), right: m(`\\{${divisors(n).join(';')}\\}`) },
      };
    },
  },
  {
    id: 'b8-boi-lon-hon', lessonId: L.b8, level: 'co-ban', skill: 'Ước và bội', title: 'Bội nhỏ nhất lớn hơn một số / ước lớn nhất',
    make(r) {
      if (r.chance(0.5)) {
        const k = r.int(3, 15);
        const a = r.int(k + 1, 9 * k);
        const v = (Math.floor(a / k) + 1) * k;
        return {
          prompt: `Bội nhỏ nhất của ${m(String(k))} mà lớn hơn ${m(String(a))} là`, value: v, numeric: true, distractors: nearNums(r, v, [v - k, v + k, a + 1]),
          explanation: `Các bội của ${m(String(k))} là ${m(`0;${k};${2 * k};\\dots`)}; số đầu tiên lớn hơn ${m(String(a))} là ${m(`${v / k}\\cdot ${k}=${v}`)}.`,
          hint: `Đếm thêm ${k} cho tới khi vượt quá ${a}.`, pair: { left: `Bội nhỏ nhất của ${m(String(k))} lớn hơn ${m(String(a))}`, right: m(String(v)) },
        };
      }
      const n = r.pick([18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 64, 70, 72, 75, 80, 84, 90, 96]);
      const ds = divisors(n);
      const v = ds[ds.length - 2];
      return {
        prompt: `Ước lớn nhất của ${m(String(n))} mà khác ${m(String(n))} là`, value: v, numeric: true, distractors: nearNums(r, v, [ds[ds.length - 3], n / 2 + 1, v + 1].filter((x) => x !== v)),
        explanation: `${m(`\\text{Ư}(${n})=\\{${ds.join(';')}\\}`)}; ước lớn nhất khác ${n} là ${m(String(v))}.`,
        hint: 'Chia cho ước nhỏ nhất lớn hơn 1.', pair: { left: `Ước lớn nhất khác ${m(String(n))} của ${m(String(n))}`, right: m(String(v)) },
      };
    },
  },
  {
    id: 'b8-dem-uoc', lessonId: L.b8, level: 'van-dung', skill: 'Ước và bội', title: 'Đếm số ước',
    make(r) {
      const n = r.pick([6, 8, 10, 12, 15, 16, 18, 20, 21, 24, 28, 30, 32, 36]);
      const ds = divisors(n);
      return {
        prompt: `Số ${m(String(n))} có bao nhiêu ước?`,
        value: ds.length, numeric: true, distractors: nearNums(r, ds.length, [ds.length - 2, ds.length - 1, ds.length + 1]),
        explanation: `${m(`\\text{Ư}(${n})=\\{${ds.join(';')}\\}`)} gồm ${m(String(ds.length))} ước (kể cả ${m('1')} và chính nó).`,
        hint: 'Chia lần lượt cho 1, 2, 3, … và ghi các số chia hết.',
        pair: { left: `Số ước của ${m(String(n))}`, right: m(String(ds.length)) },
      };
    },
  },
  {
    id: 'b8-dem-boi', lessonId: L.b8, level: 'van-dung', skill: 'Ước và bội', title: 'Đếm bội nhỏ hơn một số',
    make(r) {
      const k = r.int(3, 12);
      const mx = k * r.int(3, 7) + r.int(1, k - 1);
      const bs: number[] = [];
      for (let x = 0; x < mx; x += k) bs.push(x);
      return {
        prompt: `Có bao nhiêu **bội** của ${m(String(k))} nhỏ hơn ${m(String(mx))}?`,
        value: bs.length, numeric: true, distractors: nearNums(r, bs.length, [bs.length - 1, bs.length + 1]),
        explanation: `Các bội của ${m(String(k))} nhỏ hơn ${m(String(mx))} là ${m(bs.join(';\\,'))}: có ${m(String(bs.length))} số (số ${m('0')} cũng là bội của ${m(String(k))}).`,
        hint: 'Bội của k là 0; k; 2k; 3k; …',
        pair: { left: `Số bội của ${m(String(k))} nhỏ hơn ${m(String(mx))}`, right: `${bs.length} số` },
      };
    },
  },
  {
    id: 'b8-tong', lessonId: L.b8, level: 'thu-thach', skill: 'Tính chất chia hết của tổng', title: 'Tổng có chia hết không?',
    make(r) {
      const k = r.pick([3, 4, 5, 6, 7, 8, 9]);
      const a = k * r.int(5, 40);
      const yes = r.chance(0.5);
      const b = yes ? k * r.int(3, 30) : k * r.int(3, 30) + r.int(1, k - 1);
      const c = k * r.int(2, 20);
      return {
        prompt: `Không tính tổng, cho biết ${m(`${a}+${b}+${c}`)} có chia hết cho ${m(String(k))} không?`,
        value: yes ? 'Có' : 'Không', display: yes ? 'Có, chia hết' : 'Không chia hết', numeric: false,
        distractors: [yes ? 'Không chia hết' : 'Có, chia hết', 'Chưa đủ dữ kiện để kết luận'],
        explanation: yes
          ? `Cả ba số hạng ${m(`${a};\\,${b};\\,${c}`)} đều chia hết cho ${m(String(k))} nên tổng chia hết cho ${m(String(k))}.`
          : `${m(String(a))} và ${m(String(c))} chia hết cho ${m(String(k))}, còn ${m(String(b))} không chia hết cho ${m(String(k))} (dư ${b % k}), nên tổng không chia hết cho ${m(String(k))}.`,
        hint: 'Xét từng số hạng có chia hết cho số đó không.',
      };
    },
  },
];

/* ============================== Bài 9. Dấu hiệu chia hết ============================== */
const DIV_SIGN: Record<number, string> = {
  2: 'chữ số tận cùng là 0; 2; 4; 6; 8', 5: 'chữ số tận cùng là 0 hoặc 5', 9: 'tổng các chữ số chia hết cho 9', 3: 'tổng các chữ số chia hết cho 3',
};
const digitSum = (n: number) => String(n).split('').reduce((s, d) => s + Number(d), 0);
const b9: Generator[] = [
  {
    id: 'b9-chon', lessonId: L.b9, level: 'co-ban', skill: 'Dấu hiệu chia hết', title: 'Chọn số chia hết cho 2, 5, 9, 3',
    make(r) {
      const k = r.pick([2, 5, 9, 3]);
      let yes = 0;
      while (!yes) { const x = r.int(100, 9999); if (x % k === 0) yes = x; }
      const no: number[] = [];
      while (no.length < 3) { const x = r.int(100, 9999); if (x % k !== 0 && !no.includes(x)) no.push(x); }
      return {
        prompt: `Số nào sau đây **chia hết cho** ${m(String(k))}?`,
        value: yes, numeric: false, distractors: no.map(mn),
        explanation: `Số chia hết cho ${m(String(k))} khi ${DIV_SIGN[k]}. ${mn(yes)}${k === 3 || k === 9 ? ` có tổng các chữ số bằng ${m(String(digitSum(yes)))}` : ` có chữ số tận cùng là ${m(String(yes % 10))}`} nên chia hết cho ${m(String(k))}.`,
        hint: `Dấu hiệu chia hết cho ${k}: ${DIV_SIGN[k]}.`,
      };
    },
  },
  {
    id: 'b9-lon-nho-nhat', lessonId: L.b9, level: 'co-ban', skill: 'Dấu hiệu chia hết', title: 'Số lớn nhất / nhỏ nhất có hai, ba chữ số chia hết cho 2, 5, 9, 3',
    make(r) {
      const k = r.pick([2, 5, 9, 3]);
      const digits = r.int(2, 3);
      const big = r.chance(0.5);
      const lo = 10 ** (digits - 1), hi = 10 ** digits - 1;
      let v = big ? hi : lo;
      while (v % k !== 0) v += big ? -1 : 1;
      return {
        prompt: `Số **${big ? 'lớn nhất' : 'nhỏ nhất'}** có ${m(String(digits))} chữ số chia hết cho ${m(String(k))} là`,
        value: v, numeric: true, distractors: nearNums(r, v, [big ? hi : lo, v + (big ? -k : k), big ? v - 1 : v + 1].filter((x) => x !== v)),
        explanation: `Số chia hết cho ${m(String(k))} khi ${DIV_SIGN[k]}. Xét lần lượt từ ${mn(big ? hi : lo)}, số đầu tiên thỏa mãn là ${mn(v)}.`,
        hint: `Dấu hiệu chia hết cho ${k}: ${DIV_SIGN[k]}.`,
        pair: { left: `${big ? 'Lớn nhất' : 'Nhỏ nhất'}, ${digits} chữ số, chia hết cho ${m(String(k))}`, right: mn(v) },
      };
    },
  },
  {
    id: 'b9-dien', lessonId: L.b9, level: 'van-dung', skill: 'Dấu hiệu chia hết', title: 'Điền chữ số để chia hết',
    make(r) {
      for (let guard = 0; guard < 200; guard++) {
        const k = r.pick([9, 3, 5, 2]);
        const len = r.int(3, 4);
        const digits = [r.int(1, 9), ...Array.from({ length: len - 1 }, () => r.int(0, 9))];
        const star = k === 2 || k === 5 ? len - 1 : r.int(1, len - 1);
        const ok: number[] = [];
        for (let d = 0; d <= 9; d++) { const t = [...digits]; t[star] = d; if (Number(t.join('')) % k === 0) ok.push(d); }
        if (!ok.length) continue;
        // Nhiều chữ số thỏa mãn (thường gặp với 2, 3, 5): hỏi chữ số lớn nhất / nhỏ nhất để chỉ có một đáp án.
        const mode = ok.length === 1 ? '' : r.chance(0.5) ? 'lớn nhất' : 'nhỏ nhất';
        const d = mode === 'nhỏ nhất' ? ok[0] : ok[ok.length - 1];
        const shown = digits.map((x, i) => (i === star ? '*' : String(x))).join('');
        const full = [...digits]; full[star] = d;
        return {
          prompt: `Tìm chữ số ${m('*')}${mode ? ` **${mode}**` : ''} để số ${m(`\\overline{${shown}}`)} chia hết cho ${m(String(k))}`,
          value: d, numeric: true, distractors: nearNums(r, d, [...ok.filter((x) => x !== d), (d + 3) % 10, (d + 1) % 10].filter((x) => x !== d)),
          explanation: `Số chia hết cho ${m(String(k))} khi ${DIV_SIGN[k]}. Thử các chữ số từ ${m('0')} đến ${m('9')}: ${ok.length === 1 ? `chỉ có ${m(`*=${d}`)} thỏa mãn` : `các chữ số thỏa mãn là ${m(ok.join(';\\,'))}, ${mode} là ${m(String(d))}`}, được số ${mn(Number(full.join('')))}.`,
          hint: `Dấu hiệu chia hết cho ${k}: ${DIV_SIGN[k]}.`,
          pair: { left: `${mode ? `Chữ số * ${mode}: ` : ''}${m(`\\overline{${shown}}`)} chia hết cho ${m(String(k))}`, right: m(`*=${d}`) },
        };
      }
      return { prompt: `Tìm chữ số ${m('*')} để số ${m('\\overline{12*}')} chia hết cho cả ${m('2')} và ${m('5')}`, value: 0, numeric: true, distractors: [mn(5), mn(2), mn(1)], explanation: 'Chia hết cho cả 2 và 5 thì chữ số tận cùng là 0.', hint: 'Tận cùng là 0.' };
    },
  },
  {
    id: 'b9-ca-hai', lessonId: L.b9, level: 'thu-thach', skill: 'Dấu hiệu chia hết', title: 'Số nhỏ nhất/lớn nhất chia hết cho nhiều số',
    make(r) {
      const set = r.pick([[2, 5], [3, 5], [2, 9], [2, 3, 5], [5, 9], [2, 5, 9]]);
      const k = r.int(3, 4);
      const smallest = r.chance(0.5);
      const lo = 10 ** (k - 1), hi = 10 ** k - 1;
      let v = -1;
      if (smallest) { for (let x = lo; x <= hi; x++) if (set.every((d) => x % d === 0)) { v = x; break; } }
      else { for (let x = hi; x >= lo; x--) if (set.every((d) => x % d === 0)) { v = x; break; } }
      const list = set.slice(0, -1).join(',\\ ') + '\\text{ và }' + set[set.length - 1];
      return {
        prompt: `Số tự nhiên **${smallest ? 'nhỏ nhất' : 'lớn nhất'}** có ${m(String(k))} chữ số chia hết cho cả ${m(list)} là`,
        value: v, numeric: true, distractors: nearNums(r, v, [smallest ? lo : hi, v + (smallest ? 10 : -10), v + (smallest ? set[0] : -set[0])]),
        explanation: `Xét lần lượt từ số ${smallest ? 'nhỏ' : 'lớn'} nhất có ${k} chữ số, dùng các dấu hiệu: ${set.map((d) => `chia hết cho ${d} khi ${DIV_SIGN[d]}`).join('; ')}. Số đầu tiên thỏa mãn là ${mn(v)}.`,
        hint: 'Kết hợp các dấu hiệu: tận cùng và tổng chữ số.',
      };
    },
  },
];

/* ============================== Bài 10. Số nguyên tố ============================== */
const PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const COMPOSITES = [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 95];
const b10: Generator[] = [
  {
    id: 'b10-chon', lessonId: L.b10, level: 'co-ban', skill: 'Số nguyên tố, hợp số', title: 'Chọn số nguyên tố / hợp số',
    make(r) {
      const askPrime = r.chance(0.5);
      const right = askPrime ? r.pick(PRIMES) : r.pick(COMPOSITES);
      const wrong = r.shuffle(askPrime ? COMPOSITES : PRIMES).slice(0, 3);
      const f = factorize(right);
      return {
        prompt: `Số nào sau đây là **${askPrime ? 'số nguyên tố' : 'hợp số'}**?`,
        value: right, numeric: false, distractors: wrong.map(mn),
        explanation: askPrime
          ? `${m(String(right))} chỉ có hai ước là ${m('1')} và ${m(String(right))} nên là số nguyên tố. Các số còn lại đều có thêm ước khác (ví dụ ${wrong.map((w) => m(`${w}=${factorTex(factorize(w))}`)).join(', ')}).`
          : `${m(`${right}=${factorTex(f)}`)} có nhiều hơn hai ước nên là hợp số; các số còn lại là số nguyên tố.`,
        hint: 'Thử chia cho các số nguyên tố nhỏ 2, 3, 5, 7.',
      };
    },
  },
  {
    id: 'b10-ke-tiep', lessonId: L.b10, level: 'co-ban', skill: 'Số nguyên tố, hợp số', title: 'Số nguyên tố nhỏ nhất lớn hơn một số',
    make(r) {
      const n = r.int(8, 90);
      let v = n + 1;
      while (!isPrime(v)) v++;
      return {
        prompt: `Số nguyên tố nhỏ nhất lớn hơn ${m(String(n))} là`, value: v, numeric: true, distractors: nearNums(r, v, [n + 1 === v ? v + 2 : n + 1, v + 1, v - 1].filter((x) => x !== v)),
        explanation: `Xét lần lượt các số lớn hơn ${m(String(n))}: ${Array.from({ length: v - n }, (_, i) => n + 1 + i).map((x) => (isPrime(x) ? `${m(String(x))} là số nguyên tố` : m(`${x}=${factorTex(factorize(x))}`))).join('; ')}.`,
        hint: 'Thử chia cho 2, 3, 5, 7.', pair: { left: `Số nguyên tố nhỏ nhất lớn hơn ${m(String(n))}`, right: m(String(v)) },
      };
    },
  },
  {
    id: 'b10-dem', lessonId: L.b10, level: 'van-dung', skill: 'Số nguyên tố, hợp số', title: 'Đếm số nguyên tố trong khoảng',
    make(r) {
      const a = r.int(1, 40);
      const b = a + r.int(8, 20);
      const ps: number[] = [];
      for (let x = a + 1; x < b; x++) if (isPrime(x)) ps.push(x);
      return {
        prompt: `Có bao nhiêu số nguyên tố lớn hơn ${m(String(a))} và nhỏ hơn ${m(String(b))}?`, value: ps.length, numeric: true, distractors: nearNums(r, ps.length, [ps.length + 1, ps.length - 1, ps.length + 2]),
        explanation: ps.length ? `Đó là các số ${m(ps.join(';\\,'))}: có ${m(String(ps.length))} số.` : 'Không có số nguyên tố nào trong khoảng này.',
        hint: 'Liệt kê từng số, loại các số chia hết cho 2, 3, 5, 7.', pair: { left: `Số nguyên tố lớn hơn ${m(String(a))} và nhỏ hơn ${m(String(b))}`, right: `${ps.length} số` },
      };
    },
  },
  {
    id: 'b10-phan-tich', lessonId: L.b10, level: 'van-dung', skill: 'Phân tích ra thừa số nguyên tố', title: 'Chọn cách phân tích đúng',
    make(r) {
      const n = r.pick([24, 36, 40, 45, 48, 60, 72, 84, 90, 96, 108, 120, 126, 150, 168, 180]);
      const f = factorize(n);
      const right = factorTex(f);
      // Nhiễu 1: đúng giá trị nhưng còn thừa số không nguyên tố; nhiễu 2, 3: sai số mũ.
      const composite = compositeForm(f);
      const bump = factorTex(f.map(([p, e], i) => (i === 0 ? [p, e + 1] : [p, e])) as [number, number][]);
      const drop = factorTex(f.map(([p, e], i) => (i === f.length - 1 ? [p, e + 1] : [p, e])) as [number, number][]);
      const wrong = [...new Set([composite, bump, drop])].filter((x) => x !== right).slice(0, 3);
      return {
        prompt: `Phân tích số ${m(String(n))} ra thừa số nguyên tố, ta được`,
        value: right, display: m(`${n}=${right}`), numeric: false, distractors: wrong.map((w) => m(`${n}=${w}`)),
        explanation: `Chia liên tiếp cho các số nguyên tố từ nhỏ đến lớn: ${m(`${n}=${right}`)}. Các cách viết khác hoặc sai giá trị, hoặc còn thừa số không phải số nguyên tố.`,
        hint: 'Chia lần lượt cho 2, 3, 5, 7, … cho tới khi thương bằng 1.',
        pair: { left: m(String(n)), right: m(right) },
      };
    },
  },
  {
    id: 'b10-so-mu', lessonId: L.b10, level: 'thu-thach', skill: 'Phân tích ra thừa số nguyên tố', title: 'Số mũ trong phân tích',
    make(r) {
      const n = r.pick([48, 72, 80, 96, 108, 112, 144, 160, 162, 200, 216, 240, 250, 288]);
      const f = factorize(n);
      const [p, e] = r.pick(f);
      return {
        prompt: `Khi phân tích ${m(String(n))} ra thừa số nguyên tố, số mũ của thừa số ${m(String(p))} là`,
        value: e, numeric: true, distractors: nearNums(r, e, [e + 1, e - 1, f.length]),
        explanation: `${m(`${n}=${factorTex(f)}`)}, nên số mũ của ${m(String(p))} là ${m(String(e))}.`,
        hint: `Đếm số lần chia hết liên tiếp cho ${p}.`,
        pair: { left: `Số mũ của ${m(String(p))} trong ${m(String(n))}`, right: m(String(e)) },
      };
    },
  },
];

/** Viết đúng giá trị nhưng còn thừa số không nguyên tố (phương án nhiễu cho phân tích thừa số). */
function compositeForm(f: [number, number][]): string {
  const [p, e] = f[0];
  if (e >= 2) return [String(p * p), factorTex([...(e > 2 ? [[p, e - 2] as [number, number]] : []), ...f.slice(1)])].filter(Boolean).join('\\cdot ');
  const [q, e1] = f[1];
  const rest: [number, number][] = [...(e1 > 1 ? [[q, e1 - 1] as [number, number]] : []), ...f.slice(2)];
  return rest.length ? `${p * q}\\cdot ${factorTex(rest)}` : String(p * q);
}

/* ============================== Bài 11. ƯCLN ============================== */
const b11: Generator[] = [
  {
    id: 'b11-ucln', lessonId: L.b11, level: 'co-ban', skill: 'Ước chung lớn nhất', title: 'Tìm ƯCLN của hai số',
    make(r) {
      let a = 0, b = 0, g = 1;
      while (g < 2 || a === b) { g = r.int(2, 15); a = g * r.int(2, 9); b = g * r.int(2, 9); g = gcd(a, b); }
      return {
        prompt: `${m(`\\text{ƯCLN}(${a},${b})`)} bằng`,
        value: g, numeric: true, distractors: nearNums(r, g, [Math.min(a, b), g * 2, divisors(g).length > 2 ? divisors(g)[divisors(g).length - 2] : g + 2].filter((x) => x !== g)),
        explanation: `${ftx(a)}, ${ftx(b)}. Lấy các thừa số chung với số mũ nhỏ nhất: ${m(`\\text{ƯCLN}(${a},${b})=${g}`)}.`,
        hint: 'Phân tích hai số ra thừa số nguyên tố, chọn thừa số chung, số mũ nhỏ nhất.',
        pair: { left: m(`\\text{ƯCLN}(${a},${b})`), right: m(String(g)) },
      };
    },
  },
  {
    id: 'b11-ucln3', lessonId: L.b11, level: 'van-dung', skill: 'Ước chung lớn nhất', title: 'Tìm ƯCLN của ba số',
    make(r) {
      const g0 = r.int(2, 12);
      const xs = distinct(r, 3, 2, 9).map((k) => g0 * k);
      const g = gcd(gcd(xs[0], xs[1]), xs[2]);
      return {
        prompt: `${m(`\\text{ƯCLN}(${xs.join(',')})`)} bằng`,
        value: g, numeric: true, distractors: nearNums(r, g, [Math.min(...xs), g * 2, gcd(xs[0], xs[1])].filter((x) => x !== g)),
        explanation: `${xs.map(ftx).join(', ')}. Thừa số chung với số mũ nhỏ nhất cho ${m(`\\text{ƯCLN}=${g}`)}.`,
        hint: 'Ước chung lớn nhất phải chia hết cả ba số.',
      };
    },
  },
  {
    id: 'b11-bai-toan', lessonId: L.b11, level: 'thu-thach', skill: 'Bài toán ƯCLN', title: 'Bài toán chia đều nhiều nhất',
    make(r) {
      const g = r.int(4, 18);
      let a = g * r.int(2, 9), b = g * r.int(2, 9);
      while (gcd(a, b) !== g || a === b) { a = g * r.int(2, 9); b = g * r.int(2, 9); }
      const [x, y] = r.pick([['quyển vở', 'chiếc bút'], ['quả cam', 'quả quýt'], ['bông hồng', 'bông cúc']]);
      return {
        prompt: `Có ${m(String(a))} ${x} và ${m(String(b))} ${y}. Cần chia đều vào các phần quà sao cho số ${x} ở mỗi phần như nhau và số ${y} ở mỗi phần như nhau. Chia được **nhiều nhất** bao nhiêu phần quà?`,
        value: g, numeric: true, distractors: nearNums(r, g, [a / g + b / g, Math.min(a, b), g * 2].filter((v) => v !== g)),
        explanation: `Số phần quà là ước chung của ${m(String(a))} và ${m(String(b))}; nhiều nhất là ${m(`\\text{ƯCLN}(${a},${b})=${g}`)}. Mỗi phần có ${a / g} ${x} và ${b / g} ${y}.`,
        hint: '“Nhiều nhất, chia đều” → ƯCLN.',
      };
    },
  },
];

/* ============================== Bài 12. BCNN ============================== */
const b12: Generator[] = [
  {
    id: 'b12-bcnn', lessonId: L.b12, level: 'co-ban', skill: 'Bội chung nhỏ nhất', title: 'Tìm BCNN của hai số',
    make(r) {
      let a = 0, b = 0;
      while (a === b || lcm(a, b) > 300 || lcm(a, b) === a * b && r.chance(0.5)) { a = r.int(4, 24); b = r.int(4, 24); }
      const v = lcm(a, b);
      return {
        prompt: `${m(`\\text{BCNN}(${a},${b})`)} bằng`,
        value: v, numeric: true, distractors: nearNums(r, v, [a * b === v ? v * 2 : a * b, gcd(a, b), Math.max(a, b)].filter((x) => x !== v)),
        explanation: `${ftx(a)}, ${ftx(b)}. Lấy tất cả thừa số (chung và riêng) với số mũ lớn nhất: ${m(`\\text{BCNN}(${a},${b})=${v}`)}.`,
        hint: 'Chọn các thừa số chung và riêng, mỗi thừa số lấy số mũ lớn nhất.',
        pair: { left: m(`\\text{BCNN}(${a},${b})`), right: m(String(v)) },
      };
    },
  },
  {
    id: 'b12-bcnn3', lessonId: L.b12, level: 'van-dung', skill: 'Bội chung nhỏ nhất', title: 'Tìm BCNN của ba số',
    make(r) {
      let xs: number[] = [];
      let v = 0;
      do { xs = distinct(r, 3, 2, 15); v = lcm(lcm(xs[0], xs[1]), xs[2]); } while (v > 360 || v < 12);
      return {
        prompt: `${m(`\\text{BCNN}(${xs.join(',')})`)} bằng`,
        value: v, numeric: true, distractors: nearNums(r, v, [xs[0] * xs[1] * xs[2], lcm(xs[0], xs[1]), v * 2].filter((x) => x !== v)),
        explanation: `${xs.map(ftx).join(', ')}. Tích các thừa số chung và riêng với số mũ lớn nhất là ${m(String(v))}.`,
        hint: 'BCNN chia hết cho cả ba số và nhỏ nhất (khác 0).',
      };
    },
  },
  {
    id: 'b12-bai-toan', lessonId: L.b12, level: 'thu-thach', skill: 'Bài toán BCNN', title: 'Bài toán gặp lại nhau',
    make(r) {
      let a = 0, b = 0;
      while (a === b || lcm(a, b) > 120 || lcm(a, b) === Math.max(a, b)) { a = r.int(3, 15); b = r.int(3, 15); }
      const v = lcm(a, b);
      return {
        prompt: `Bạn An cứ ${m(String(a))} ngày trực nhật một lần, bạn Bình cứ ${m(String(b))} ngày trực nhật một lần. Hôm nay hai bạn cùng trực. Sau **ít nhất** bao nhiêu ngày nữa hai bạn lại cùng trực?`,
        value: v, numeric: true, distractors: nearNums(r, v, [a * b === v ? v * 2 : a * b, a + b, gcd(a, b)].filter((x) => x !== v)),
        explanation: `Số ngày là bội chung của ${m(String(a))} và ${m(String(b))}; ít nhất (khác 0) là ${m(`\\text{BCNN}(${a},${b})=${v}`)}.`,
        hint: '“Ít nhất, lại cùng” → BCNN.',
      };
    },
  },
];

/* ============================== Bài 18. Tam giác đều, hình vuông, lục giác đều ============================== */
const b18: Generator[] = [
  {
    id: 'b18-canh', lessonId: L.b18, level: 'co-ban', skill: 'Tính chất hình đều', title: 'Cạnh, đường chéo của hình đều',
    make(r) {
      const a = r.int(2, 15);
      const t = r.int(0, 2);
      if (t === 0) return {
        prompt: `Tam giác đều ${m('ABC')} có ${m(`AB=${a}`)} cm. Cạnh ${m('BC')} dài bao nhiêu xăng-ti-mét?`, value: a, numeric: true, distractors: nearNums(r, a, [a * 3, a * 2]),
        explanation: 'Tam giác đều có ba cạnh bằng nhau nên ' + m(`BC=AB=${a}`) + ' cm.', hint: 'Tam giác đều: ba cạnh bằng nhau.',
        pair: { left: `Tam giác đều ${m('ABC')}, ${m(`AB=${a}`)} cm: cạnh ${m('BC')}`, right: `${m(String(a))} cm` },
        figure: { type: 'shape', name: 'tam-giac-deu', seed: a },
      };
      if (t === 1) return {
        prompt: `Hình vuông ${m('ABCD')} có đường chéo ${m(`AC=${a}`)} cm. Đường chéo ${m('BD')} dài bao nhiêu xăng-ti-mét?`, value: a, numeric: true, distractors: nearNums(r, a, [a * 2, a + 2]),
        explanation: 'Hình vuông có hai đường chéo bằng nhau nên ' + m(`BD=AC=${a}`) + ' cm.', hint: 'Hai đường chéo của hình vuông bằng nhau.',
        pair: { left: `Hình vuông ${m('ABCD')}, ${m(`AC=${a}`)} cm: đường chéo ${m('BD')}`, right: `${m(String(a))} cm` },
      };
      return {
        prompt: `Lục giác đều ${m('ABCDEF')} có cạnh ${m(`${a}`)} cm. Đường chéo chính ${m('AD')} dài bao nhiêu xăng-ti-mét?`, value: 2 * a, numeric: true, distractors: nearNums(r, 2 * a, [a, 3 * a, 6 * a]),
        explanation: `Lục giác đều ghép được từ ${m('6')} tam giác đều cạnh ${m(String(a))} cm chung đỉnh là tâm ${m('O')}; đường chéo chính ${m('AD')} gồm hai cạnh ${m('OA')} và ${m('OD')}: ${m(`AD=2\\cdot ${a}=${2 * a}`)} cm.`,
        hint: 'Lục giác đều = 6 tam giác đều ghép quanh tâm.', figure: { type: 'hexagon', a },
        pair: { left: `Lục giác đều cạnh ${m(String(a))} cm: đường chéo chính`, right: `${m(String(2 * a))} cm` },
      };
    },
  },
  {
    id: 'b18-nhan-biet', lessonId: L.b18, level: 'van-dung', skill: 'Nhận biết hình đều', title: 'Nhận biết hình qua hình vẽ',
    make(r) {
      const name = r.pick(['tam-giac-deu', 'hinh-vuong', 'luc-giac-deu'] as const);
      // Chỉ dùng các hình của Bài 18 làm phương án (hình thoi, hình chữ nhật thuộc Bài 19).
      const others = (['tam-giac-deu', 'hinh-vuong', 'luc-giac-deu'] as const).filter((x) => x !== name);
      const label: Record<string, string> = { 'tam-giac-deu': 'Tam giác đều', 'hinh-vuong': 'Hình vuông', 'luc-giac-deu': 'Lục giác đều', 'hinh-thoi': 'Hình thoi', 'hinh-chu-nhat': 'Hình chữ nhật' };
      const why: Record<string, string> = {
        'tam-giac-deu': 'Hình có ba cạnh bằng nhau, ba góc bằng nhau là tam giác đều.',
        'hinh-vuong': 'Hình có bốn cạnh bằng nhau và bốn góc vuông là hình vuông.',
        'luc-giac-deu': 'Hình có sáu cạnh bằng nhau và sáu góc bằng nhau là lục giác đều.',
      };
      return {
        prompt: 'Hình vẽ dưới đây là hình gì?', value: label[name], display: label[name], numeric: false,
        distractors: r.shuffle(others).slice(0, 3).map((x) => label[x]), explanation: why[name], hint: 'Đếm số cạnh và quan sát các cạnh, các góc.',
        figure: { type: 'shape', name, seed: r.int(1, 999) },
        pair: { left: 'Hình vẽ', leftFigure: { type: 'shape', name, seed: 7 }, right: label[name], key: 'hinh' },
      };
    },
  },
];

/* ============================== Bài 19. Hình chữ nhật, hình thoi, hình bình hành, hình thang cân ============================== */
interface Fact { q: string; right: string; wrong: string[]; why: string }
const FACTS19: Fact[] = [
  { q: 'Hình nào có hai đường chéo **vuông góc** với nhau?', right: 'Hình thoi', wrong: ['Hình bình hành', 'Hình thang cân'], why: 'Hình thoi có hai đường chéo vuông góc với nhau.' },
  { q: 'Hình nào có **bốn góc vuông**?', right: 'Hình chữ nhật', wrong: ['Hình thoi', 'Hình bình hành', 'Hình thang cân'], why: 'Hình chữ nhật có bốn góc bằng nhau và bằng góc vuông.' },
  { q: 'Hình nào có **bốn cạnh bằng nhau**?', right: 'Hình thoi', wrong: ['Hình chữ nhật', 'Hình bình hành', 'Hình thang cân'], why: 'Hình thoi có bốn cạnh bằng nhau.' },
  { q: 'Hình nào có **hai góc kề một đáy bằng nhau** và **hai đường chéo bằng nhau**?', right: 'Hình thang cân', wrong: ['Hình thoi', 'Hình bình hành'], why: 'Hình thang cân có hai góc kề một đáy bằng nhau và hai đường chéo bằng nhau.' },
  { q: 'Trong hình bình hành, hai đường chéo', right: 'cắt nhau tại trung điểm của mỗi đường', wrong: ['luôn bằng nhau', 'luôn vuông góc với nhau'], why: 'Hình bình hành có hai đường chéo cắt nhau tại trung điểm của mỗi đường.' },
];
const b19: Generator[] = [
  {
    id: 'b19-tinh-chat', lessonId: L.b19, level: 'co-ban', skill: 'Tính chất tứ giác', title: 'Chọn hình theo tính chất',
    make(r) {
      const f = r.pick(FACTS19);
      return { prompt: f.q, value: f.right, display: f.right, numeric: false, distractors: f.wrong, explanation: f.why, hint: 'Nhớ lại đặc điểm về cạnh, góc, đường chéo của từng hình.', pair: { left: f.q.replace(/\*\*/g, '').replace('Hình nào có ', 'Có ').replace('?', ''), right: f.right, key: 'hinh' } };
    },
  },
  ...(['co-ban', 'van-dung'] as const).map((lv) => b19Length(lv)),
];

function b19Length(lv: GameLevel): Generator {
  return {
    id: lv === 'co-ban' ? 'b19-canh' : 'b19-do-dai', lessonId: L.b19, level: lv, skill: 'Tính chất tứ giác',
    title: lv === 'co-ban' ? 'Cạnh, đường chéo bằng nhau' : 'Trung điểm đường chéo, cạnh bên hình thang cân',
    make(r) {
      const a = r.int(3, 15);
      const b = a + r.int(1, 8);
      const t = lv === 'co-ban' ? r.int(0, 2) : r.int(3, 4);
      const cases: { p: string; v: number; why: string }[] = [
        { p: `Hình chữ nhật ${m('ABCD')} có đường chéo ${m(`AC=${a}`)} cm. Đường chéo ${m('BD')} dài bao nhiêu xăng-ti-mét?`, v: a, why: 'Hình chữ nhật có hai đường chéo bằng nhau.' },
        { p: `Hình bình hành ${m('ABCD')} có ${m(`AB=${b}`)} cm, ${m(`BC=${a}`)} cm. Cạnh ${m('CD')} dài bao nhiêu xăng-ti-mét?`, v: b, why: `Hình bình hành có các cạnh đối bằng nhau: ${m(`CD=AB=${b}`)} cm.` },
        { p: `Hình thoi ${m('ABCD')} có ${m(`AB=${a}`)} cm. Cạnh ${m('CD')} dài bao nhiêu xăng-ti-mét?`, v: a, why: 'Hình thoi có bốn cạnh bằng nhau.' },
        { p: `Hình thang cân ${m('ABCD')} (${m('AB\\parallel CD')}) có cạnh bên ${m(`AD=${a}`)} cm. Cạnh bên ${m('BC')} dài bao nhiêu xăng-ti-mét?`, v: a, why: 'Hình thang cân có hai cạnh bên bằng nhau.' },
        { p: `Hình bình hành ${m('ABCD')} có hai đường chéo cắt nhau tại ${m('O')}, ${m(`OA=${a}`)} cm. Đường chéo ${m('AC')} dài bao nhiêu xăng-ti-mét?`, v: 2 * a, why: `Hai đường chéo cắt nhau tại trung điểm mỗi đường nên ${m(`AC=2\\cdot OA=${2 * a}`)} cm.` },
      ];
      const c = cases[t];
      return {
        prompt: c.p, value: c.v, numeric: true, distractors: nearNums(r, c.v, [c.v === a ? b : a, c.v * 2, c.v + 1]), explanation: c.why,
        hint: 'Dùng tính chất về cạnh và đường chéo của hình.', pair: { left: c.p.replace(' dài bao nhiêu xăng-ti-mét?', ''), right: `${m(String(c.v))} cm` },
      };
    },
  };
}

/* ============================== Bài 20. Chu vi và diện tích ============================== */
const b20: Generator[] = [
  {
    id: 'b20-vuong-chu-nhat', lessonId: L.b20, level: 'co-ban', skill: 'Chu vi, diện tích hình vuông, hình chữ nhật', title: 'Chu vi / diện tích hình vuông, hình chữ nhật',
    make(r) {
      const sq = r.chance(0.4);
      const per = r.chance(0.5);
      if (sq) {
        const a = r.int(2, 15);
        const v = per ? 4 * a : a * a;
        return {
          prompt: `Hình vuông cạnh ${m(String(a))} cm có ${per ? 'chu vi' : 'diện tích'} là bao nhiêu ${per ? 'xăng-ti-mét' : 'xăng-ti-mét vuông'}?`, value: v, numeric: true,
          distractors: nearNums(r, v, [per ? a * a : 4 * a, 2 * a, v + a].filter((x) => x !== v)),
          explanation: per ? `${m(`C=4\\cdot a=4\\cdot ${a}=${v}`)} cm.` : `${m(`S=a\\cdot a=${a}\\cdot ${a}=${v}`)} cm².`,
          hint: per ? 'Chu vi hình vuông = 4 × cạnh.' : 'Diện tích hình vuông = cạnh × cạnh.', figure: { type: 'square', a },
          pair: { left: `${per ? 'Chu vi' : 'Diện tích'} hình vuông cạnh ${m(String(a))} cm`, right: per ? `${m(String(v))} cm` : `${m(String(v))} cm²` },
        };
      }
      const a = r.int(4, 16), b = r.int(2, a - 1);
      const v = per ? 2 * (a + b) : a * b;
      return {
        prompt: `Hình chữ nhật có chiều dài ${m(String(a))} cm, chiều rộng ${m(String(b))} cm. ${per ? 'Chu vi' : 'Diện tích'} của hình là bao nhiêu ${per ? 'xăng-ti-mét' : 'xăng-ti-mét vuông'}?`, value: v, numeric: true,
        distractors: nearNums(r, v, [per ? a * b : 2 * (a + b), a + b, v * 2].filter((x) => x !== v)),
        explanation: per ? `${m(`C=2\\cdot(a+b)=2\\cdot(${a}+${b})=${v}`)} cm.` : `${m(`S=a\\cdot b=${a}\\cdot ${b}=${v}`)} cm².`,
        hint: per ? 'Chu vi = 2 × (dài + rộng).' : 'Diện tích = dài × rộng.', figure: { type: 'rect', w: a, h: b },
        pair: { left: `${per ? 'Chu vi' : 'Diện tích'} hình chữ nhật dài ${m(String(a))} cm, rộng ${m(String(b))} cm`, right: per ? `${m(String(v))} cm` : `${m(String(v))} cm²` },
      };
    },
  },
  {
    id: 'b20-dien-tich', lessonId: L.b20, level: 'van-dung', skill: 'Diện tích hình bình hành, hình thoi, hình thang', title: 'Diện tích hình bình hành, hình thoi, hình thang',
    make(r) {
      const t = r.int(0, 2);
      if (t === 0) {
        const a = r.int(4, 15), h = r.int(2, 10);
        const v = a * h;
        return {
          prompt: `Hình bình hành có cạnh đáy ${m(String(a))} cm và chiều cao tương ứng ${m(String(h))} cm. Diện tích là bao nhiêu xăng-ti-mét vuông?`, value: v, numeric: true,
          distractors: nearNums(r, v, [2 * (a + h), Math.round(v / 2), a + h].filter((x) => x !== v)), explanation: `${m(`S=a\\cdot h=${a}\\cdot ${h}=${v}`)} cm².`,
          hint: 'S = đáy × chiều cao.', figure: { type: 'parallelogram', a, h },
        };
      }
      if (t === 1) {
        let d1 = r.int(4, 16), d2 = r.int(2, 14);
        if ((d1 * d2) % 2) d1 += 1;
        if (d1 === d2) d2 = d2 > 3 ? d2 - 2 : d2 + 2; // hai đường chéo bằng nhau thì là hình vuông
        const v = (d1 * d2) / 2;
        return {
          prompt: `Hình thoi có hai đường chéo dài ${m(String(d1))} cm và ${m(String(d2))} cm. Diện tích là bao nhiêu xăng-ti-mét vuông?`, value: v, numeric: true,
          distractors: nearNums(r, v, [d1 * d2, d1 + d2, v + d1].filter((x) => x !== v)), explanation: `${m(`S=\\dfrac{1}{2}\\cdot d_1\\cdot d_2=\\dfrac{1}{2}\\cdot ${d1}\\cdot ${d2}=${v}`)} cm².`,
          hint: 'S = nửa tích hai đường chéo.', figure: { type: 'rhombus', d1, d2 },
        };
      }
      let a = r.int(6, 16), b = r.int(2, a - 2), h = r.int(2, 10);
      if (((a + b) * h) % 2) h += 1;
      const v = ((a + b) * h) / 2;
      return {
        prompt: `Hình thang cân có hai đáy ${m(String(a))} cm và ${m(String(b))} cm, chiều cao ${m(String(h))} cm. Diện tích là bao nhiêu xăng-ti-mét vuông?`, value: v, numeric: true,
        distractors: nearNums(r, v, [(a + b) * h, a * h, v + h].filter((x) => x !== v)), explanation: `${m(`S=\\dfrac{(a+b)\\cdot h}{2}=\\dfrac{(${a}+${b})\\cdot ${h}}{2}=${v}`)} cm².`,
        hint: 'S = (đáy lớn + đáy bé) × chiều cao : 2.', figure: { type: 'trapezoid', a, b, h },
      };
    },
  },
  {
    id: 'b20-nguoc', lessonId: L.b20, level: 'thu-thach', skill: 'Bài toán chu vi, diện tích', title: 'Bài toán ngược chu vi – diện tích',
    make(r) {
      const t = r.int(0, 2);
      if (t === 0) {
        const a = r.int(5, 20), b = r.int(2, a - 1), P = 2 * (a + b), v = a * b;
        return {
          prompt: `Một mảnh vườn hình chữ nhật có chu vi ${m(String(P))} m, chiều dài ${m(String(a))} m. Diện tích mảnh vườn là bao nhiêu mét vuông?`, value: v, numeric: true,
          distractors: nearNums(r, v, [P * a, (P - a) * a, a * (P / 2)].filter((x) => x !== v)),
          explanation: `Nửa chu vi ${m(`=${P}:2=${P / 2}`)} m, chiều rộng ${m(`=${P / 2}-${a}=${b}`)} m, diện tích ${m(`=${a}\\cdot ${b}=${v}`)} m².`,
          hint: 'Dài + rộng = nửa chu vi.',
        };
      }
      if (t === 1) {
        const a = r.int(3, 15), v = a * a;
        return {
          prompt: `Một hình vuông có chu vi ${m(String(4 * a))} cm. Diện tích hình vuông đó là bao nhiêu xăng-ti-mét vuông?`, value: v, numeric: true,
          distractors: nearNums(r, v, [4 * a * 4, 4 * a, a * 4].filter((x) => x !== v)),
          explanation: `Cạnh hình vuông ${m(`=${4 * a}:4=${a}`)} cm, diện tích ${m(`=${a}\\cdot ${a}=${v}`)} cm².`, hint: 'Tìm cạnh từ chu vi trước.',
        };
      }
      const d1 = r.int(3, 12) * 2;
      let d2 = r.int(3, 14);
      if (d2 === d1) d2 = d2 > 4 ? d2 - 1 : d2 + 1;
      const S = (d1 * d2) / 2;
      return {
        prompt: `Hình thoi có diện tích ${m(String(S))} cm², một đường chéo dài ${m(String(d1))} cm. Đường chéo còn lại dài bao nhiêu xăng-ti-mét?`, value: d2, numeric: true,
        distractors: nearNums(r, d2, [S / d1 * 1, S - d1, d2 * 2].filter((x) => Number.isInteger(x) && x !== d2)),
        explanation: `${m(`S=\\dfrac{d_1\\cdot d_2}{2}`)} nên ${m(`d_2=\\dfrac{2\\cdot S}{d_1}=\\dfrac{2\\cdot ${S}}{${d1}}=${d2}`)} cm.`, hint: 'Nhân diện tích với 2 rồi chia cho đường chéo đã biết.',
      };
    },
  },
];

/* ============================== Chương III. Số nguyên ============================== */
/** Số nguyên trong công thức: −1 234 viết là -1\,234 (không tách nhầm dấu trừ). */
const zn = (n: number) => (n < 0 ? '-' : '') + texNum(Math.abs(n));
/** Số nguyên đứng trong biểu thức: số âm đặt trong ngoặc như SGK, ví dụ (-14)+9. */
const zp = (n: number) => (n < 0 ? `(${zn(n)})` : zn(n));
const mz = (n: number) => m(zn(n));
/** Phương án nhiễu cho số nguyên: gồm cả lỗi sai dấu thường gặp. */
function nearInts(r: Rng, v: number, extra: number[] = [], count = 3): string[] {
  const candidates = [...extra, -v, ...r.shuffle([v + 1, v - 1, v + 2, v - 2, v + 10, v - 10])];
  const out: number[] = [];
  for (const x of candidates) {
    if (Number.isInteger(x) && x !== v && !out.includes(x)) out.push(x);
    if (out.length === count) break;
  }
  let k = 3;
  while (out.length < count) { const x = v + k++; if (!out.includes(x)) out.push(x); }
  return out.map(mz);
}
/** Số nguyên khác 0 trong khoảng, có thể chọn dấu. */
const nz = (r: Rng, lo: number, hi: number) => { let x = 0; while (x === 0) x = r.int(lo, hi); return x; };

/* Bài 13. Tập hợp các số nguyên (chưa dùng phép tính, số đối) */
const b13: Generator[] = [
  {
    id: 'b13-nho-nhat', lessonId: L.b13, level: 'co-ban', skill: 'So sánh số nguyên', title: 'Chọn số nhỏ nhất / lớn nhất',
    make(r) {
      const xs = distinct(r, 4, -20, 20, [0]);
      const big = r.chance(0.5);
      const v = big ? Math.max(...xs) : Math.min(...xs);
      return {
        prompt: `Trong các số ${xs.map(mz).join('; ')}, số nào **${big ? 'lớn nhất' : 'nhỏ nhất'}**?`,
        value: v, display: mz(v), numeric: false, distractors: xs.filter((x) => x !== v).map(mz),
        explanation: `Trên trục số, số nằm bên ${big ? 'phải' : 'trái'} nhất là ${mz(v)}. Mọi số nguyên âm đều nhỏ hơn ${m('0')} và nhỏ hơn mọi số nguyên dương.`,
        hint: 'Hình dung các số trên trục số nằm ngang: số bên trái nhỏ hơn số bên phải.',
        pair: { left: `Số ${big ? 'lớn' : 'nhỏ'} nhất trong ${xs.map(mz).join('; ')}`, right: mz(v) },
      };
    },
  },
  {
    id: 'b13-truc-so', lessonId: L.b13, level: 'co-ban', skill: 'Biểu diễn số nguyên trên trục số', title: 'Đọc số trên trục số',
    make(r) {
      const k = r.int(1, 12);
      const left = r.chance(0.7);
      const v = left ? -k : k;
      return {
        prompt: `Trên trục số nằm ngang, điểm nằm bên **${left ? 'trái' : 'phải'}** điểm ${m('0')} và cách điểm ${m('0')} một khoảng ${m(String(k))} đơn vị biểu diễn số nguyên nào?`,
        value: v, display: mz(v), numeric: true, distractors: nearInts(r, v),
        explanation: `Các điểm bên ${left ? 'trái' : 'phải'} điểm ${m('0')} biểu diễn số nguyên ${left ? 'âm' : 'dương'}, cách ${m('0')} ${m(String(k))} đơn vị là số ${mz(v)}.`,
        hint: 'Bên trái điểm 0 là các số nguyên âm, bên phải là các số nguyên dương.',
        pair: { left: `Điểm bên ${left ? 'trái' : 'phải'} ${m('0')}, cách ${m('0')} ${m(String(k))} đơn vị`, right: mz(v) },
      };
    },
  },
  {
    id: 'b13-dem', lessonId: L.b13, level: 'van-dung', skill: 'Tìm số nguyên thỏa mãn điều kiện', title: 'Đếm số nguyên trong khoảng',
    make(r) {
      const a = r.int(-9, -1);
      const b = r.int(1, 9);
      const n = b - a - 1;
      const list = Array.from({ length: n }, (_, i) => a + 1 + i);
      return {
        prompt: `Có bao nhiêu số nguyên ${m('x')} thỏa mãn ${m(`${zn(a)}<x<${zn(b)}`)}?`,
        value: n, numeric: true, distractors: nearNums(r, n, [n + 2, n + 1, n - 1]),
        explanation: `Các số nguyên đó là ${list.map(mz).join('; ')} – có ${m(String(n))} số (không lấy ${mz(a)} và ${mz(b)}).`,
        hint: 'Liệt kê các số nguyên nằm giữa hai số đã cho, không lấy hai số đầu mút.',
      };
    },
  },
];

/* Bài 14. Phép cộng và phép trừ số nguyên */
const b14: Generator[] = [
  {
    id: 'b14-cong', lessonId: L.b14, level: 'co-ban', skill: 'Cộng hai số nguyên', title: 'Cộng hai số nguyên',
    make(r) {
      let a = nz(r, -30, 30), b = nz(r, -30, 30);
      if (a > 0 && b > 0) a = -a;
      const v = a + b;
      return {
        prompt: `Tính ${m(`${zp(a)}+${zp(b)}`)}.`, value: v, display: mz(v), numeric: true,
        distractors: nearInts(r, v, [a - b, -(Math.abs(a) + Math.abs(b))]),
        explanation: (a < 0) === (b < 0)
          ? `Hai số cùng dấu âm: cộng hai phần số tự nhiên rồi đặt dấu "−": ${m(`${zp(a)}+${zp(b)}=${zn(v)}`)}.`
          : `Hai số khác dấu: lấy phần số tự nhiên lớn trừ phần số tự nhiên nhỏ, đặt dấu của số có phần số tự nhiên lớn hơn: ${m(`${zp(a)}+${zp(b)}=${zn(v)}`)}.`,
        hint: 'Xét dấu của hai số trước: cùng dấu hay khác dấu?',
        pair: { left: m(`${zp(a)}+${zp(b)}`), right: mz(v) },
      };
    },
  },
  {
    id: 'b14-tru', lessonId: L.b14, level: 'co-ban', skill: 'Trừ hai số nguyên', title: 'Trừ hai số nguyên',
    make(r) {
      const a = nz(r, -25, 25), b = nz(r, -25, 25);
      const v = a - b;
      return {
        prompt: `Tính ${m(`${zp(a)}-${zp(b)}`)}.`, value: v, display: mz(v), numeric: true,
        distractors: nearInts(r, v, [a + b, b - a]),
        explanation: `Trừ đi một số là cộng với số đối của số đó: ${m(`${zp(a)}-${zp(b)}=${zp(a)}+${zp(-b)}=${zn(v)}`)}.`,
        hint: 'Đổi phép trừ thành phép cộng với số đối.',
        pair: { left: m(`${zp(a)}-${zp(b)}`), right: mz(v) },
      };
    },
  },
  {
    id: 'b14-so-doi', lessonId: L.b14, level: 'co-ban', skill: 'Số đối', title: 'Số đối của một số nguyên',
    make(r) {
      const a = nz(r, -50, 50);
      return {
        prompt: `Số đối của ${mz(a)} là số nào?`, value: -a, display: mz(-a), numeric: true,
        distractors: [mz(a), m('0'), mz(-a + (a > 0 ? -1 : 1))],
        explanation: `Hai số đối nhau có tổng bằng ${m('0')}: ${m(`${zp(a)}+${zp(-a)}=0`)}. Vậy số đối của ${mz(a)} là ${mz(-a)}.`,
        hint: 'Số đối của một số là số có tổng với nó bằng 0.',
        pair: { left: `Số đối của ${mz(a)}`, right: mz(-a), key: 'so-doi' },
      };
    },
  },
  {
    id: 'b14-nhiet-do', lessonId: L.b14, level: 'van-dung', skill: 'Bài toán thực tế với số nguyên', title: 'Nhiệt độ tăng, giảm',
    make(r) {
      const t = r.int(-12, 6);
      const d = r.int(3, 15);
      const up = r.chance(0.5);
      const v = up ? t + d : t - d;
      return {
        prompt: `Nhiệt độ buổi sáng ở một vùng núi là ${m(`${zn(t)}^\\circ\\mathrm{C}`)}. Đến trưa nhiệt độ ${up ? 'tăng thêm' : 'giảm đi'} ${m(`${d}^\\circ\\mathrm{C}`)}. Nhiệt độ buổi trưa là bao nhiêu độ C?`,
        value: v, display: m(`${zn(v)}^\\circ\\mathrm{C}`), numeric: true, distractors: nearInts(r, v, [up ? t - d : t + d]).map((x) => x.replace(/\$$/, '^\\circ\\mathrm{C}$')),
        explanation: `${up ? 'Tăng thêm' : 'Giảm đi'} ${m(`${d}^\\circ\\mathrm{C}`)} nên nhiệt độ buổi trưa là ${m(`${zp(t)}${up ? '+' : '-'}${d}=${zn(v)}`)} (độ C).`,
        hint: up ? 'Tăng thêm thì cộng.' : 'Giảm đi thì trừ.',
      };
    },
  },
  {
    id: 'b14-hop-li', lessonId: L.b14, level: 'van-dung', skill: 'Tính chất phép cộng số nguyên', title: 'Ghép số đối để tính nhanh',
    make(r) {
      const a = r.int(11, 99), b = nz(r, -40, 40), c = nz(r, -40, 40);
      const terms = r.shuffle([a, -a, b, c]);
      const v = b + c;
      const expr = terms.map((x, i) => (i === 0 ? zp(x) : `+${zp(x)}`)).join('');
      return {
        prompt: `Tính hợp lí: ${m(expr)}.`, value: v, display: mz(v), numeric: true, distractors: nearInts(r, v, [2 * a + v, v - 2 * a]),
        explanation: `Ghép hai số đối nhau ${mz(a)} và ${mz(-a)} (tổng bằng ${m('0')}), còn lại ${m(`${zp(b)}+${zp(c)}=${zn(v)}`)}.`,
        hint: 'Tìm hai số đối nhau trong tổng, chúng có tổng bằng 0.',
      };
    },
  },
];

/* Bài 15. Quy tắc dấu ngoặc */
const b15: Generator[] = [
  {
    id: 'b15-bo-ngoac', lessonId: L.b15, level: 'co-ban', skill: 'Bỏ dấu ngoặc', title: 'Bỏ ngoặc có dấu trừ đằng trước',
    make(r) {
      const a = r.int(10, 60), b = r.int(5, 40), c = r.int(5, 40);
      const v = a - (b - c);
      return {
        prompt: `Tính ${m(`${a}-(${b}-${c})`)}.`, value: v, display: mz(v), numeric: true, distractors: nearInts(r, v, [a - b - c, a + b - c]),
        explanation: `Bỏ ngoặc có dấu "−" đằng trước thì đổi dấu các số hạng trong ngoặc: ${m(`${a}-(${b}-${c})=${a}-${b}+${c}=${zn(v)}`)}.`,
        hint: 'Dấu "−" trước ngoặc: bỏ ngoặc thì đổi dấu mọi số hạng trong ngoặc.',
        pair: { left: m(`${a}-(${b}-${c})`), right: mz(v) },
      };
    },
  },
  {
    id: 'b15-hop-li', lessonId: L.b15, level: 'van-dung', skill: 'Tính hợp lí bằng quy tắc dấu ngoặc', title: 'Bỏ ngoặc để tính hợp lí',
    make(r) {
      const x = r.int(101, 999), y = r.int(5, 99), z = r.int(5, 99);
      const plus = r.chance(0.5);
      const v = plus ? y + z : y - z;
      const expr = plus ? `(${texNum(x)}+${y})-(${texNum(x)}-${z})` : `(${texNum(x)}+${y})-(${texNum(x)}+${z})`;
      return {
        prompt: `Tính hợp lí: ${m(expr)}.`, value: v, display: mz(v), numeric: true, distractors: nearInts(r, v, [plus ? y - z : y + z, 2 * x + v].filter((t) => t !== v)),
        explanation: `${m(`${expr}=${texNum(x)}+${y}-${texNum(x)}${plus ? '+' : '-'}${z}=${y}${plus ? '+' : '-'}${z}=${zn(v)}`)}.`,
        hint: 'Bỏ ngoặc rồi nhóm hai số giống nhau để triệt tiêu.',
      };
    },
  },
  {
    id: 'b15-tim-x', lessonId: L.b15, level: 'van-dung', skill: 'Tìm số chưa biết', title: 'Tìm x (có dấu ngoặc)',
    make(r) {
      const a = r.int(5, 40), b = r.int(2, 30);
      const x = nz(r, -20, 30);
      const c = a - (x - b);
      return {
        prompt: `Tìm số nguyên ${m('x')} biết ${m(`${a}-(x-${b})=${zn(c)}`)}.`, value: x, display: mz(x), numeric: true, distractors: nearInts(r, x, [a - b - c, a + b + c]),
        explanation: `${m(`${a}-x+${b}=${zn(c)}`)} nên ${m(`${a + b}-x=${zn(c)}`)}, suy ra ${m(`x=${a + b}-${zp(c)}=${zn(x)}`)}.`,
        hint: 'Bỏ ngoặc trước, rồi tìm số trừ chưa biết.',
      };
    },
  },
];

/* Bài 16. Phép nhân số nguyên */
const b16: Generator[] = [
  {
    id: 'b16-nhan', lessonId: L.b16, level: 'co-ban', skill: 'Nhân hai số nguyên', title: 'Nhân hai số nguyên',
    make(r) {
      let a = nz(r, -15, 15), b = nz(r, -15, 15);
      if (a > 0 && b > 0) b = -b;
      const v = a * b;
      return {
        prompt: `Tính ${m(`${zp(a)}\\cdot${zp(b)}`)}.`, value: v, display: mz(v), numeric: true, distractors: nearInts(r, v, [a + b]),
        explanation: `${(a < 0) === (b < 0) ? 'Hai số cùng dấu: tích là số dương' : 'Hai số khác dấu: tích là số âm'}. ${m(`${zp(a)}\\cdot${zp(b)}=${zn(v)}`)}.`,
        hint: 'Nhân hai phần số tự nhiên, rồi xét dấu: cùng dấu được số dương, khác dấu được số âm.',
        pair: { left: m(`${zp(a)}\\cdot${zp(b)}`), right: mz(v) },
      };
    },
  },
  {
    id: 'b16-dau-tich', lessonId: L.b16, level: 'co-ban', skill: 'Dấu của tích', title: 'Dấu của tích nhiều thừa số',
    make(r) {
      const neg = r.int(1, 5), pos = r.int(1, 4);
      const right = neg % 2 === 0 ? 'Số dương' : 'Số âm';
      return {
        prompt: `Tích của ${m(String(neg))} thừa số nguyên âm và ${m(String(pos))} thừa số nguyên dương (đều khác ${m('0')}) là`, value: right, display: right, numeric: false,
        distractors: [neg % 2 === 0 ? 'Số âm' : 'Số dương', `Số ${m('0')}`],
        explanation: `Tích có ${m(String(neg))} thừa số âm – số thừa số âm là số ${neg % 2 === 0 ? 'chẵn nên tích mang dấu "+"' : 'lẻ nên tích mang dấu "−"'}.`,
        hint: 'Đếm số thừa số âm: chẵn thì tích dương, lẻ thì tích âm.',
      };
    },
  },
  {
    id: 'b16-hop-li', lessonId: L.b16, level: 'van-dung', skill: 'Tính chất phân phối', title: 'Đặt thừa số chung',
    make(r) {
      const a = nz(r, -25, 25);
      const total = r.pick([10, 20, 100, -10, -100]);
      const b = r.int(11, 89) * (total < 0 ? -1 : 1);
      const c = total - b;
      const v = a * total;
      return {
        prompt: `Tính hợp lí: ${m(`${zp(a)}\\cdot${zp(b)}+${zp(a)}\\cdot${zp(c)}`)}.`, value: v, display: mz(v), numeric: true, distractors: nearInts(r, v, [a * (b - c), a + total]),
        explanation: `${m(`${zp(a)}\\cdot${zp(b)}+${zp(a)}\\cdot${zp(c)}=${zp(a)}\\cdot[${zp(b)}+${zp(c)}]=${zp(a)}\\cdot${zp(total)}=${zn(v)}`)}.`,
        hint: 'Hai tích có thừa số chung: đặt thừa số chung ra ngoài.',
      };
    },
  },
];

/* Bài 17. Phép chia hết. Ước và bội của một số nguyên */
const b17: Generator[] = [
  {
    id: 'b17-chia', lessonId: L.b17, level: 'co-ban', skill: 'Chia hai số nguyên', title: 'Chia hết hai số nguyên',
    make(r) {
      let b = nz(r, -12, 12); if (Math.abs(b) === 1) b = b * 3;
      let q = nz(r, -15, 15);
      if (b > 0 && q > 0) q = -q;
      const a = b * q;
      return {
        prompt: `Tính ${m(`${zp(a)}:${zp(b)}`)}.`, value: q, display: mz(q), numeric: true, distractors: nearInts(r, q, [a - b]),
        explanation: `${(a < 0) === (b < 0) ? 'Hai số cùng dấu: thương là số dương' : 'Hai số khác dấu: thương là số âm'}. ${m(`${zp(a)}:${zp(b)}=${zn(q)}`)} vì ${m(`${zp(q)}\\cdot${zp(b)}=${zn(a)}`)}.`,
        hint: 'Chia hai phần số tự nhiên, rồi xét dấu như phép nhân.',
        pair: { left: m(`${zp(a)}:${zp(b)}`), right: mz(q) },
      };
    },
  },
  {
    id: 'b17-uoc', lessonId: L.b17, level: 'co-ban', skill: 'Ước của số nguyên', title: 'Chọn ước của một số nguyên',
    make(r) {
      const n = r.pick([12, 18, 20, 24, 28, 30, 36, 40]) * (r.chance(0.5) ? -1 : 1);
      const N = Math.abs(n);
      const ds = divisors(N).filter((d) => d > 1 && d < N);
      const d = r.pick(ds) * (r.chance(0.5) ? -1 : 1);
      const non = r.shuffle(Array.from({ length: N - 1 }, (_, i) => i + 2).filter((x) => N % x !== 0)).slice(0, 3).map((x) => (r.chance(0.5) ? -x : x));
      return {
        prompt: `Số nào sau đây là **ước** của ${mz(n)}?`, value: d, display: mz(d), numeric: false, distractors: non.map(mz),
        explanation: `${mz(n)} chia hết cho ${mz(d)} vì ${m(`${zp(n)}=${zp(d)}\\cdot${zp(n / d)}`)}. Các số còn lại không chia hết ${mz(n)}.`,
        hint: 'Ước của một số nguyên gồm các ước dương và số đối của chúng.',
      };
    },
  },
  {
    id: 'b17-tim-x', lessonId: L.b17, level: 'van-dung', skill: 'Tìm số chưa biết', title: 'Tìm x trong phép nhân, chia',
    make(r) {
      const b = nz(r, -9, 9) || 2;
      const x = nz(r, -15, 15);
      const mul = r.chance(0.5);
      const c = mul ? x * b : x;
      const xv = mul ? x : x * b;
      const p = mul ? `x\\cdot${zp(b)}=${zn(c)}` : `x:${zp(b)}=${zn(c)}`;
      return {
        prompt: `Tìm số nguyên ${m('x')} biết ${m(p)}.`, value: xv, display: mz(xv), numeric: true, distractors: nearInts(r, xv, [mul ? c * b : c]),
        explanation: mul ? `Thừa số chưa biết bằng tích chia cho thừa số đã biết: ${m(`x=${zp(c)}:${zp(b)}=${zn(xv)}`)}.` : `Số bị chia bằng thương nhân với số chia: ${m(`x=${zp(c)}\\cdot${zp(b)}=${zn(xv)}`)}.`,
        hint: mul ? 'Thừa số chưa biết bằng tích chia cho thừa số đã biết.' : 'Số bị chia bằng thương nhân với số chia.',
      };
    },
  },
];

/* ============================== Chương V. Tính đối xứng ============================== */
type SymShape = { name: string; fig?: ShapeName; axes: number | 'vô số'; center: boolean; note?: string };
// Theo bài 21, 22 (KNTT) – khớp phần "Ghi nhớ nhanh" trong học liệu của giáo viên.
const SYM: SymShape[] = [
  { name: 'Hình thang cân', fig: 'hinh-thang-can', axes: 1, center: false },
  { name: 'Hình chữ nhật', fig: 'hinh-chu-nhat', axes: 2, center: true, note: ' (không phải hình vuông)' },
  { name: 'Hình thoi', fig: 'hinh-thoi', axes: 2, center: true, note: ' (không phải hình vuông)' },
  { name: 'Tam giác đều', fig: 'tam-giac-deu', axes: 3, center: false },
  { name: 'Hình vuông', fig: 'hinh-vuong', axes: 4, center: true },
  { name: 'Lục giác đều', fig: 'luc-giac-deu', axes: 6, center: true },
  { name: 'Hình bình hành', fig: 'hinh-binh-hanh', axes: 0, center: true, note: ' (không phải hình chữ nhật, hình thoi)' },
  { name: 'Hình tròn', axes: 'vô số', center: true },
];
const FINITE = SYM.filter((x) => typeof x.axes === 'number');

const b21: Generator[] = [
  {
    id: 'b21-so-truc', lessonId: L.b21, level: 'co-ban', skill: 'Đếm trục đối xứng', title: 'Hình có bao nhiêu trục đối xứng',
    make(r) {
      const s = r.pick(FINITE);
      const v = s.axes as number;
      // Thẻ ghép đôi: xuôi (hình → số trục) hoặc ngược (số trục → tên hình; nhóm "ten-hinh": mỗi vòng chỉ một thẻ tên hình).
      const circle = r.chance(0.12);
      const pair = circle
        ? { left: 'Số trục đối xứng của hình tròn', right: 'Vô số' }
        : r.chance(0.3) && v !== 2
          ? { left: `Hình có đúng ${m(String(v))} trục đối xứng`, right: s.name, key: 'ten-hinh' }
          : { left: `Số trục đối xứng của ${s.name.toLowerCase()}${s.note ?? ''}`, right: m(String(v)) };
      return {
        prompt: `${s.name}${s.note ?? ''} có bao nhiêu trục đối xứng?`, value: v, numeric: true, distractors: nearNums(r, v, [v + 1, v === 0 ? 2 : v - 1, v * 2].filter((x) => x !== v)),
        figure: s.fig ? { type: 'shape', name: s.fig, seed: r.int(0, 6) } : undefined,
        explanation: `${s.name}${s.note ?? ''} có ${m(String(v))} trục đối xứng. Nhớ: thang cân ${m('1')}, chữ nhật ${m('2')}, thoi ${m('2')}, tam giác đều ${m('3')}, vuông ${m('4')}, lục giác đều ${m('6')}, bình hành ${m('0')}, hình tròn vô số.`,
        hint: 'Tưởng tượng gấp hình theo một đường thẳng: hai nửa chồng khít thì đó là một trục đối xứng.',
        pair,
      };
    },
  },
  {
    id: 'b21-tong-truc', lessonId: L.b21, level: 'van-dung', skill: 'Đếm trục đối xứng', title: 'Tổng số trục đối xứng của hai hình',
    make(r) {
      const [x, y] = r.shuffle(FINITE).slice(0, 2);
      const v = (x.axes as number) + (y.axes as number);
      return {
        prompt: `Tổng số trục đối xứng của ${x.name.toLowerCase()}${x.note ?? ''} và ${y.name.toLowerCase()}${y.note ?? ''} là bao nhiêu?`, value: v, numeric: true,
        distractors: nearNums(r, v, [v + 1, v - 1, v + 2].filter((t) => t >= 0 && t !== v)),
        explanation: `${x.name} có ${m(String(x.axes))} trục, ${y.name.toLowerCase()} có ${m(String(y.axes))} trục đối xứng. Tổng: ${m(`${x.axes}+${y.axes}=${v}`)}.`,
        hint: 'Đếm số trục đối xứng của từng hình rồi cộng lại.',
        pair: { left: `Tổng số trục đối xứng của ${x.name.toLowerCase()} và ${y.name.toLowerCase()}`, right: m(String(v)) },
      };
    },
  },
  {
    id: 'b21-nhieu-nhat', lessonId: L.b21, level: 'van-dung', skill: 'So sánh số trục đối xứng', title: 'Hình có nhiều trục đối xứng nhất',
    make(r) {
      let pick: SymShape[] = [];
      for (let k = 0; k < 50; k++) {
        pick = r.shuffle(FINITE).slice(0, 4);
        const mx = Math.max(...pick.map((x) => x.axes as number));
        if (pick.filter((x) => x.axes === mx).length === 1) break;
      }
      const best = pick.reduce((a, b) => ((a.axes as number) >= (b.axes as number) ? a : b));
      return {
        prompt: `Trong bốn hình: ${pick.map((x) => x.name.toLowerCase()).join(', ')}, hình nào có **nhiều trục đối xứng nhất**?`, value: best.name, display: best.name, numeric: false,
        distractors: pick.filter((x) => x !== best).map((x) => x.name),
        explanation: pick.map((x) => `${x.name}: ${m(String(x.axes))} trục`).join('; ') + `. Vậy ${best.name.toLowerCase()} có nhiều trục đối xứng nhất.`,
        hint: 'Đếm số trục đối xứng của từng hình rồi so sánh.',
      };
    },
  },
];

const b22: Generator[] = [
  {
    id: 'b22-khong-tam', lessonId: L.b22, level: 'co-ban', skill: 'Nhận biết hình có tâm đối xứng', title: 'Hình nào không có tâm đối xứng',
    make(r) {
      const right = r.pick(SYM.filter((x) => !x.center));
      const others = r.shuffle(SYM.filter((x) => x.center)).slice(0, 3);
      return {
        prompt: 'Hình nào sau đây **không có** tâm đối xứng?', value: right.name, display: right.name, numeric: false, distractors: others.map((x) => x.name),
        pair: { left: 'Hình không có tâm đối xứng', right: right.name, key: 'ten-hinh' },
        explanation: `Tam giác đều và hình thang cân không có tâm đối xứng: quay nửa vòng quanh bất kì điểm nào cũng không chồng khít với chính nó. ${others.map((x) => x.name).join(', ')} đều có tâm đối xứng.`,
        hint: 'Quay hình nửa vòng quanh một điểm: hình có chồng khít với chính nó không?',
      };
    },
  },
  {
    id: 'b22-vi-tri-tam', lessonId: L.b22, level: 'co-ban', skill: 'Xác định tâm đối xứng', title: 'Tâm đối xứng nằm ở đâu',
    make(r) {
      const cases = [
        { q: `Tâm đối xứng của đoạn thẳng ${m('AB')} là`, a: `trung điểm của đoạn thẳng ${m('AB')}`, w: [`điểm ${m('A')}`, `điểm ${m('B')}`, 'đoạn thẳng không có tâm đối xứng'] },
        { q: `Tâm đối xứng của hình bình hành ${m('ABCD')} là`, a: 'giao điểm của hai đường chéo', w: [`đỉnh ${m('A')}`, `trung điểm của cạnh ${m('AB')}`, 'hình bình hành không có tâm đối xứng'] },
        { q: 'Tâm đối xứng của hình tròn là', a: 'tâm của hình tròn', w: ['một điểm bất kì trên đường tròn', 'hình tròn không có tâm đối xứng'] },
        { q: `Tâm đối xứng của hình chữ nhật ${m('ABCD')} là`, a: 'giao điểm của hai đường chéo', w: [`trung điểm của cạnh ${m('AB')}`, `đỉnh ${m('C')}`, 'hình chữ nhật không có tâm đối xứng'] },
      ];
      const c = r.pick(cases);
      return { prompt: c.q, value: c.a, display: c.a, numeric: false, distractors: c.w, explanation: `${c.q.replace(' là', '')} là ${c.a}.`, hint: 'Tâm đối xứng là điểm mà quay hình nửa vòng quanh nó thì hình chồng khít với chính nó.', pair: { left: c.q.replace(' là', ''), right: c.a } };
    },
  },
  {
    id: 'b22-do-dai', lessonId: L.b22, level: 'co-ban', skill: 'Xác định tâm đối xứng', title: 'Độ dài qua tâm đối xứng',
    make(r) {
      const a = r.int(2, 15);
      const t = r.int(0, 2);
      const cases = [
        { p: `Đoạn thẳng ${m('AB')} dài ${m(String(2 * a))} cm có tâm đối xứng là điểm ${m('O')}. Đoạn ${m('OA')} dài bao nhiêu xăng-ti-mét?`, v: a, why: `Tâm đối xứng ${m('O')} là trung điểm của ${m('AB')} nên ${m(`OA=${2 * a}:2=${a}`)} cm.` },
        { p: `Hình bình hành ${m('ABCD')} có tâm đối xứng ${m('O')} và ${m(`OA=${a}`)} cm. Đường chéo ${m('AC')} dài bao nhiêu xăng-ti-mét?`, v: 2 * a, why: `${m('O')} là giao điểm hai đường chéo và là trung điểm của ${m('AC')} nên ${m(`AC=2\\cdot ${a}=${2 * a}`)} cm.` },
        { p: `Hình tròn tâm ${m('O')} có đường kính ${m(String(2 * a))} cm. Khoảng cách từ tâm đối xứng của hình tròn đến một điểm trên đường tròn bằng bao nhiêu xăng-ti-mét?`, v: a, why: `Tâm đối xứng của hình tròn là tâm ${m('O')}; khoảng cách đó bằng bán kính ${m(`${2 * a}:2=${a}`)} cm.` },
      ];
      const c = cases[t];
      return {
        prompt: c.p, value: c.v, numeric: true, distractors: nearNums(r, c.v, [c.v * 2, c.v === a ? a + 2 : a]), explanation: c.why, hint: 'Tâm đối xứng của đoạn thẳng, hình bình hành, hình tròn chia đôi các đoạn đi qua nó.',
        pair: { left: c.p.replace(/ (Đoạn|Đường chéo|Khoảng cách)[^?]*\?$/, '').replace(/\.$/, '') + (t === 0 ? `: độ dài ${m('OA')}` : t === 1 ? `: độ dài ${m('AC')}` : ': bán kính'), right: `${m(String(c.v))} cm` },
      };
    },
  },
  {
    id: 'b22-ca-hai', lessonId: L.b22, level: 'van-dung', skill: 'Trục đối xứng và tâm đối xứng', title: 'Vừa có trục vừa có tâm đối xứng',
    make(r) {
      const both = SYM.filter((x) => x.center && x.axes !== 0);
      const right = r.pick(both);
      const wrong = ['Hình bình hành', 'Tam giác đều', 'Hình thang cân'];
      return {
        prompt: 'Hình nào sau đây **vừa có trục đối xứng, vừa có tâm đối xứng**?', value: right.name, display: right.name, numeric: false, distractors: wrong,
        pair: { left: 'Hình vừa có trục đối xứng, vừa có tâm đối xứng', right: right.name, key: 'ten-hinh' },
        explanation: `${right.name} có ${right.axes === 'vô số' ? 'vô số' : m(String(right.axes))} trục đối xứng và có tâm đối xứng. Hình bình hành (thông thường) chỉ có tâm đối xứng; tam giác đều, hình thang cân chỉ có trục đối xứng.`,
        hint: 'Kiểm tra lần lượt: có trục đối xứng không? có tâm đối xứng không?',
      };
    },
  },
];

export const GENERATORS: Generator[] = [...b1, ...b2, ...b3, ...b4, ...b5, ...b6, ...b7, ...b8, ...b9, ...b10, ...b11, ...b12, ...b13, ...b14, ...b15, ...b16, ...b17, ...b18, ...b19, ...b20, ...b21, ...b22];

export function generatorsFor(lessonIds: string[], disabled: string[] = []): Generator[] {
  return GENERATORS.filter((g) => lessonIds.includes(g.lessonId) && !disabled.includes(g.id));
}

export { isPrime };
