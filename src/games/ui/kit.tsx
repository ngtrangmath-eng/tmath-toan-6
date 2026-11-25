// Thành phần giao diện dùng chung cho các trò chơi TMath Game World.
import { Sprite } from './GameArt';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../data';
import { Blocks } from '../../components/Blocks';
import { MathText } from '../../components/MathText';
import { RobotTHead } from '../../components/RobotT';
import { IconMute, IconVolume } from '../../components/Icons';
import { errorText } from '../../lib/hooks';
import { play, setSoundEnabled, soundEnabled, type Cue } from '../../lib/sound';
import { reduceMotion, setReduceMotion } from '../../lib/motion';
import { evaluate } from '../engine/rules';
import type { AnswerFeedback, GameResponse, GameRun, GuessFeedback, PublicGameItem, PublicGameRun } from '../engine/types';
import { Figure } from './Figure';

export const isFinished = (run: PublicGameRun | GameRun) => run.outcome !== 'dang-choi';

/** Tiến độ lượt chơi tính lại từ nhật kí trả lời do máy chủ trả về (không tin trạng thái riêng của trình duyệt). */
export function progressOf(run: PublicGameRun) {
  return evaluate(run.rules, [], run.answers, run.guesses);
}

/** Câu hiện tại của một vị trí: câu đầu tiên chưa trả lời (câu dự phòng dùng khi trả lời sai). */
export function currentItemOf(run: PublicGameRun, slot: number): PublicGameItem | null {
  const answered = new Set(run.answers.map((a) => a.itemId));
  const solved = run.answers.some((a) => a.slot === slot && a.correct);
  const list = run.items.filter((it) => it.slot === slot);
  if (run.rules.retry === 'same') return solved ? null : list[0] ?? null;
  return list.find((it) => !answered.has(it.id)) ?? null;
}

export function ItemPrompt({ item, compact = false }: { item: PublicGameItem; compact?: boolean }) {
  return (
    <div className={`gw-prompt${compact ? ' compact' : ''}`}>
      {item.stem && <div className="gw-stem"><Blocks blocks={item.stem} /></div>}
      {item.prompt && <p className="gw-prompt-text"><MathText text={item.prompt} /></p>}
      {item.figure && <Figure spec={item.figure} size={compact ? 'sm' : 'md'} />}
    </div>
  );
}

export function FeedbackBox({ fb, onNext, nextLabel = 'Tiếp tục' }: { fb: AnswerFeedback; onNext?: () => void; nextLabel?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => { ref.current?.focus(); }, [fb]);
  return (
    <div className={`feedback ${fb.correct ? 'ok' : 'bad'} gw-feedback`} role="status">
      <h4>{fb.correct ? '✓ Chính xác!' : 'Chưa đúng'}</h4>
      {fb.reveal && <p>Em mở được chữ <strong className="gw-reveal">{fb.reveal}</strong>.</p>}
      {fb.correctAnswer && <p>Đáp án đúng: <strong><MathText text={fb.correctAnswer} /></strong></p>}
      {fb.explanation && <p><MathText text={fb.explanation} /></p>}
      {fb.solution && fb.solution.length > 0 && <details className="gw-solution"><summary>Xem lời giải chi tiết</summary><Blocks blocks={fb.solution} /></details>}
      {!fb.correct && fb.hint && !fb.explanation && <p className="gw-hint"><Sprite kind="bulb" size={18} /> <MathText text={fb.hint} /></p>}
      {onNext && <button ref={ref} className="btn" onClick={onNext}>{nextLabel}</button>}
    </div>
  );
}

export function Hearts({ left, total, label = 'Lượt sai còn lại' }: { left: number | null; total: number | null; label?: string }) {
  if (left === null || total === null) return null;
  return (
    <span className="gw-hearts" aria-label={`${label}: ${left} trên ${total}`} title={label}>
      {Array.from({ length: total }, (_, i) => <span key={i} className={i < left ? 'on' : 'off'} aria-hidden="true">♥</span>)}
    </span>
  );
}

export function Meter({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div className="gw-meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      <span style={{ width: `${max ? (100 * value) / max : 0}%` }} />
    </div>
  );
}

