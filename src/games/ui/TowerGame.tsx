// Tháp thử thách TMath: leo từng tầng, tầng càng cao câu càng khó.
import { RobotTHead } from '../../components/RobotT';
import { useEffect, useState } from 'react';
import type { GameProps } from '../../pages/GamePage';
import { GAME_LEVEL_LABELS, type AnswerFeedback, type GameLevel } from '../engine/types';
import { MathText } from '../../components/MathText';
import { currentItemOf, FeedbackBox, ItemPrompt, NumberEntry, progressOf, RobotSays } from './kit';

export function TowerGame({ rapi, onDone }: GameProps) {
  const { run } = rapi;
  const ev = progressOf(run);
  const liveItem = currentItemOf(run, ev.current);
  // Khi đang xem phản hồi: giữ nguyên câu vừa trả lời (không nhảy sang câu kế tiếp dưới lời giải).
  const [answered, setAnswered] = useState<typeof liveItem>(null);
  const [pick, setPick] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [fb, setFb] = useState<AnswerFeedback | null>(null);
  const item = fb && answered ? answered : liveItem;
  const floors = run.rules.slots;

  async function submit() {
    if (!item || fb || rapi.busy) return;
    const resp = item.kind === 'choice' ? pick : text;
    if (resp === null || resp === '') return;
    setAnswered(item);
    const r = await rapi.answer(item.id, resp);
    if (r) setFb(r);
  }
  function next() {
    if (rapi.finished) return onDone();
    setFb(null); setPick(null); setText('');
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (fb || !item || item.kind !== 'choice' || (e.target as HTMLElement)?.tagName === 'INPUT') return;
      const n = Number(e.key);
      if (n >= 1 && n <= (item.choices?.length ?? 0)) setPick(n - 1);
      if (e.key === 'Enter' && pick !== null && (e.target as HTMLElement)?.tagName !== 'BUTTON') void submit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const tier = (item?.meta?.tier as GameLevel | undefined) ?? 'co-ban';

  return (
    <div className="gw-tower-wrap">
      <div className="gw-tower" aria-label={`Đã lên ${ev.slotsDone} trên ${floors} tầng`}>
        {Array.from({ length: floors }, (_, i) => floors - 1 - i).map((f) => (
          <div key={f} className={`gw-floor t${Math.min(2, Math.floor(f / 3))}${f < ev.slotsDone ? ' done' : f === ev.current ? ' now' : ''}`} style={{ ['--w' as string]: `${100 - f * 5}%` }}>
            <span>Tầng {f + 1}</span>{f < ev.slotsDone && <span aria-hidden="true">★</span>}{f === ev.current && <span className="gw-climber" aria-hidden="true"><RobotTHead size={26} /></span>}
          </div>
        ))}
      </div>
      <div className="gw-tower-main">
        {item && (
          <section className="panel gw-q">
            <p className="kicker">Tầng {item.slot + 1} · {GAME_LEVEL_LABELS[tier]}</p>
            <ItemPrompt item={item} />
            {item.kind === 'choice' ? (
              <div className="q-options" role="radiogroup" aria-label="Chọn đáp án">
                {item.choices!.map((c, i) => (
                  <label key={i} className={`q-option${pick === i ? ' selected' : ''}`}>
                    <input type="radio" name={`tw-${item.id}`} checked={pick === i} disabled={!!fb} onChange={() => setPick(i)} />
                    <span className="letter">{i + 1}</span><span><MathText text={c} /></span>
                  </label>
                ))}
              </div>
            ) : (
              <NumberEntry id={`tw-${item.id}`} value={text} onChange={setText} onSubmit={submit} disabled={!!fb} />
            )}
            {!fb && <button className="btn" style={{ marginTop: 12 }} disabled={rapi.busy || (item.kind === 'choice' ? pick === null : !text.trim())} onClick={submit}>Trả lời</button>}
          </section>
        )}
        {fb && <FeedbackBox fb={fb} onNext={next} nextLabel={rapi.finished ? 'Xem kết quả' : fb.correct ? 'Leo lên tầng tiếp theo' : 'Thử câu khác ở tầng này'} />}
        {!fb && <RobotSays>{ev.current < 3 ? 'Tầng thấp: kiến thức cơ bản. Đọc kĩ đề nhé!' : ev.current < 6 ? 'Lên tầng Vận dụng rồi – nhớ kết hợp nhiều bước.' : 'Tầng Thử thách! Bình tĩnh, làm ra nháp.'}</RobotSays>}
      </div>
    </div>
  );
}
