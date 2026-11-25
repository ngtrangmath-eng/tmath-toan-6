// Đường đua Toán học: mỗi phép tính đúng là một lần tăng tốc; đua với kết quả lần trước của CHÍNH EM (không so với bạn khác).
import { Sprite } from './GameArt';
import { useState } from 'react';
import type { GameProps } from '../../pages/GamePage';
import type { AnswerFeedback, GameRun } from '../engine/types';
import { api } from '../../data';
import { useAsync, useAuth } from '../../lib/hooks';
import { FeedbackBox, ItemPrompt, NumberEntry, progressOf, RobotSays } from './kit';

export function RaceGame({ rapi, onDone }: GameProps) {
  const { run } = rapi;
  const { user } = useAuth();
  const ev = progressOf(run);
  const liveItem = run.items.find((it) => it.slot === ev.current) ?? null;
  // Khi đang xem phản hồi: giữ nguyên câu vừa trả lời (không nhảy sang câu kế tiếp dưới lời giải).
  const [answeredItem, setAnswered] = useState<typeof liveItem>(null);
  const [text, setText] = useState('');
  const [fb, setFb] = useState<AnswerFeedback | null>(null);
  const item = fb && answeredItem ? answeredItem : liveItem;
  const [boost, setBoost] = useState(false);
  const prev = useAsync<GameRun | null>(async () => {
    if (!user) return null;
    const runs = await api.listMyGameRuns();
    return runs.find((r) => r.id !== run.id && r.gameId === run.gameId && r.scope.lessonIds.join() === run.scope.lessonIds.join()) ?? null;
  }, [user?.id]);
  const total = run.rules.slots;
  const answered = run.answers.length;
  const mine = run.answers.filter((a) => a.correct).length;
  // Xe bóng mờ: số câu đúng của lần trước tại cùng thời điểm; chưa có lần trước thì là "Robot T" đều đặn 60%.
  const ghost = prev.data ? prev.data.answers.slice(0, answered).filter((a) => a.correct).length : Math.floor(answered * 0.6);
  const stage = item ? Number(item.meta?.stage ?? 1) : 3;
  const stageInfo = run.rules.stages ?? [];

  async function submit() {
    if (!item || fb || rapi.busy || !text.trim()) return;
    setAnswered(item);
    const r = await rapi.answer(item.id, text);
    if (!r) return;
    setFb(r);
    if (r.correct) { setBoost(true); setTimeout(() => setBoost(false), 700); }
  }
  function next() {
    if (rapi.finished) return onDone();
    setFb(null); setText('');
  }
  const pos = (n: number) => `${Math.min(100, (n / total) * 100)}%`;
  return (
    <div className="gw-race">
      <div className="gw-track" aria-label={`Xe của em: ${mine} lần tăng tốc. Xe bóng mờ: ${ghost}.`}>
        {stageInfo.map((st, i) => <span key={i} className="gw-stage-mark" style={{ left: pos(st.to) }} aria-hidden="true">{i < stageInfo.length - 1 ? `Chặng ${i + 2}` : <Sprite kind="flag" size={20} />}</span>)}
        <div className="gw-lane-row"><span className={`gw-car me${boost ? ' boost' : ''}`} style={{ left: pos(mine) }} aria-hidden="true"><Sprite kind="car" size={44} /></span><small>Xe của em</small></div>
        <div className="gw-lane-row ghost"><span className="gw-car" style={{ left: pos(ghost) }} aria-hidden="true"><Sprite kind="car" size={44} /></span><small>{prev.data ? 'Bóng mờ: lần trước của em' : 'Bóng mờ: Robot T (60%)'}</small></div>
      </div>
      <div className="gw-stages">
        {stageInfo.map((st, i) => {
          const done = run.answers.filter((a) => a.slot >= st.from && a.slot < st.to);
          const ok = done.filter((a) => a.correct).length;
          return <span key={i} className={`tag ${i + 1 === stage ? 'tag-violet' : done.length === st.to - st.from ? (ok >= st.minCorrect ? 'tag-ok' : 'tag-bad') : 'tag-grey'}`}>Chặng {i + 1}: {ok}/{st.to - st.from} đúng (cần {st.minCorrect})</span>;
        })}
      </div>
      {item && (
        <section className="panel gw-q">
          <p className="kicker">Chặng {stage} · Phép tính {(item.slot % 4) + 1}/4</p>
          <ItemPrompt item={item} />
          <NumberEntry id={`race-${item.id}`} value={text} onChange={setText} onSubmit={submit} disabled={!!fb || rapi.busy} />
        </section>
      )}
      {fb && <FeedbackBox fb={fb} onNext={next} nextLabel={rapi.finished ? 'Xem kết quả' : 'Phép tính tiếp theo'} />}
      {!fb && <RobotSays>Đúng thì xe tăng tốc. Không cần vội: điểm thưởng tính theo số câu đúng, không tính theo tốc độ.</RobotSays>}
    </div>
  );
}
