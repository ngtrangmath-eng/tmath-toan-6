// Vẽ hình học theo đúng số đo (SVG), có kí hiệu cạnh bằng nhau và góc vuông – không dùng ảnh ngoài.
import type { FigureSpec, ShapeName } from '../engine/types';
const SHAPE_A11Y: Record<ShapeName, string> = {
  'tam-giac-deu': 'hình có 3 cạnh, các cạnh có kí hiệu bằng nhau',
  'hinh-vuong': 'hình có 4 cạnh có kí hiệu bằng nhau và 4 góc vuông',
  'luc-giac-deu': 'hình có 6 cạnh có kí hiệu bằng nhau',
  'hinh-chu-nhat': 'hình có 4 góc vuông, hai cạnh kề dài khác nhau, cạnh đối bằng nhau',
  'hinh-thoi': 'hình có 4 cạnh có kí hiệu bằng nhau, không có góc vuông',
  'hinh-binh-hanh': 'hình có 4 cạnh, các cạnh đối song song và bằng nhau, không có góc vuông, hai cạnh kề dài khác nhau',
  'hinh-thang-can': 'hình có 4 cạnh, hai đáy song song dài khác nhau, hai cạnh bên có kí hiệu bằng nhau',
};

type Pt = [number, number];
const W = 260, H = 170, PAD = 26;

function fit(points: Pt[]): Pt[] {
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const s = Math.min((W - 2 * PAD) / Math.max(1e-6, maxX - minX), (H - 2 * PAD) / Math.max(1e-6, maxY - minY));
  const ox = (W - (maxX - minX) * s) / 2, oy = (H - (maxY - minY) * s) / 2;
  return points.map(([x, y]) => [ox + (x - minX) * s, oy + (y - minY) * s]);
}

const poly = (p: Pt[]) => p.map((q) => q.join(',')).join(' ');
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

/** Vạch kí hiệu cạnh bằng nhau. */
function Tick({ a, b, n = 1 }: { a: Pt; b: Pt; n?: number }) {
  const [mx, my] = mid(a, b);
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len, ux = dx / len, uy = dy / len;
  return (
    <g stroke="var(--fig-ink)" strokeWidth="1.6">
      {Array.from({ length: n }, (_, i) => {
        const off = (i - (n - 1) / 2) * 4;
        const cx = mx + ux * off, cy = my + uy * off;
        return <line key={i} x1={cx - nx * 5} y1={cy - ny * 5} x2={cx + nx * 5} y2={cy + ny * 5} />;
      })}
    </g>
  );
}

function RightAngle({ at, p1, p2 }: { at: Pt; p1: Pt; p2: Pt }) {
  const u = (p: Pt): Pt => { const dx = p[0] - at[0], dy = p[1] - at[1]; const l = Math.hypot(dx, dy) || 1; return [dx / l * 9, dy / l * 9]; };
  const a = u(p1), b = u(p2);
  return <path d={`M${at[0] + a[0]},${at[1] + a[1]} L${at[0] + a[0] + b[0]},${at[1] + a[1] + b[1]} L${at[0] + b[0]},${at[1] + b[1]}`} fill="none" stroke="var(--fig-ink)" strokeWidth="1.3" />;
}

function Label({ at, children, dy = 0 }: { at: Pt; children: string; dy?: number }) {
  return <text x={at[0]} y={at[1] + dy} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--fig-label)">{children}</text>;
}

function shapePoints(name: ShapeName, seed: number): Pt[] {
  const v = (seed % 7) / 7; // biến thể nhỏ, không xoay quá 20° để hình vẫn dễ nhận ra
  switch (name) {
    case 'tam-giac-deu': return [[0, 0.866], [0.5, 0], [1, 0.866]];
    case 'hinh-vuong': return [[0, 0], [1, 0], [1, 1], [0, 1]];
    case 'luc-giac-deu': return Array.from({ length: 6 }, (_, i) => [Math.cos((Math.PI / 3) * i), Math.sin((Math.PI / 3) * i)] as Pt);
    case 'hinh-chu-nhat': { const r = 1.6 + v * 0.6; return [[0, 0], [r, 0], [r, 1], [0, 1]]; }
    case 'hinh-thoi': { const k = 0.55 + v * 0.15; return [[0, k], [1, 0], [2, k], [1, 2 * k]]; }
    case 'hinh-binh-hanh': { const sk = 0.45 + v * 0.25; return [[sk, 0], [1.7 + sk, 0], [1.7, 1], [0, 1]]; }
    case 'hinh-thang-can': { const t = 0.35 + v * 0.15; return [[t, 0], [1.6 - t, 0], [1.6, 0.9], [0, 0.9]]; }
  }
}

