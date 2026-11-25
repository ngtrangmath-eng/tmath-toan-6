// Hình minh họa "3D mềm" tự vẽ bằng SVG cho TMath (chủ đề Toán học). Không dùng ảnh ngoài nên không vướng bản quyền,
// nhẹ, sắc nét mọi kích thước. Mỗi hình dùng id gradient riêng (useId) để có thể đặt nhiều hình trên một trang.
import { useId } from 'react';

const C = {
  indigo: ['#f58db5', '#e8336e', '#7a1240'],
  violet: ['#f17aa8', '#d6246e', '#9d1550'],
  sky: ['#7DD3FC', '#38BDF8', '#0369A1'],
  mint: ['#6EE7B7', '#34D399', '#047857'],
  amber: ['#FDE68A', '#FBBF24', '#B45309'],
  rose: ['#FECDD3', '#FB7185', '#BE123C'],
};
type Tone = keyof typeof C;

function useIds() {
  return useId().replace(/[^a-zA-Z0-9]/g, '');
}

/** Bóng mềm dưới vật thể. */
function Shadow({ id, cx, cy, rx, ry = rx * 0.22 }: { id: string; cx: number; cy: number; rx: number; ry?: number }) {
  return (
    <>
      <defs>
        <radialGradient id={`sh${id}`}><stop offset="0" stopColor="#5c0f31" stopOpacity=".28" /><stop offset="1" stopColor="#5c0f31" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#sh${id})`} />
    </>
  );
}

function LinearDefs({ id, tone, angle = 'v' }: { id: string; tone: Tone; angle?: 'v' | 'd' }) {
  const [a, b, c] = C[tone];
  return (
    <linearGradient id={id} x1="0" y1="0" x2={angle === 'd' ? '1' : '0'} y2="1">
      <stop offset="0" stopColor={a} /><stop offset=".55" stopColor={b} /><stop offset="1" stopColor={c} />
    </linearGradient>
  );
}

/* Nhân vật: dùng Robot T chính thức (components/RobotT.tsx) – không vẽ robot khác. */

export function Cube3D({ size = 72, tone = 'sky' as Tone }: { size?: number; tone?: Tone }) {
  const i = useIds();
  const [a, b, c] = C[tone];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <Shadow id={i} cx={50} cy={93} rx={34} ry={6} />
      <path d="M50 10 L86 28 L50 46 L14 28 Z" fill={a} />
      <path d="M14 28 L50 46 L50 88 L14 70 Z" fill={b} />
      <path d="M86 28 L50 46 L50 88 L86 70 Z" fill={c} />
      <path d="M50 10 L86 28 L50 46 L14 28 Z" fill="#fff" opacity=".25" />
    </svg>
  );
}

export function Sphere3D({ size = 64, tone = 'violet' as Tone }: { size?: number; tone?: Tone }) {
  const i = useIds();
  const [a, b, c] = C[tone];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs><radialGradient id={`s${i}`} cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" /><stop offset=".18" stopColor={a} /><stop offset=".6" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient></defs>
      <Shadow id={i} cx={50} cy={92} rx={30} ry={6} />
      <circle cx="50" cy="46" r="38" fill={`url(#s${i})`} />
    </svg>
  );
}

export function Pyramid3D({ size = 72, tone = 'mint' as Tone }: { size?: number; tone?: Tone }) {
  const i = useIds();
  const [a, b, c] = C[tone];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <Shadow id={i} cx={50} cy={90} rx={36} ry={6} />
      <path d="M50 8 L12 78 L50 88 Z" fill={a} />
      <path d="M50 8 L88 78 L50 88 Z" fill={c} />
      <path d="M50 8 L50 88" stroke={b} strokeWidth="1" />
    </svg>
  );
}

