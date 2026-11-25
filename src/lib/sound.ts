// Âm thanh ngắn tạo bằng Web Audio (không cần tệp âm thanh). Có thể bật/tắt; ghi nhớ lựa chọn trên thiết bị.
const KEY = 'tmath.sound';
let ctx: AudioContext | null = null;

export function soundEnabled(): boolean {
  try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; }
}

export function setSoundEnabled(on: boolean) {
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* bỏ qua */ }
}

export type Cue = 'reveal' | 'wrong' | 'win' | 'hint' | 'correct' | 'unlock' | 'complete' | 'move';
const CUES: Record<Cue, [number, number][]> = {
  reveal: [[660, 0.08], [880, 0.12]],
  wrong: [[300, 0.12], [240, 0.18]],
  hint: [[520, 0.1]],
  win: [[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.3]],
  correct: [[740, 0.08], [988, 0.14]],
  unlock: [[392, 0.07], [523, 0.07], [659, 0.07], [784, 0.16]],
  complete: [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.18], [1319, 0.32]],
  move: [[440, 0.04]],
};

export function play(cue: Cue) {
  if (!soundEnabled()) return;
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = ctx ?? new AC();
    let t = ctx.currentTime;
    for (const [freq, dur] of CUES[cue]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = cue === 'wrong' ? 'triangle' : 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(cue === 'move' ? 0.05 : 0.18, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
      t += dur * 0.9;
    }
  } catch { /* thiết bị không hỗ trợ âm thanh */ }
}