export function PrefToggles() {
  const [sound, setSound] = useState(soundEnabled());
  const [calm, setCalm] = useState(reduceMotion());
  return (
    <div className="gw-prefs">
      <button type="button" className="btn btn-ghost btn-sm" aria-pressed={sound} onClick={() => { setSoundEnabled(!sound); setSound(!sound); if (!sound) setTimeout(() => play('correct'), 0); }}>
        {sound ? <IconVolume size={18} /> : <IconMute size={18} />}{sound ? 'Âm thanh: bật' : 'Âm thanh: tắt'}
      </button>
      <button type="button" className="btn btn-ghost btn-sm" aria-pressed={calm} onClick={() => { setReduceMotion(!calm); setCalm(!calm); }}>
        {calm ? 'Giảm chuyển động: bật' : 'Giảm chuyển động: tắt'}
      </button>
    </div>
  );
}

/** Bàn phím số trên màn hình (cảm ứng); vẫn gõ được bằng bàn phím máy. */
export function NumberEntry({ id, value, onChange, onSubmit, disabled, label = 'Đáp số' }: { id: string; value: string; onChange: (v: string) => void; onSubmit: () => void; disabled?: boolean; label?: string }) {
  // Có phím ± để nhập số nguyên âm (Chương III – Số nguyên).
  const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '±', '0', '⌫'];
  const toggleSign = () => onChange(value.startsWith('-') ? value.slice(1) : ('-' + value).slice(0, 12));
  return (
    <div className="gw-number">
      <label htmlFor={id} className="sr-only">{label}</label>
      <input id={id} className="gw-number-input" inputMode="text" autoComplete="off" value={value} disabled={disabled} placeholder="Nhập số…"
        onChange={(e) => onChange(e.target.value.replace(/[−–]/g, '-').replace(/[^\d\s.,-]/g, '').replace(/(?!^)-/g, '').slice(0, 12))}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onSubmit(); } }} />
      <div className="gw-pad" aria-label="Bàn phím số">
        {keys.map((k) => (
          <button key={k} type="button" disabled={disabled}
            aria-label={k === '⌫' ? 'Xóa một chữ số' : k === '±' ? 'Đổi dấu (số âm / số dương)' : `Số ${k}`}
            onClick={() => (k === '⌫' ? onChange(value.slice(0, -1)) : k === '±' ? toggleSign() : onChange((value + k).slice(0, 12)))}>{k}</button>
        ))}
        <button type="button" disabled={disabled} className="ok" aria-label="Trả lời" onClick={onSubmit}>OK</button>
      </div>
    </div>
  );
}

export interface RunApi {
  run: PublicGameRun | GameRun;
  /** Lượt đầy đủ (kèm đáp án) khi máy chủ báo kết thúc – trò chơi hiện nút "Xem kết quả". */
  finished: GameRun | null;
  busy: boolean;
  offline: boolean;
  pending: boolean;
  answer: (itemId: string, response: GameResponse) => Promise<AnswerFeedback | null>;
  /** Thám tử mật mã: bỏ qua câu hỏi. */
  skip: (itemId: string) => Promise<AnswerFeedback | null>;
  /** Thám tử mật mã: giải mật mã cuối cùng. */
  guess: (text: string) => Promise<GuessFeedback | null>;
}

/**
 * Gửi câu trả lời lên máy chủ. Khi mất kết nối: giữ câu trả lời, hiện thông báo, tự gửi lại khi có mạng.
 * Trạng thái lượt chơi luôn lấy từ máy chủ → tải lại trang vẫn tiếp tục đúng chỗ.
 */