/** Ô số/kí hiệu dạng khối 3D, ví dụ π, +, 7. */
export function Tile3D({ label, size = 64, tone = 'amber' as Tone }: { label: string; size?: number; tone?: Tone }) {
  const i = useIds();
  const [a, b, c] = C[tone];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs><LinearDefs id={`t${i}`} tone={tone} angle="d" /></defs>
      <Shadow id={i} cx={50} cy={93} rx={32} ry={6} />
      <rect x="14" y="18" width="72" height="72" rx="20" fill={c} />
      <rect x="14" y="10" width="72" height="72" rx="20" fill={`url(#t${i})`} />
      <rect x="20" y="14" width="60" height="26" rx="13" fill="#fff" opacity=".22" />
      <text x="50" y="62" textAnchor="middle" fontSize="40" fontWeight="800" fill="#fff" fontFamily="Be Vietnam Pro, system-ui, sans-serif" style={{ paintOrder: 'stroke' }} stroke={b} strokeWidth="1">{label}</text>
      <circle cx="74" cy="22" r="0" fill={a} />
    </svg>
  );
}

export function Ruler3D({ size = 110 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size * 0.45} viewBox="0 0 220 100" aria-hidden="true">
      <defs><LinearDefs id={`r${i}`} tone="amber" /></defs>
      <Shadow id={i} cx={110} cy={90} rx={92} ry={7} />
      <g transform="rotate(-8 110 50)">
        <rect x="16" y="34" width="190" height="40" rx="10" fill="#B45309" />
        <rect x="16" y="28" width="190" height="40" rx="10" fill={`url(#r${i})`} />
        {Array.from({ length: 17 }, (_, k) => <rect key={k} x={30 + k * 10.5} y="30" width="2.4" height={k % 5 === 0 ? 18 : 10} rx="1.2" fill="#78350F" opacity=".7" />)}
      </g>
    </svg>
  );
}

