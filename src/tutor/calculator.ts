/** A bounded arithmetic parser for the AI's calculator tool. Never uses eval or Function. */
export function calculate(expression: string): number {
  const input = expression.replace(/\s/g, '').replace(/,/g, '.').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-');
  if (!input || input.length > 180 || /[^\d.()+*/^\-]/.test(input)) throw new Error('Biểu thức không hợp lệ.');
  const tokens = input.match(/(?:\d+(?:\.\d+)?|\.\d+)|[()+*/^\-]/g) ?? [];
  if (tokens.join('') !== input || tokens.length > 70) throw new Error('Biểu thức quá dài hoặc thiếu dữ kiện.');
  let pos = 0;
  let depth = 0;
  const bounded = (value: number) => { if (!Number.isFinite(value) || Math.abs(value) > 1e15) throw new Error('Kết quả vượt giới hạn tính toán.'); return value; };
  function primary(): number {
    if (++depth > 20) throw new Error('Biểu thức lồng quá sâu.');
    let value: number;
    if (tokens[pos] === '(') { pos++; value = sum(); if (tokens[pos++] !== ')') throw new Error('Thiếu dấu ngoặc.'); }
    else { const token = tokens[pos++]; if (!token || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(token)) throw new Error('Thiếu số.'); value = bounded(Number(token)); }
    depth--; return value;
  }
  function power(): number { const value = primary(); if (tokens[pos] !== '^') return value; pos++; const exponent = unary(); if (Math.abs(exponent) > 20) throw new Error('Số mũ vượt giới hạn.'); return bounded(value ** exponent); }
  function unary(): number { if (tokens[pos] === '+') { pos++; return unary(); } if (tokens[pos] === '-') { pos++; return -unary(); } return power(); }
  function product(): number { let value = unary(); while (tokens[pos] === '*' || tokens[pos] === '/') { const op = tokens[pos++], next = unary(); if (op === '/' && next === 0) throw new Error('Không thể chia cho 0.'); value = bounded(op === '*' ? value * next : value / next); } return value; }
  function sum(): number { let value = product(); while (tokens[pos] === '+' || tokens[pos] === '-') { const op = tokens[pos++], next = product(); value = bounded(op === '+' ? value + next : value - next); } return value; }
  const result = sum(); if (pos !== tokens.length) throw new Error('Biểu thức chưa hoàn chỉnh.'); return Number(result.toPrecision(14));
}