export function useRunApi(initial: PublicGameRun, onFinished: (run: GameRun) => void): RunApi {
  const [finished, setFinished] = useState<GameRun | null>(null);
  const [run, setRun] = useState<PublicGameRun | GameRun>(initial);
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(typeof navigator !== 'undefined' && !navigator.onLine);
  const [pending, setPending] = useState(false);
  const waiters = useRef<(() => void)[]>([]);
  useEffect(() => {
    const on = () => { setOffline(false); const w = waiters.current; waiters.current = []; w.forEach((f) => f()); };
    const off = () => setOffline(true);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  // Mọi thao tác đi qua máy chủ; nút bị khóa trong lúc chờ (busy) → bấm nhiều lần không chấm/mở chữ hai lần.
  const act = useCallback(async <T extends { run: PublicGameRun | GameRun }>(send: () => Promise<T>, cue: (r: T) => Cue | null): Promise<T | null> => {
    if (busy) return null;
    setBusy(true);
    try {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setPending(true);
        await new Promise<void>((res) => waiters.current.push(res));
        setPending(false);
      }
      const fb = await send();
      setRun(fb.run);
      const c = cue(fb);
      if (c) play(c);
      if (isFinished(fb.run)) {
        setFinished(await api.finishGameRun(run.id));
      }
      return fb;
    } catch (e) {
      const msg = errorText(e);
      // Lượt đã kết thúc ở máy chủ (hết giờ…): đọc lại kết quả.
      try { const r = await api.getGameRun(run.id); if (isFinished(r)) { onFinished(r as GameRun); return null; } setRun(r); } catch { /* bỏ qua */ }
      window.dispatchEvent(new CustomEvent('tmath-toast', { detail: msg }));
      return null;
    } finally {
      setBusy(false);
    }
  }, [busy, run.id, onFinished]);
  const answer = useCallback((itemId: string, response: GameResponse) =>
    act(() => api.answerGameItem(run.id, itemId, response), (fb) => (fb.correct ? (fb.run.outcome === 'thang' ? 'complete' : 'correct') : 'wrong') as Cue), [act, run.id]);
  const skip = useCallback((itemId: string) => act(() => api.skipGameItem(run.id, itemId), () => 'hint' as Cue), [act, run.id]);
  const guess = useCallback((text: string) =>
    act(() => api.guessGameWord(run.id, text), (fb) => (fb.correct ? 'complete' : 'wrong') as Cue), [act, run.id]);
  return { run, finished, busy, offline, pending, answer, skip, guess };
}

export function RobotSays({ mood = 'huong-dan', children }: { mood?: 'huong-dan' | 'chuc-mung' | 'dong-vien' | 'suy-nghi'; children: ReactNode }) {
  return (
    <div className={`gw-robot gw-robot-${mood}`} aria-live="polite">
      <RobotTHead size={44} />
      <p>{children}</p>
    </div>
  );
}

export function ShellBar({ title, scope, run, onQuit, extra }: { title: string; scope: string; run: PublicGameRun | GameRun; onQuit: () => void; extra?: ReactNode }) {
  const ev = progressOf(run);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!run.deadlineAt) return;
    const tick = () => setLeft(Math.max(0, Math.round((new Date(run.deadlineAt!).getTime() - Date.now()) / 1000)));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [run.deadlineAt]);
  return (
    <div className="gw-bar">
      <div className="gw-bar-title">
        <Link to="/tro-choi" className="gw-back" aria-label="Về thư viện trò chơi">←</Link>
        <div><strong>{title}</strong><span className="small muted">{scope}{run.missionId ? ' · Nhiệm vụ thầy cô giao' : ''}</span></div>
      </div>
      <div className="gw-bar-stats">
        <span className="gw-stat" aria-label={`Tiến độ ${ev.slotsDone} trên ${run.rules.slots}`}>{ev.slotsDone}/{run.rules.slots}</span>
        <Hearts left={ev.livesLeft} total={run.rules.lives} />
        {left !== null && <span className={`gw-stat${left < 60 ? ' warn' : ''}`} aria-label="Thời gian còn lại"><Sprite kind="clock" size={14} /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>}
        {extra}
        <PrefToggles />
        <button className="btn btn-secondary btn-sm" onClick={onQuit}>Dừng chơi</button>
      </div>
    </div>
  );
}

export function OfflineBanner({ offline, pending }: { offline: boolean; pending: boolean }) {
  if (!offline && !pending) return null;
  return (
    <div className="alert alert-warn gw-offline" role="alert">
      Mất kết nối mạng. {pending ? 'Câu trả lời của em đang được giữ lại và sẽ tự gửi khi có mạng trở lại.' : 'Em vẫn xem được màn chơi; câu trả lời sẽ được gửi khi có mạng.'} Kết quả đã chấm trước đó không bị mất.
    </div>
  );
}