export function Figure({ spec, size = 'md' }: { spec: FigureSpec; size?: 'sm' | 'md' }) {
  let pts: Pt[] = [];
  const extra: JSX.Element[] = [];
  let title = '';
  const u = (spec as { unit?: string }).unit ?? 'cm';
  if (spec.type === 'shape') {
    pts = fit(shapePoints(spec.name, spec.seed));
    title = 'Hình cần nhận biết';
    const n = pts.length;
    const sides = pts.map((p, i) => [p, pts[(i + 1) % n]] as [Pt, Pt]);
    if (['tam-giac-deu', 'hinh-vuong', 'luc-giac-deu', 'hinh-thoi'].includes(spec.name)) sides.forEach(([a, b], i) => extra.push(<Tick key={'t' + i} a={a} b={b} />));
    if (spec.name === 'hinh-chu-nhat' || spec.name === 'hinh-binh-hanh') sides.forEach(([a, b], i) => extra.push(<Tick key={'t' + i} a={a} b={b} n={i % 2 ? 2 : 1} />));
    if (spec.name === 'hinh-thang-can') { extra.push(<Tick key="l" a={pts[3]} b={pts[0]} n={2} />, <Tick key="r" a={pts[1]} b={pts[2]} n={2} />); }
    if (spec.name === 'hinh-vuong' || spec.name === 'hinh-chu-nhat') pts.forEach((p, i) => extra.push(<RightAngle key={'r' + i} at={p} p1={pts[(i + 1) % n]} p2={pts[(i + n - 1) % n]} />));
  } else if (spec.type === 'rect' || spec.type === 'square') {
    const w = spec.type === 'rect' ? spec.w : spec.a, h = spec.type === 'rect' ? spec.h : spec.a;
    pts = fit([[0, 0], [w, 0], [w, h], [0, h]]);
    title = spec.type === 'rect' ? `Hình chữ nhật ${w} × ${h} ${u}` : `Hình vuông cạnh ${w} ${u}`;
    extra.push(<Label key="w" at={mid(pts[2], pts[3])} dy={18}>{`${w} ${u}`}</Label>, <Label key="h" at={[pts[1][0] + 22, (pts[1][1] + pts[2][1]) / 2 + 4]}>{`${h} ${u}`}</Label>);
    pts.forEach((p, i) => extra.push(<RightAngle key={'r' + i} at={p} p1={pts[(i + 1) % 4]} p2={pts[(i + 3) % 4]} />));
  } else if (spec.type === 'parallelogram') {
    const sk = spec.a * 0.3;
    pts = fit([[sk, 0], [spec.a + sk, 0], [spec.a, spec.h], [0, spec.h]]);
    title = `Hình bình hành đáy ${spec.a} ${u}, cao ${spec.h} ${u}`;
    const foot: Pt = [pts[0][0], pts[3][1]];
    extra.push(<line key="h" x1={pts[0][0]} y1={pts[0][1]} x2={foot[0]} y2={foot[1]} stroke="var(--fig-aux)" strokeDasharray="5 4" strokeWidth="1.6" />,
      <RightAngle key="ra" at={foot} p1={pts[0]} p2={pts[2]} />,
      <Label key="a" at={mid(pts[2], pts[3])} dy={18}>{`${spec.a} ${u}`}</Label>, <Label key="hh" at={[pts[0][0] + 22, (pts[0][1] + foot[1]) / 2 + 4]}>{`${spec.h} ${u}`}</Label>);
  } else if (spec.type === 'rhombus') {
    pts = fit([[0, spec.d2 / 2], [spec.d1 / 2, 0], [spec.d1, spec.d2 / 2], [spec.d1 / 2, spec.d2]]);
    title = `Hình thoi, đường chéo ${spec.d1} ${u} và ${spec.d2} ${u}`;
    extra.push(<line key="d1" x1={pts[0][0]} y1={pts[0][1]} x2={pts[2][0]} y2={pts[2][1]} stroke="var(--fig-aux)" strokeDasharray="5 4" strokeWidth="1.6" />,
      <line key="d2" x1={pts[1][0]} y1={pts[1][1]} x2={pts[3][0]} y2={pts[3][1]} stroke="var(--fig-aux)" strokeDasharray="5 4" strokeWidth="1.6" />,
      <Label key="l1" at={[(pts[0][0] + pts[2][0]) / 2 + 30, pts[0][1] - 6]}>{`${spec.d1} ${u}`}</Label>,
      <Label key="l2" at={[pts[1][0] - 26, (pts[1][1] + pts[3][1]) / 2 + 22]}>{`${spec.d2} ${u}`}</Label>);
    pts.forEach((a, i) => extra.push(<Tick key={'t' + i} a={a} b={pts[(i + 1) % 4]} />));
  } else if (spec.type === 'trapezoid') {
    const off = (spec.a - spec.b) / 2;
    pts = fit([[off, 0], [off + spec.b, 0], [spec.a, spec.h], [0, spec.h]]);
    title = `Hình thang cân, đáy ${spec.a} ${u} và ${spec.b} ${u}, cao ${spec.h} ${u}`;
    const foot: Pt = [pts[0][0], pts[3][1]];
    extra.push(<line key="h" x1={pts[0][0]} y1={pts[0][1]} x2={foot[0]} y2={foot[1]} stroke="var(--fig-aux)" strokeDasharray="5 4" strokeWidth="1.6" />,
      <RightAngle key="ra" at={foot} p1={pts[0]} p2={pts[2]} />,
      <Label key="b" at={mid(pts[0], pts[1])} dy={-8}>{`${spec.b} ${u}`}</Label>, <Label key="a" at={mid(pts[2], pts[3])} dy={18}>{`${spec.a} ${u}`}</Label>,
      <Label key="hh" at={[pts[0][0] - 22, (pts[0][1] + foot[1]) / 2 + 4]}>{`${spec.h} ${u}`}</Label>,
      <Tick key="t1" a={pts[3]} b={pts[0]} />, <Tick key="t2" a={pts[1]} b={pts[2]} />);
  } else if (spec.type === 'hexagon') {
    pts = fit(Array.from({ length: 6 }, (_, i) => [Math.cos(Math.PI - (Math.PI / 3) * i), -Math.sin(Math.PI - (Math.PI / 3) * i)] as Pt));
    title = `Lục giác đều ABCDEF cạnh ${spec.a} ${u}`;
    const c = mid(pts[0], pts[3]);
    pts.forEach((p, i) => extra.push(<line key={'s' + i} x1={c[0]} y1={c[1]} x2={p[0]} y2={p[1]} stroke="var(--fig-aux)" strokeDasharray="4 4" strokeWidth="1.2" />));
    'ABCDEF'.split('').forEach((ch, i) => { const p = pts[i]; extra.push(<Label key={ch} at={[p[0] + (p[0] - c[0]) * 0.18, p[1] + (p[1] - c[1]) * 0.18 + 5]}>{ch}</Label>); });
    extra.push(<Label key="o" at={[c[0] + 10, c[1] - 6]}>O</Label>, <Label key="a" at={mid(pts[0], pts[1])} dy={-10}>{`${spec.a} ${u}`}</Label>);
  }
  // Mô tả cho trình đọc màn hình: nêu đặc điểm nhìn thấy được, không nói tên hình (để không lộ đáp án).
  const name = spec.type === 'shape' ? `Hình vẽ cần nhận biết: ${SHAPE_A11Y[spec.name]}` : title;
  return (
    <svg className={`gw-figure gw-figure-${size}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={name}>
      <defs>
        <linearGradient id="figfill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--fig-fill-a)" /><stop offset="1" stopColor="var(--fig-fill-b)" /></linearGradient>
      </defs>
      <polygon points={poly(pts.map(([x, y]) => [x + 5, y + 6]))} fill="var(--fig-shadow)" />
      <polygon points={poly(pts)} fill="url(#figfill)" stroke="var(--fig-ink)" strokeWidth="2.4" strokeLinejoin="round" />
      {extra}
    </svg>
  );
}
