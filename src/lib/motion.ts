// Chế độ giảm chuyển động: theo cài đặt hệ thống, hoặc học sinh tự bật/tắt (ghi nhớ trên thiết bị).
const KEY = 'tmath.motion';

export function systemReducesMotion(): boolean {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
}

export function reduceMotion(): boolean {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'reduce') return true;
    if (v === 'full') return false;
  } catch { /* bỏ qua */ }
  return systemReducesMotion();
}

export function applyMotionPreference() {
  try { document.documentElement.classList.toggle('reduce-motion', reduceMotion()); } catch { /* bỏ qua */ }
}

export function setReduceMotion(on: boolean) {
  try { localStorage.setItem(KEY, on ? 'reduce' : 'full'); } catch { /* bỏ qua */ }
  applyMotionPreference();
}
