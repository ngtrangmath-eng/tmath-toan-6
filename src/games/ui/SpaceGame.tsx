import { Sprite } from './GameArt';
// Du hành vũ trụ Toán học: lái phi thuyền sang luồng bay mang đáp án đúng rồi phóng tới hành tinh tiếp theo.
import { useEffect, useState } from 'react';
import type { GameProps } from '../../pages/GamePage';
import type { AnswerFeedback } from '../engine/types';
import { MathText } from '../../components/MathText';
import { currentItemOf, FeedbackBox, ItemPrompt, progressOf, RobotSays } from './kit';
import { play } from '../../lib/sound';

const PLANET_TONES = ['#f58db5', '#f17aa8', '#34d399', '#f472b6', '#fbbf24', '#22d3ee', '#fb923c'];

export function SpaceGame({ rapi, onDone }: GameProps) {
  const { run } = rapi;
  const ev = progressOf(run);
  const liveItem = currentItemOf(run, ev.current);
  // Khi đang xem phản hồi: giữ nguyên câu vừa trả lời (không nhảy sang câu kế tiếp dưới lời giải).
  const [answered, setAnswered] = useState<typeof liveItem>(null);
  const [lane, setLane] = useState(1);
  const [fb, setFb] = useState<AnswerFeedback | null>(null);
  const item = fb && answered ? answered : liveItem;
  const [flying, setFlying] = useState<'ok' | 'bad' | null>(null);
  const lanes = item?.choices?.length ?? 3;

  async function launch() {
    if (!item || fb || rapi.busy) return;
    setFlying(null);
    setAnswered(item);
    const r = await rapi.answer(item.id, lane);
    if (!r) return;
    setFlying(r.correct ? 'ok' : 'bad');
    setFb(r);
  }
  function next() {
    if (rapi.finished) return onDone();
    setFb(null); setFlying(null); setLane(1);
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (fb) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); setLane((l) => Math.max(0, l - 1)); play('move'); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setLane((l) => Math.min(lanes - 1, l + 1)); play('move'); }
      if (e.key === ' ' || e.key === 'Enter') { if ((e.target as HTMLElement)?.tagName === 'BUTTON') return; e.preventDefault(); void launch(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="gw-space">
      <div className="gw-space-map" aria-label={`Hành trình: đã qua ${ev.slotsDone} trên ${run.rules.slots} hành tinh`}>
        {Array.from({ length: run.rules.slots }, (_, i) => (
          <div key={i} className={`gw-planet${i < ev.slotsDone ? ' done' : i === ev.current ? ' now' : ''}`} style={{ ['--pl' as string]: PLANET_TONES[i % PLANET_TONES.length] }}>
            <span aria-hidden="true" />{i < ev.slotsDone ? '✓' : i + 1}
          </div>
        ))}
        <div className="gw-fuel" aria-label={`Nhiên liệu còn ${ev.livesLeft} bình`}>
          {Array.from({ length: run.rules.lives ?? 0 }, (_, i) => <span key={i} className={i < (ev.livesLeft ?? 0) ? 'on' : 'off'} />)}
          <small>Nhiên liệu</small>
        </div>
      </div>
      {item && (
        <section className="panel gw-q">
          <p className="kicker">Hành tinh {item.slot + 1}</p>
          <ItemPrompt item={item} />
        </section>
      )}
      {item && (
        <div className="gw-space-sky" role="radiogroup" aria-label="Chọn luồng bay mang đáp án đúng">
          {item.choices!.map((c, i) => (
            <button key={i} type="button" role="radio" aria-checked={lane === i} disabled={!!fb}
              className={`gw-lane${lane === i ? ' on' : ''}${fb && lane === i ? (fb.correct ? ' good' : ' wrong') : ''}`}
              onClick={() => { if (lane === i) void launch(); else { setLane(i); play('move'); } }}>
              <span className="gw-gate"><MathText text={c} /></span>
              {lane === i && <span className={`gw-ship${flying === 'ok' ? ' fly' : flying === 'bad' ? ' bump' : ''}`} aria-hidden="true"><Sprite kind="rocket" size={48} /></span>}
            </button>
          ))}
        </div>
      )}
      {!fb && item && (
        <div className="btn-row gw-controls">
          <button className="btn btn-secondary" aria-label="Sang trái" onClick={() => setLane((l) => Math.max(0, l - 1))}>←</button>
          <button className="btn" disabled={rapi.busy} onClick={launch}>Phóng</button>
          <button className="btn btn-secondary" aria-label="Sang phải" onClick={() => setLane((l) => Math.min(lanes - 1, l + 1))}>→</button>
        </div>
      )}
      {fb && <FeedbackBox fb={fb} onNext={next} nextLabel={rapi.finished ? 'Xem kết quả' : fb.correct ? 'Bay tới hành tinh tiếp theo' : 'Thử câu khác ở hành tinh này'} />}
      {!fb && <RobotSays>Chọn luồng bay có đáp án đúng (← →), rồi bấm Phóng. Chạm lại vào luồng đang chọn cũng là Phóng.</RobotSays>}
    </div>
  );
}
