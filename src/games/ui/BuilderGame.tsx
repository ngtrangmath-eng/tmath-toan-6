// Kiến trúc sư nhí: kéo hình vào đúng tên → tính chu vi/diện tích theo bản vẽ → ghép ô vuông thành công trình.
import { useEffect, useRef, useState } from 'react';
import type { GameProps } from '../../pages/GamePage';
import type { AnswerFeedback, PublicGameItem } from '../engine/types';
import { MathText } from '../../components/MathText';
import { Figure } from './Figure';
import { currentItemOf, FeedbackBox, ItemPrompt, NumberEntry, progressOf, RobotSays } from './kit';
import { play } from '../../lib/sound';

const STAGE_LABEL: Record<string, string> = { 'phan-loai': 'Công đoạn 1 · Phân loại hình', tinh: 'Công đoạn 2 · Đọc bản vẽ', xay: 'Công đoạn 3 · Ghép công trình' };

export function BuilderGame({ rapi, onDone }: GameProps) {
  const { run } = rapi;
  const ev = progressOf(run);
  const liveItem = currentItemOf(run, ev.current);
  // Khi đang xem phản hồi: giữ nguyên câu vừa trả lời (không nhảy sang câu kế tiếp dưới lời giải).
  const [answered, setAnswered] = useState<typeof liveItem>(null);
  const [fb, setFb] = useState<AnswerFeedback | null>(null);
  const item = fb && answered ? answered : liveItem;
  async function send(resp: number | string | number[]) {
    if (!item || rapi.busy) return;
    setAnswered(item);
    const r = await rapi.answer(item.id, resp);
    if (r) setFb(r);
  }
  const next = () => (rapi.finished ? onDone() : setFb(null));
  const stage = String(item?.meta?.stage ?? 'xay');
  return (
    <div className="gw-builder">
      <ol className="gw-steps" aria-label="Các công đoạn">
        {run.items.filter((it, i, arr) => arr.findIndex((x) => x.slot === it.slot) === i).map((it) => (
          <li key={it.slot} className={ev.slotsDone > it.slot ? 'done' : it.slot === ev.current ? 'now' : ''}>{it.slot + 1}</li>
        ))}
      </ol>
      {item && <p className="kicker">{STAGE_LABEL[stage]}</p>}
      {item && !fb && (item.kind === 'choice' && item.meta?.stage === 'phan-loai' ? <Classify item={item} onPick={send} busy={rapi.busy} wrong={run.answers.filter((a) => a.itemId === item.id).map((a) => a.response as number)} />
        : item.kind === 'cells' ? <Build item={item} onCheck={send} busy={rapi.busy} />
          : <Compute item={item} onSend={send} busy={rapi.busy} wrong={run.answers.filter((a) => a.itemId === item.id).map((a) => a.response as number)} />)}
      {fb && <FeedbackBox fb={fb} onNext={next} nextLabel={rapi.finished ? 'Xem kết quả' : fb.correct ? 'Công việc tiếp theo' : 'Sửa lại'} />}
      {!fb && <RobotSays>{stage === 'phan-loai' ? 'Kéo hình vào ô tên đúng. Chú ý vạch kí hiệu cạnh bằng nhau và góc vuông.' : stage === 'tinh' ? 'Đọc số đo trên bản vẽ, nhớ đúng công thức.' : 'Mỗi ô vuông cạnh 1 cm. Diện tích = số ô; chu vi = độ dài đường viền.'} Còn {ev.livesLeft} lần được sửa sai.</RobotSays>}
    </div>
  );
}

