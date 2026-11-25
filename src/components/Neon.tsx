// Biểu tượng Toán học dạng "neon hologram" (SVG nét phát sáng) cho không gian studio của TMath.
const base = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export const NeonPi = () => (
  <svg viewBox="0 0 80 72" width="80" height="72"><path {...base} stroke="currentColor" strokeWidth="7" d="M10 18 C18 10 30 12 40 12 H72 M30 13 C30 34 26 52 16 62 M52 13 C50 34 52 52 64 62 C68 65 72 62 72 58" /></svg>
);
export const NeonTriangle = () => (
  <svg viewBox="0 0 80 72" width="80" height="72"><path {...base} stroke="currentColor" strokeWidth="5" d="M40 6 L74 66 H6 Z M40 26 L58 58 H22 Z" /></svg>
);
export const NeonCube = () => (
  <svg viewBox="0 0 80 80" width="80" height="80"><path {...base} stroke="currentColor" strokeWidth="3.5" d="M14 26 L40 12 L66 26 V56 L40 70 L14 56 Z M14 26 L40 40 L66 26 M40 40 V70" /><path {...base} stroke="currentColor" strokeWidth="2" opacity=".55" d="M14 56 L40 42 L66 56 M40 12 V40" /></svg>
);
export const NeonDivide = () => (
  <svg viewBox="0 0 60 60" width="60" height="60"><path {...base} stroke="currentColor" strokeWidth="6" d="M10 30 H50" /><circle cx="30" cy="14" r="5" fill="currentColor" /><circle cx="30" cy="46" r="5" fill="currentColor" /></svg>
);
export const Sparkle = () => (
  <svg viewBox="0 0 40 40" width="40" height="40"><path fill="currentColor" d="M20 2 C21.5 13 27 18.5 38 20 C27 21.5 21.5 27 20 38 C18.5 27 13 21.5 2 20 C13 18.5 18.5 13 20 2 Z" /></svg>
);
