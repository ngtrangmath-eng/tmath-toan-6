// Ghép đôi thần tốc: kéo thẻ trái thả vào thẻ phải tương ứng (hoặc chạm lần lượt hai thẻ). Đồng hồ chỉ để tự so với chính mình.
import { Sprite } from './GameArt';
import { useEffect, useRef, useState } from 'react';
import type { GameProps } from '../../pages/GamePage';
import type { AnswerFeedback } from '../engine/types';
import { MathText } from '../../components/MathText';
import { Figure } from './Figure';
import { FeedbackBox, progressOf, RobotSays } from './kit';

export function MatchGame({ rapi, onDone }: GameProps) {
  const { run } = rapi;
  const ev = progressOf(run);
  const solved = new Set(run.answers.filter((a) => a.correct).map((a) => a.itemId));
  const cur = run.items.find((it) => it.slot === ev.current) ?? run.items[run.items.length - 1];
  const round = Number(cur?.meta?.round ?? 1);
  const rounds = Math.max(...run.items.map((it) => Number(it.meta?.round ?? 1)));
  const items = run.items.filter((it) => Number(it.meta?.round) === round);
  const rights = items[0]?.choices ?? [];
  const usedRight = new Set(run.answers.filter((a) => a.correct && items.some((i) => i.id === a.itemId)).map((a) => a.response as number));
  const [sel, setSel] = useState<string | null>(null);
  const [fb, setFb] = useState<AnswerFeedback | null>(null);
  const [shake, setShake] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const t0 = useRef(Date.now());
  useEffect(() => { const t = setInterval(() => setElapsed(Math.round((Date.now() - t0.current) / 1000)), 1000); return () => clearInterval(t); }, []);
  const tried = (itemId: string) => new Set(run.answers.filter((a) => a.itemId === itemId && !a.correct).map((a) => a.response as number));

  async function match(itemId: string, rightIdx: number) {
    if (rapi.busy || solved.has(itemId) || usedRight.has(rightIdx) || tried(itemId).has(rightIdx)) return;
    const r = await rapi.answer(itemId, rightIdx);
    if (!r) return;
    setFb(r);
    if (!r.correct) { setShake(rightIdx); setTimeout(() => setShake(null), 500); }
    else setSel(null);
  }

  // Kéo thả bằng Pointer Events (chuột và cảm ứng như nhau).
  function onPointerDown(e: React.PointerEvent, id: string) {
    if (solved.has(id)) return;
    setSel(id);
    setDrag({ id, x: e.clientX, y: e.clientY });
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) { if (drag) setDrag({ ...drag, x: e.clientX, y: e.clientY }); }
  function onPointerUp(e: React.PointerEvent) {
    if (!drag) return;
    const moved = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 0;
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-right]') as HTMLElement | null;
    const id = drag.id;
    setDrag(null);
    if (el && moved) void match(id, Number(el.dataset.right));
  }

  return (
    <div className="gw-match" onPointerMove={onPointerMove} onPointerUp={onPointerUp}>
      <div className="gw-match-head">
        <span className="tag tag-violet">Vòng {round}/{rounds}</span>
        <span className="small muted" aria-live="off"><Sprite kind="clock" size={16} /> {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')} – thời gian của em, không tính điểm</span>
      </div>
      <div className="gw-match-board">
        <div className="gw-col" aria-label="Thẻ cần ghép">
          {items.map((it) => (
            <button key={it.id} type="button" className={`gw-card left${sel === it.id ? ' sel' : ''}${solved.has(it.id) ? ' matched' : ''}`} disabled={solved.has(it.id) || !!fb}
              aria-pressed={sel === it.id} onPointerDown={(e) => onPointerDown(e, it.id)} onClick={() => setSel(it.id)} style={{ touchAction: 'none' }}>
              {it.figure && <Figure spec={it.figure} size="sm" />}
              {(!it.figure || it.prompt !== 'Hình vẽ') && <MathText text={it.prompt} />}
            </button>
          ))}
        </div>
        <div className="gw-col" aria-label="Thẻ kết quả">
          {rights.map((r, i) => (
            <button key={i} type="button" data-right={i} className={`gw-card right${usedRight.has(i) ? ' matched' : ''}${shake === i ? ' shake' : ''}${sel && tried(sel).has(i) ? ' tried' : ''}`}
              disabled={usedRight.has(i) || !sel || !!fb} onClick={() => sel && match(sel, i)}>
              <MathText text={r} />
            </button>
          ))}
        </div>
      </div>
      {drag && <div className="gw-drag-ghost" style={{ left: drag.x, top: drag.y }} aria-hidden="true">●</div>}
      {fb && <FeedbackBox fb={fb} onNext={() => (rapi.finished ? onDone() : setFb(null))} nextLabel={rapi.finished ? 'Xem kết quả' : fb.correct ? 'Ghép tiếp' : 'Thử lại'} />}
      {!fb && <RobotSays>{sel ? 'Giờ chọn thẻ kết quả bên phải khớp với thẻ em vừa chọn (hoặc kéo thả).' : 'Chạm một thẻ bên trái để bắt đầu. Còn ' + ev.livesLeft + ' lần được ghép nhầm.'}</RobotSays>}
    </div>
  );
}