function Classify({ item, onPick, busy, wrong }: { item: PublicGameItem; onPick: (i: number) => void; busy: boolean; wrong: number[] }) {
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const binAt = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y)?.closest('[data-bin]') as HTMLElement | null;
    return el ? Number(el.dataset.bin) : null;
  };
  const pickRef = useRef(onPick);
  pickRef.current = onPick;
  // Theo dõi con trỏ trên toàn cửa sổ khi đang kéo (chuột và cảm ứng như nhau); hình gốc giữ chỗ nên bố cục không xê dịch.
  useEffect(() => {
    if (!drag) return;
    const move = (e: PointerEvent) => { setDrag({ x: e.clientX, y: e.clientY }); setOver(binAt(e.clientX, e.clientY)); };
    const up = (e: PointerEvent) => {
      const b = binAt(e.clientX, e.clientY);
      setDrag(null); setOver(null);
      if (b !== null && !wrong.includes(b)) { play('move'); pickRef.current(b); }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up, { once: true });
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  }, [drag !== null]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="gw-classify">
      <p className="gw-prompt-text"><MathText text={item.prompt} /></p>
      <div className={`gw-piece${drag ? ' placeholder' : ''}`} role="img" aria-label="Hình cần xếp. Kéo vào ô tên đúng, hoặc chọn ô tên bên dưới." style={{ touchAction: 'none' }}
        onPointerDown={(e) => { e.preventDefault(); setDrag({ x: e.clientX, y: e.clientY }); }}>
        <Figure spec={item.figure!} size="sm" />
      </div>
      {drag && <div className="gw-piece dragging" aria-hidden="true" style={{ position: 'fixed', left: drag.x - 90, top: drag.y - 60, zIndex: 50, pointerEvents: 'none' }}><Figure spec={item.figure!} size="sm" /></div>}
      <div className="gw-bins">
        {item.choices!.map((c, i) => (
          <button key={i} type="button" data-bin={i} className={`gw-bin${over === i ? ' over' : ''}${wrong.includes(i) ? ' bad' : ''}`} disabled={busy || wrong.includes(i)} onClick={() => onPick(i)}>
            <span aria-hidden="true">▣</span>{c}
          </button>
        ))}
      </div>
      <p className="small muted">Kéo hình vào ô tên đúng, hoặc chạm/bấm ô tên (bàn phím: Tab tới ô tên, Enter).</p>
    </div>
  );
}

function Compute({ item, onSend, busy, wrong }: { item: PublicGameItem; onSend: (r: number | string) => void; busy: boolean; wrong: number[] }) {
  const [text, setText] = useState('');
  return (
    <section className="panel gw-q gw-blueprint">
      <ItemPrompt item={item} />
      {item.kind === 'choice' ? (
        <div className="q-options">{item.choices!.map((c, i) => <button key={i} className="q-option" disabled={busy || wrong.includes(i)} onClick={() => onSend(i)}><span className="letter">{i + 1}</span><MathText text={c} /></button>)}</div>
      ) : <NumberEntry id={`kt-${item.id}`} value={text} onChange={setText} onSubmit={() => text.trim() && onSend(text)} disabled={busy} />}
    </section>
  );
}

function Build({ item, onCheck, busy }: { item: PublicGameItem; onCheck: (cells: number[]) => void; busy: boolean }) {
  const t = item.cells!;
  const [cells, setCells] = useState<Set<number>>(new Set());
  const [cursor, setCursor] = useState(0);
  const paint = useRef<null | boolean>(null);
  useEffect(() => { setCells(new Set()); }, [item.id]);
  const toggle = (c: number, mode?: boolean) => setCells((s) => { const n = new Set(s); const on = mode ?? !n.has(c); if (on) n.add(c); else n.delete(c); return n; });
  return (
    <section className="panel gw-q">
      <ItemPrompt item={item} />
      <div className="gw-grid" style={{ ['--cols' as string]: t.cols }} role="grid" aria-label={`Lưới ${t.cols} × ${t.rows} ô vuông. Đã tô ${cells.size} ô.`} tabIndex={0}
        onKeyDown={(e) => {
          const mv: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: t.cols, ArrowUp: -t.cols };
          if (mv[e.key] !== undefined) { e.preventDefault(); setCursor((c) => Math.min(t.cols * t.rows - 1, Math.max(0, c + mv[e.key]))); }
          if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(cursor); }
        }}
        onPointerUp={() => { paint.current = null; }} onPointerLeave={() => { paint.current = null; }}>
        {Array.from({ length: t.cols * t.rows }, (_, c) => (
          <div key={c} role="gridcell" aria-selected={cells.has(c)} className={`gw-sq${cells.has(c) ? ' on' : ''}${cursor === c ? ' cur' : ''}`}
            style={{ touchAction: 'none' }}
            onPointerDown={(e) => { (e.target as HTMLElement).releasePointerCapture?.(e.pointerId); paint.current = !cells.has(c); toggle(c, paint.current); setCursor(c); }}
            onPointerEnter={() => { if (paint.current !== null) toggle(c, paint.current); }} />
        ))}
      </div>
      <p className="small">Số ô đã tô: <strong>{cells.size}</strong> (diện tích {cells.size} cm²). Chu vi em tự tính nhé!</p>
      <div className="btn-row">
        <button className="btn" disabled={busy || !cells.size} onClick={() => onCheck([...cells])}>Kiểm tra công trình</button>
        <button className="btn btn-secondary" onClick={() => setCells(new Set())}>Xóa hết</button>
      </div>
    </section>
  );
}
