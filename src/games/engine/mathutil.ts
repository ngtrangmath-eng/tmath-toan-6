// Hàm Toán học dùng để SINH và KIỂM TRA câu hỏi trò chơi (đáp án do máy tính, không gõ tay).

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;

export function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

export function divisors(n: number): number[] {
  const out: number[] = [];
  for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d);
  return out;
}

export function factorize(n: number): [number, number][] {
  const out: [number, number][] = [];
  let m = n;
  for (let p = 2; p * p <= m; p++) {
    let e = 0;
    while (m % p === 0) { m /= p; e++; }
    if (e) out.push([p, e]);
  }
  if (m > 1) out.push([m, 1]);
  return out;
}

/** Viết dạng LaTeX: 2^{2}\cdot 3\cdot 7 */
export function factorTex(f: [number, number][]): string {
  return f.map(([p, e]) => (e > 1 ? `${p}^{${e}}` : `${p}`)).join('\\cdot ');
}

const ROMAN: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
/** Số La Mã từ 1 đến 30 (phạm vi Toán 6). */
export function toRoman(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > 30) throw new Error('Ngoài phạm vi số La Mã của Toán 6');
  let out = '';
  let m = n;
  for (const [v, s] of ROMAN) while (m >= v) { out += s; m -= v; }
  return out;
}

export function fromRoman(s: string): number {
  const val: Record<string, number> = { I: 1, V: 5, X: 10 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const v = val[s[i]];
    const next = val[s[i + 1]] ?? 0;
    total += v < next ? -v : v;
  }
  return total;
}

/** Viết số kiểu Việt Nam trong công thức: 3\,405\,271 (tách nhóm ba chữ số như ngân hàng câu hỏi: $3\,405$). */
export function texNum(n: number): string {
  const s = String(n);
  if (s.length < 4) return s;
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
}

export const m = (tex: string) => `$${tex}$`;
export const mn = (n: number) => m(texNum(n));
