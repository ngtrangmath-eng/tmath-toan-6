// Phòng học Toán (minh họa SVG tự vẽ theo ảnh mẫu): cửa sổ có rèm, bảng xanh có công thức, chậu cây, bàn với laptop TMath.
// Robot T (ảnh chính thức) đứng trước bàn – truyền vào qua `robot`.
import type { ReactNode } from 'react';

export function ClassroomScene({ robot }: { robot: ReactNode }) {
  return (
    <div className="classroom" aria-hidden="true">
      <svg className="classroom-bg" viewBox="0 0 760 480" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="cr-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3ee" /><stop offset="1" stopColor="#ffd0e1" /></linearGradient>
          <linearGradient id="cr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dff3ff" /><stop offset="1" stopColor="#f4fbff" /></linearGradient>
          <linearGradient id="cr-board" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f5e4e" /><stop offset="1" stopColor="#244c3f" /></linearGradient>
          <linearGradient id="cr-desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdbe8" /><stop offset="1" stopColor="#f6bfd3" /></linearGradient>
          <linearGradient id="cr-lap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb3cf" /><stop offset="1" stopColor="#ec5a92" /></linearGradient>
          <radialGradient id="cr-leaf" cx=".3" cy=".3" r=".9"><stop offset="0" stopColor="#a3e07a" /><stop offset="1" stopColor="#4c9a3a" /></radialGradient>
        </defs>
        <rect width="760" height="480" fill="url(#cr-wall)" />
        {/* Cửa sổ */}
        <g>
          <rect x="150" y="18" width="250" height="250" rx="8" fill="#fff" />
          <rect x="160" y="28" width="230" height="230" fill="url(#cr-sky)" />
          {[[190, 80, 46], [235, 60, 40], [300, 92, 52], [350, 70, 38], [210, 140, 36], [330, 150, 42]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#8fd16a' : '#b6e38f'} opacity=".85" />
          ))}
          <rect x="272" y="28" width="6" height="230" fill="#fff" />
          <rect x="160" y="140" width="230" height="6" fill="#fff" />
          <path d="M140 10 Q175 140 150 300 L120 300 L120 10 Z" fill="#ffc2d8" />
          <path d="M410 10 Q375 140 400 300 L430 300 L430 10 Z" fill="#ffc2d8" />
          <rect x="112" y="6" width="326" height="8" rx="4" fill="#f59ab9" />
        </g>
        {/* Bảng xanh */}
        <g>
          <rect x="520" y="40" width="240" height="210" rx="6" fill="#c98a5e" />
          <rect x="530" y="50" width="230" height="190" fill="url(#cr-board)" />
          <g fill="none" stroke="#f4f4ee" strokeWidth="2.4" strokeLinejoin="round">
            <path d="M556 86 L556 132 L604 132 Z" />
            <path d="M556 124 h8 v8" strokeWidth="1.6" />
            <path d="M552 196 L568 168 L612 168 L628 196 Z" />
          </g>
          <g fill="#f4f4ee" fontFamily="'Pangolin', cursive" fontSize="20">
            <text x="545" y="114">a</text><text x="590" y="102">c</text><text x="574" y="150">b</text>
            <text x="626" y="104">S = ½ab</text>
            <text x="612" y="214">P = 2(a+b)</text>
          </g>
          <rect x="560" y="236" width="40" height="5" rx="2" fill="#fff" opacity=".8" />
        </g>
        {/* Bàn */}
        <path d="M0 360 H760 V480 H0 Z" fill="url(#cr-desk)" />
        <path d="M0 360 H760" stroke="#f3a8c4" strokeWidth="4" />
        {/* Laptop TMath */}
        <g transform="translate(150 268)">
          <path d="M8 0 H156 a8 8 0 0 1 8 8 V96 H0 V8 a8 8 0 0 1 8 -8 Z" fill="url(#cr-lap)" />
          <rect x="62" y="26" width="40" height="40" rx="10" fill="#fff" />
          <path d="M72 38 H92 M82 38 V58" stroke="#e8336e" strokeWidth="6" strokeLinecap="round" />
          <text x="82" y="86" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="'Be Vietnam Pro', sans-serif">TMath</text>
          <path d="M-14 96 H178 L166 110 H-2 Z" fill="#f58db5" />
        </g>
        {/* Ống bút */}
        <g transform="translate(360 318)">
          <rect x="4" y="18" width="40" height="46" rx="6" fill="#ffc2d8" />
          {[['#3b82f6', 8], ['#f59e0b', 16], ['#10b981', 24], ['#e8336e', 32]].map(([c, x], i) => (
            <rect key={i} x={x as number} y={-4 + (i % 2) * 6} width="5" height="28" rx="2" fill={c as string} />
          ))}
        </g>
        {/* Chậu cây */}
        <g transform="translate(712 268) scale(0.8)">
          {[[-30, -20, -40], [10, -40, 20], [30, -10, 50], [-10, -50, -10], [-40, 10, -60], [40, 20, 70]].map(([x, y, rot], i) => (
            <ellipse key={i} cx={x} cy={y} rx="16" ry="34" transform={`rotate(${rot} ${x} ${y})`} fill="url(#cr-leaf)" />
          ))}
          <path d="M-36 60 H36 L28 112 H-28 Z" fill="#fff" />
          <path d="M0 96 c-10 -8 -14 -16 -8 -21 c4 -3 8 -1 8 3 c0 -4 4 -6 8 -3 c6 5 2 13 -8 21 z" fill="#f472b6" />
        </g>
      </svg>
      <div className="classroom-robot hero-robot">{robot}</div>
    </div>
  );
}