export function Compass3D({ size = 84 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs><LinearDefs id={`c${i}`} tone="indigo" /></defs>
      <Shadow id={i} cx={50} cy={94} rx={30} ry={5} />
      <path d="M50 20 L24 88" stroke={`url(#c${i})`} strokeWidth="9" strokeLinecap="round" />
      <path d="M50 20 L76 88" stroke="#b01e5c" strokeWidth="9" strokeLinecap="round" />
      <path d="M33 62 Q50 70 67 62" stroke="#94A3B8" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="18" r="11" fill="#FBBF24" />
      <circle cx="46" cy="14" r="3.5" fill="#fff" opacity=".8" />
      <path d="M76 88 L79 96" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Trophy3D({ size = 84 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs><LinearDefs id={`g${i}`} tone="amber" angle="d" /></defs>
      <Shadow id={i} cx={50} cy={94} rx={28} ry={5} />
      <path d="M28 22 H14 Q12 44 32 46" stroke="#F59E0B" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M72 22 H86 Q88 44 68 46" stroke="#D97706" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M26 14 H74 V36 A24 24 0 0 1 26 36 Z" fill={`url(#g${i})`} />
      <rect x="44" y="58" width="12" height="14" fill="#D97706" />
      <rect x="30" y="72" width="40" height="14" rx="5" fill="#b01e5c" />
      <rect x="30" y="72" width="40" height="6" rx="3" fill="#ec4f8f" />
      <path d="M38 20 Q37 34 46 42" stroke="#fff" strokeWidth="4" opacity=".5" fill="none" strokeLinecap="round" />
      <path d="M50 22 l3 6 6.5 1-4.7 4.5 1.1 6.5L50 37l-5.9 3 1.1-6.5-4.7-4.5 6.5-1z" fill="#fff" opacity=".9" />
    </svg>
  );
}

export function Star3D({ size = 56, tone = 'amber' as Tone }: { size?: number; tone?: Tone }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs><LinearDefs id={`st${i}`} tone={tone} angle="d" /></defs>
      <path d="M50 8 L62 36 L92 38 L69 57 L77 88 L50 71 L23 88 L31 57 L8 38 L38 36 Z" fill={`url(#st${i})`} stroke={C[tone][2]} strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 18 L57 36 L40 37 Z" fill="#fff" opacity=".45" />
    </svg>
  );
}

/* ---------------- Minh họa cho từng phân hệ ---------------- */
export function BooksArt({ size = 96 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs><LinearDefs id={`a${i}`} tone="indigo" angle="d" /><LinearDefs id={`b${i}`} tone="sky" angle="d" /><LinearDefs id={`c${i}`} tone="violet" angle="d" /></defs>
      <Shadow id={i} cx={60} cy={110} rx={46} ry={7} />
      <rect x="18" y="80" width="84" height="22" rx="6" fill={`url(#a${i})`} />
      <rect x="22" y="84" width="76" height="6" rx="3" fill="#fff" opacity=".9" />
      <rect x="24" y="58" width="76" height="22" rx="6" fill={`url(#b${i})`} />
      <rect x="28" y="62" width="68" height="6" rx="3" fill="#fff" opacity=".9" />
      <g transform="rotate(-10 60 40)"><rect x="30" y="30" width="66" height="26" rx="6" fill={`url(#c${i})`} /><rect x="34" y="35" width="58" height="6" rx="3" fill="#fff" opacity=".9" /></g>
      <circle cx="96" cy="22" r="12" fill="#FBBF24" /><text x="96" y="27" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="Be Vietnam Pro, sans-serif">+</text>
    </svg>
  );
}

export function TargetArt({ size = 96 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <Shadow id={i} cx={56} cy={110} rx={40} ry={7} />
      <circle cx="56" cy="60" r="44" fill="#fde3ee" /><circle cx="56" cy="56" r="44" fill="#fff" stroke="#f8c9dc" strokeWidth="3" />
      <circle cx="56" cy="56" r="31" fill="#38BDF8" /><circle cx="56" cy="56" r="19" fill="#fff" /><circle cx="56" cy="56" r="9" fill="#b01e5c" />
      <path d="M58 54 L100 20" stroke="#d6246e" strokeWidth="6" strokeLinecap="round" />
      <path d="M96 12 L110 14 L104 26 Z" fill="#FBBF24" /><path d="M92 18 L104 20 L98 30 Z" fill="#F59E0B" />
    </svg>
  );
}

export function ClipboardArt({ size = 96 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs><LinearDefs id={`m${i}`} tone="mint" angle="d" /></defs>
      <Shadow id={i} cx={60} cy={112} rx={40} ry={6} />
      <rect x="26" y="20" width="70" height="88" rx="14" fill="#f8c9dc" />
      <rect x="22" y="14" width="70" height="88" rx="14" fill="#fff" stroke="#fde3ee" strokeWidth="3" />
      <rect x="40" y="8" width="34" height="14" rx="7" fill="#b01e5c" />
      {[36, 56, 76].map((y, k) => (
        <g key={y}><rect x="34" y={y} width="12" height="12" rx="4" fill={k < 2 ? `url(#m${i})` : '#fde3ee'} />{k < 2 && <path d={`M37 ${y + 6} l3 3 5-6`} stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />}<rect x="52" y={y + 3} width="30" height="6" rx="3" fill="#fde3ee" /></g>
      ))}
      <circle cx="94" cy="88" r="16" fill="#FBBF24" /><path d="M86 88 l6 6 10-11" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChestArt3D({ size = 120, open = false }: { size?: number; open?: boolean }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 140 120" aria-hidden="true">
      <defs>
        <linearGradient id={`w${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0609a" /><stop offset="1" stopColor="#b01e5c" /></linearGradient>
        <linearGradient id={`l${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f17aa8" /><stop offset="1" stopColor="#b8185a" /></linearGradient>
        <radialGradient id={`gl${i}`}><stop offset="0" stopColor="#FDE68A" stopOpacity=".95" /><stop offset="1" stopColor="#FDE68A" stopOpacity="0" /></radialGradient>
      </defs>
      <Shadow id={i} cx={70} cy={112} rx={56} ry={7} />
      <ellipse cx="70" cy="56" rx="62" ry="40" fill={`url(#gl${i})`} opacity={open ? 1 : 0.5} />
      <rect x="18" y="56" width="104" height="52" rx="12" fill={`url(#w${i})`} />
      <rect x="18" y="74" width="104" height="8" fill="#7a1240" opacity=".35" />
      <g transform={open ? 'rotate(-18 22 58)' : undefined}>
        <path d="M18 60 Q18 22 70 22 Q122 22 122 60 Z" fill={`url(#l${i})`} />
        <path d="M34 40 Q46 30 66 29" stroke="#fff" strokeWidth="5" opacity=".35" fill="none" strokeLinecap="round" />
      </g>
      <rect x="58" y="62" width="24" height="26" rx="6" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
      <circle cx="70" cy="73" r="3.5" fill="#B45309" /><rect x="68.5" y="74" width="3" height="7" rx="1.5" fill="#B45309" />
      <circle cx="30" cy="20" r="5" fill="#38BDF8" /><circle cx="114" cy="16" r="4" fill="#34D399" /><path d="M118 34 l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FBBF24" />
    </svg>
  );
}

export function TutorArt({ size = 96 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs><LinearDefs id={`v${i}`} tone="violet" angle="d" /><LinearDefs id={`s${i}`} tone="sky" angle="d" /></defs>
      <Shadow id={i} cx={60} cy={112} rx={42} ry={6} />
      <path d="M14 22 h62 a12 12 0 0 1 12 12 v26 a12 12 0 0 1 -12 12 H40 l-14 12 v-12 h-12 a12 12 0 0 1 -12 -12 V34 a12 12 0 0 1 12 -12z" fill={`url(#v${i})`} />
      <circle cx="30" cy="47" r="5" fill="#fff" /><circle cx="46" cy="47" r="5" fill="#fff" /><circle cx="62" cy="47" r="5" fill="#fff" />
      <path d="M58 58 h46 a10 10 0 0 1 10 10 v20 a10 10 0 0 1 -10 10 h-8 v10 l-12 -10 h-26 a10 10 0 0 1 -10 -10 v-20 a10 10 0 0 1 10 -10z" fill={`url(#s${i})`} />
      <text x="81" y="86" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" fontFamily="Be Vietnam Pro, sans-serif">?</text>
    </svg>
  );
}

export function ProfileArt({ size = 96 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs><LinearDefs id={`p${i}`} tone="indigo" angle="d" /></defs>
      <Shadow id={i} cx={60} cy={112} rx={44} ry={6} />
      <rect x="14" y="24" width="84" height="80" rx="16" fill="#fff" stroke="#fde3ee" strokeWidth="3" />
      <circle cx="40" cy="50" r="12" fill={`url(#p${i})`} />
      <rect x="58" y="42" width="30" height="6" rx="3" fill="#f8c9dc" /><rect x="58" y="54" width="20" height="6" rx="3" fill="#fde3ee" />
      <rect x="28" y="84" width="10" height="10" rx="3" fill="#38BDF8" /><rect x="44" y="76" width="10" height="18" rx="3" fill="#d6246e" /><rect x="60" y="68" width="10" height="26" rx="3" fill="#34D399" /><rect x="76" y="72" width="10" height="22" rx="3" fill="#b01e5c" />
      <circle cx="98" cy="28" r="16" fill="#FBBF24" /><path d="M98 18 l3 6 6.5 1-4.7 4.5 1.1 6.5L98 33l-5.9 3 1.1-6.5-4.7-4.5 6.5-1z" fill="#fff" />
    </svg>
  );
}

/** Logo TMath theo ảnh mẫu: khối vuông bo tròn màu hồng, chữ T trắng. */
export function Logo({ size = 36 }: { size?: number }) {
  const i = useIds();
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={`lg${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6ba3" /><stop offset=".55" stopColor="#e8336e" /><stop offset="1" stopColor="#c81d5a" /></linearGradient>
        <linearGradient id={`lh${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".42" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect x="1" y="2.5" width="38" height="36.5" rx="10" fill="#7a1240" />
      <rect x="1" y="1" width="38" height="36" rx="10" fill={`url(#lg${i})`} />
      <rect x="3.5" y="3" width="33" height="15" rx="8" fill={`url(#lh${i})`} />
      <path d="M11.5 12.5 H28.5 M20 12.5 V29" stroke="#fff" strokeWidth="5.6" strokeLinecap="round" />
    </svg>
  );
}
