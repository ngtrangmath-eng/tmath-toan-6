// Kiểm tra hình ghép từ ô vuông (Kiến trúc sư nhí): diện tích, chu vi, liền mạch, không thủng, là hình chữ nhật.
import type { CellsTask } from './types';

export interface CellsCheck {
  ok: boolean;
  area: number;
  perimeter: number;
  connected: boolean;
  holes: boolean;
  rect: boolean;
  width: number;
  height: number;
}

export function measureCells(cols: number, rows: number, input: number[]): Omit<CellsCheck, 'ok'> {
  const set = new Set(input.filter((c) => Number.isInteger(c) && c >= 0 && c < cols * rows));
  const cells = [...set];
  const has = (x: number, y: number) => x >= 0 && y >= 0 && x < cols && y < rows && set.has(y * cols + x);
  let perimeter = 0;
  for (const c of cells) {
    const x = c % cols, y = Math.floor(c / cols);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!has(x + dx, y + dy)) perimeter++;
  }
  // Liền mạch (4 hướng)
  let connected = cells.length > 0;
  if (cells.length) {
    const seen = new Set([cells[0]]);
    const st = [cells[0]];
    while (st.length) {
      const c = st.pop()!;
      const x = c % cols, y = Math.floor(c / cols);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = (y + dy) * cols + (x + dx);
        if (has(x + dx, y + dy) && !seen.has(n)) { seen.add(n); st.push(n); }
      }
    }
    connected = seen.size === cells.length;
  }
  // Lỗ thủng: ô trống không nối được ra ngoài lưới (lưới mở rộng thêm một viền).
  const W = cols + 2, H = rows + 2;
  const filled = (x: number, y: number) => has(x - 1, y - 1);
  const out = new Set<number>([0]);
  const st = [0];
  while (st.length) {
    const c = st.pop()!;
    const x = c % W, y = Math.floor(c / W);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (!out.has(n) && !filled(nx, ny)) { out.add(n); st.push(n); }
    }
  }
  const emptyTotal = W * H - cells.length;
  const holes = out.size !== emptyTotal;
  const xs = cells.map((c) => c % cols), ys = cells.map((c) => Math.floor(c / cols));
  const width = cells.length ? Math.max(...xs) - Math.min(...xs) + 1 : 0;
  const height = cells.length ? Math.max(...ys) - Math.min(...ys) + 1 : 0;
  return { area: cells.length, perimeter, connected, holes, rect: cells.length > 0 && width * height === cells.length, width, height };
}

export function checkCells(task: CellsTask, input: number[]): CellsCheck {
  const r = measureCells(task.cols, task.rows, input);
  const ok = r.connected && !r.holes && r.area === task.area && r.perimeter === task.perimeter && (!task.rect || r.rect);
  return { ...r, ok };
}

/** Nhận xét khi hình chưa đạt (không cho đáp án, chỉ chỉ ra điều cần sửa). */
export function cellsHint(task: CellsTask, c: Omit<CellsCheck, 'ok'>): string {
  if (!c.area) return 'Em chưa tô ô nào. Chạm hoặc kéo trên lưới để ghép hình.';
  if (!c.connected) return 'Các ô cần liền nhau thành một hình (chung cạnh, không rời rạc).';
  if (c.holes) return 'Hình đang có lỗ thủng bên trong. Hãy lấp kín.';
  const parts = [`Hình của em có diện tích ${c.area} cm² và chu vi ${c.perimeter} cm.`];
  if (task.rect && !c.rect) parts.push('Đề yêu cầu một hình chữ nhật kín (các hàng dài bằng nhau).');
  if (c.area !== task.area) parts.push(c.area < task.area ? 'Cần thêm ô.' : 'Cần bớt ô.');
  else if (c.perimeter !== task.perimeter) parts.push(c.perimeter < task.perimeter ? 'Diện tích đúng rồi, hãy kéo dài hình ra để chu vi lớn hơn.' : 'Diện tích đúng rồi, hãy gom hình gọn lại để chu vi nhỏ hơn.');
  return parts.join(' ');
}
