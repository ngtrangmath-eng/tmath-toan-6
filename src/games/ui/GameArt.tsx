// Minh họa 2.5D cho thẻ trò chơi (SVG tự vẽ, không dùng hình có bản quyền).
import type { GameId } from '../engine/types';
import { ChestArt3D } from '../../components/Illustrations';

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0609a" /><stop offset="1" stopColor="#b01e5c" /></linearGradient>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#67e8f9" /><stop offset="1" stopColor="#e8336e" /></linearGradient>
      <linearGradient id={`${id}-c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor="#f59e0b" /></linearGradient>
      <linearGradient id={`${id}-d`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6ee7b7" /><stop offset="1" stopColor="#059669" /></linearGradient>
      <linearGradient id={`${id}-e`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fda4af" /><stop offset="1" stopColor="#e11d48" /></linearGradient>
      <radialGradient id={`${id}-g`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" stopOpacity="0.9" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
    </defs>
  );
}

export function GameArt({ id, size = 150 }: { id: GameId; size?: number }) {
  if (id === 'ruong-bi-mat') return <ChestArt3D size={size} open />;
  const k = 'ga-' + id;
  const common = { width: size, height: size * 0.8, viewBox: '0 0 200 160', 'aria-hidden': true as const, className: 'gw-art-svg' };
  switch (id) {
    case 'du-hanh-vu-tru':
      return (
        <svg {...common}><Defs id={k} />
          <circle cx="150" cy="40" r="26" fill={`url(#${k}-a)`} /><ellipse cx="150" cy="40" rx="42" ry="9" fill="none" stroke="#f6a9c7" strokeWidth="4" transform="rotate(-18 150 40)" />
          <circle cx="40" cy="120" r="18" fill={`url(#${k}-b)`} /><circle cx="40" cy="120" r="18" fill={`url(#${k}-g)`} />
          {[[20, 30], [70, 18], [110, 90], [180, 110], [95, 140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" fill="#f4a3c4" />)}
          <path d="M60 118 L72 64 Q100 18 128 64 L140 118 Z" fill="#f8fafc" stroke="#7a1240" strokeWidth="3" transform="rotate(30 100 90)" />
          <g transform="rotate(30 100 90)"><circle cx="100" cy="66" r="11" fill={`url(#${k}-b)`} stroke="#7a1240" strokeWidth="3" /><path d="M86 118 L100 146 L114 118 Z" fill={`url(#${k}-c)`} /></g>
        </svg>
      );
    case 'me-cung':
      return (
        <svg {...common}><Defs id={k} />
          <path d="M100 18 L182 62 L100 106 L18 62 Z" fill="#fde8f1" stroke="#d6246e" strokeWidth="2" />
          <path d="M18 62 L100 106 L100 130 L18 86 Z" fill="#f17aa8" /><path d="M182 62 L100 106 L100 130 L182 86 Z" fill="#d6246e" />
          {[['M48 54 L100 82', ''], ['M72 40 L124 68', ''], ['M100 34 L152 62', ''], ['M60 72 L84 60', ''], ['M116 50 L140 38', '']].map(([d], i) => <path key={i} d={d} stroke={`url(#${k}-a)`} strokeWidth="7" strokeLinecap="round" />)}
          <circle cx="46" cy="64" r="7" fill={`url(#${k}-c)`} /><path d="M146 70 l12 -6 v10 l-12 6 z" fill="#10b981" />
        </svg>
      );
    case 'kien-truc-su':
      return (
        <svg {...common}><Defs id={k} />
          <path d="M40 120 L100 150 L160 120 L100 90 Z" fill="#d1fae5" />
          <g><path d="M60 96 L90 111 L90 81 L60 66 Z" fill="#34d399" /><path d="M90 111 L120 96 L120 66 L90 81 Z" fill="#059669" /><path d="M60 66 L90 81 L120 66 L90 51 Z" fill="#6ee7b7" /></g>
          <g><path d="M110 108 L132 119 L132 97 L110 86 Z" fill="#f58db5" /><path d="M132 119 L154 108 L154 86 L132 97 Z" fill="#e8336e" /><path d="M110 86 L132 97 L154 86 L132 75 Z" fill="#f9bad3" /></g>
          <path d="M70 52 L100 18 L130 52 Z" fill={`url(#${k}-c)`} stroke="#b45309" strokeWidth="2" />
          <rect x="20" y="30" width="56" height="10" rx="2" fill="#fbbf24" transform="rotate(-25 48 35)" />
        </svg>
      );
    case 'duong-dua':
      return (
        <svg {...common}><Defs id={k} />
          <path d="M10 140 Q100 60 190 140" fill="none" stroke="#cbd5e1" strokeWidth="34" /><path d="M10 140 Q100 60 190 140" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="10 10" />
          <g transform="translate(70 70) rotate(-12)"><rect x="0" y="12" width="70" height="24" rx="10" fill={`url(#${k}-e)`} /><path d="M16 12 Q30 -4 50 12 Z" fill="#fecdd3" /><circle cx="16" cy="38" r="9" fill="#1e293b" /><circle cx="54" cy="38" r="9" fill="#1e293b" /><circle cx="16" cy="38" r="3.5" fill="#cbd5e1" /><circle cx="54" cy="38" r="3.5" fill="#cbd5e1" /></g>
          <path d="M40 92 h22 M34 102 h24 M44 82 h16" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(160 40)"><rect x="0" y="0" width="4" height="40" fill="#334155" /><rect x="4" y="0" width="24" height="16" fill="#0f172a" /><rect x="4" y="0" width="8" height="8" fill="#fff" /><rect x="20" y="0" width="8" height="8" fill="#fff" /><rect x="12" y="8" width="8" height="8" fill="#fff" /></g>
        </svg>
      );
    case 'thap-thu-thach':
      return (
        <svg {...common}><Defs id={k} />
          {[0, 1, 2, 3].map((i) => {
            const w = 90 - i * 16, x = 100 - w / 2, y = 128 - i * 28;
            return <g key={i}><path d={`M${x} ${y} h${w} l-6 -24 h${-(w - 12)} z`} fill={i === 3 ? `url(#${k}-c)` : i % 2 ? `url(#${k}-b)` : `url(#${k}-a)`} /><rect x={x + 6} y={y - 24} width={w - 12} height="4" fill="#fff" opacity="0.35" /></g>;
          })}
          <path d="M100 6 L104 18 L117 18 L106 25 L110 38 L100 30 L90 38 L94 25 L83 18 L96 18 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
        </svg>
      );
    case 'ghep-doi':
      return (
        <svg {...common}><Defs id={k} />
          <g transform="rotate(-10 70 80)"><rect x="30" y="30" width="72" height="96" rx="14" fill={`url(#${k}-a)`} /><text x="66" y="88" textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff">2³</text></g>
          <g transform="rotate(10 130 80)"><rect x="98" y="30" width="72" height="96" rx="14" fill={`url(#${k}-e)`} /><text x="134" y="88" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff">8</text></g>
          <path d="M84 132 Q100 150 116 132" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" /><circle cx="100" cy="20" r="7" fill="#fde047" />
        </svg>
      );
    case 'tham-tu':
      return (
        <svg {...common}><Defs id={k} />
          <rect x="22" y="40" width="96" height="96" rx="14" fill="#fff0f5" stroke="#0891b2" strokeWidth="3" />
          {['3', '7', '?', '15'].map((t, i) => <text key={i} x={44 + (i % 2) * 48} y={78 + Math.floor(i / 2) * 40} textAnchor="middle" fontSize="22" fontWeight="800" fill={t === '?' ? '#e11d48' : '#0e7490'}>{t}</text>)}
          <circle cx="130" cy="70" r="34" fill={`url(#${k}-g)`} stroke="#0f172a" strokeWidth="8" /><path d="M154 94 L182 124" stroke="#0f172a" strokeWidth="12" strokeLinecap="round" />
          <rect x="140" y="20" width="34" height="28" rx="6" fill={`url(#${k}-c)`} /><path d="M146 20 v-6 a11 11 0 0 1 22 0 v6" fill="none" stroke="#b45309" strokeWidth="4" />
        </svg>
      );
  }
}

/* Hình nhỏ dùng trong màn chơi (thay cho emoji – hiển thị giống nhau trên mọi máy). */
export function Sprite({ kind, size = 36 }: { kind: 'rocket' | 'car' | 'flag' | 'torch' | 'door' | 'badge' | 'lock' | 'clock' | 'bulb' | 'search' | 'key'; size?: number }) {
  const p = { width: size, height: size, viewBox: '0 0 40 40', 'aria-hidden': true as const, className: `sprite sprite-${kind}` };
  switch (kind) {
    case 'rocket': return <svg {...p}><path d="M20 3c7 5 10 13 8 22h-16C10 16 13 8 20 3z" fill="#fff" stroke="#9d1550" strokeWidth="2" /><circle cx="20" cy="15" r="4" fill="#f472b6" stroke="#9d1550" strokeWidth="2" /><path d="M12 25l-5 6 7-2M28 25l5 6-7-2" fill="#e8336e" /><path d="M16 27h8l-4 9z" fill="#fbbf24" /></svg>;
    case 'car': return <svg {...p}><path d="M4 26v-5l5-7h17l6 7h4v5z" fill="#e8336e" /><path d="M11 15h7v6h-11zM20 15h5l5 6h-10z" fill="#fde8f1" /><circle cx="11" cy="27" r="4.5" fill="#2b1d26" /><circle cx="29" cy="27" r="4.5" fill="#2b1d26" /><circle cx="11" cy="27" r="1.8" fill="#e5e7eb" /><circle cx="29" cy="27" r="1.8" fill="#e5e7eb" /></svg>;
    case 'flag': return <svg {...p}><rect x="8" y="5" width="2.5" height="31" fill="#2b1d26" /><path d="M10.5 6h22v14h-22z" fill="#fff" stroke="#2b1d26" strokeWidth="1.5" /><path d="M10.5 6h5.5v3.5h-5.5zM21.5 6h5.5v3.5h-5.5zM16 9.5h5.5v3.5H16zM27 9.5h5.5v3.5H27zM10.5 13h5.5v3.5h-5.5zM21.5 13h5.5v3.5h-5.5zM16 16.5h5.5V20H16zM27 16.5h5.5V20H27z" fill="#2b1d26" /></svg>;
    case 'torch': return <svg {...p}><circle cx="20" cy="14" r="10" fill="#fde047" opacity=".35" /><path d="M20 6c4 4 5 8 1 12-4-1-6-6-1-12z" fill="#f97316" /><path d="M20 11c2 2 2 5 0 7-2-2-2-5 0-7z" fill="#fde047" /><path d="M16 19h8l-2 16h-4z" fill="#9d1550" /></svg>;
    case 'door': return <svg {...p}><path d="M9 36V6h22v30z" fill="#10b981" /><path d="M12 33V9h16v24z" fill="#34d399" /><circle cx="25" cy="21" r="1.6" fill="#fff" /><path d="M6 36h28" stroke="#047857" strokeWidth="2" /></svg>;
    case 'badge': return <svg {...p}><path d="M13 22l-4 14 6-3 4 5 1-13zM27 22l4 14-6-3-4 5-1-13z" fill="#e8336e" /><circle cx="20" cy="15" r="11" fill="#fbbf24" stroke="#b45309" strokeWidth="2" /><path d="M20 9l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#fff" /></svg>;
    case 'lock': return <svg {...p}><rect x="9" y="17" width="22" height="18" rx="4" fill="#d1c4cc" /><path d="M14 17v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#a0909a" strokeWidth="3" /><circle cx="20" cy="26" r="2.5" fill="#86707c" /></svg>;
    case 'clock': return <svg {...p}><circle cx="20" cy="21" r="14" fill="#fff" stroke="currentColor" strokeWidth="3" /><path d="M20 13v8l5 3" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>;
    case 'bulb': return <svg {...p}><path d="M20 5a10 10 0 0 0-6 18v5h12v-5A10 10 0 0 0 20 5z" fill="#fde047" stroke="#b45309" strokeWidth="2" /><path d="M15 32h10M16.5 36h7" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" /></svg>;
    case 'search': return <svg {...p}><circle cx="17" cy="17" r="10" fill="#fff" stroke="#be185d" strokeWidth="4" /><path d="M25 25l9 9" stroke="#be185d" strokeWidth="5" strokeLinecap="round" /></svg>;
    case 'key': return <svg {...p}><circle cx="13" cy="20" r="8" fill="#fde8f1" stroke="#be185d" strokeWidth="3.5" /><circle cx="13" cy="20" r="2.5" fill="#be185d" /><path d="M21 20h15M30 20v6M35 20v5" stroke="#be185d" strokeWidth="3.5" strokeLinecap="round" /></svg>;
  }
}
