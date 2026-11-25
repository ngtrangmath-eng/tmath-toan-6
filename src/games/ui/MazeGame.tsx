// Mê cung trí tuệ: đi trong mê cung (chỉ sáng quanh ngọn đuốc); mỗi ngã rẽ là một câu hỏi – các cửa mang các đáp án.
import { Sprite } from './GameArt';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { GameProps } from '../../pages/GamePage';
import type { AnswerFeedback } from '../engine/types';
import { MathText } from '../../components/MathText';
import { WALL, openNeighbors } from '../engine/maze';
import { FeedbackBox, ItemPrompt, progressOf, RobotSays } from './kit';
import { play } from '../../lib/sound';

const DIR_NAMES: Record<string, string> = { '0,-1': 'Lên trên', '1,0': 'Sang phải', '0,1': 'Xuống dưới', '-1,0': 'Sang trái' };
const ARROWS: Record<string, string> = { '0,-1': '↑', '1,0': '→', '0,1': '↓', '-1,0': '←' };

export function MazeGame({ rapi, onDone }: GameProps) {
  const { run } = rapi;
  const board = run.board.type === 'maze' ? run.board : null;
  const ev = progressOf(run);
  const solved = useMemo(() => new Set(run.answers.filter((a) => a.correct).map((a) => a.slot)), [run.answers]);
  const store = `tmath.maze.${run.id}`;
  // Vị trí ban đầu: ngay sau ngã rẽ đã giải gần nhất (lượt chơi được khôi phục sau khi tải lại trang).
  const startPos = () => {
    try { const saved = JSON.parse(sessionStorage.getItem(store) ?? 'null'); if (saved && typeof saved.pos === 'number') return saved as { pos: number; seen: number[] }; } catch { /* bỏ qua */ }
    const last = board?.junctions.filter((j) => solved.has(j.slot)).pop();
    const pos = last ? last.doors[run.answers.find((a) => a.slot === last.slot && a.correct)!.response as number] : board?.start ?? 0;
    return { pos, seen: [board?.start ?? 0, pos] };
  };
  const [state, setState] = useState(startPos);
  const [fb, setFb] = useState<AnswerFeedback | null>(null);
  const [bump, setBump] = useState(false);
  useEffect(() => { try { sessionStorage.setItem(store, JSON.stringify(state)); } catch { /* bỏ qua */ } }, [state, store]);
  // Phím điều hướng: đăng kí một lần, gọi hàm xử lí mới nhất qua ref (không vi phạm thứ tự hook).
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  if (!board) return <p>Không đọc được mê cung.</p>;
  const { size, walls } = board;
  const pos = state.pos;
  const junction = board.junctions.find((j) => j.cell === pos && !solved.has(j.slot)) ?? null;
  const jItem = junction ? run.items.find((i) => i.slot === junction.slot)! : null;
  const triedWrong = new Set(junction ? run.answers.filter((a) => a.slot === junction.slot && !a.correct).map((a) => a.response as number) : []);
  /** Cửa bị khóa: cửa sai đã thử, hoặc cửa sai của ngã rẽ đã giải (không cho đi vào ngõ cụt có câu hỏi). */
  const lockedDoor = (from: number, to: number) => {
    const j = board.junctions.find((x) => x.cell === from);
    if (!j || !j.doors.includes(to)) return false;
    if (!solved.has(j.slot)) return true; // chưa trả lời: phải chọn cửa qua câu hỏi
    const ans = run.answers.find((a) => a.slot === j.slot && a.correct)!.response as number;
    return j.doors[ans] !== to;
  };
  const visible = new Set<number>();
  for (const c of state.seen) { visible.add(c); for (const n of openNeighbors(size, walls, c)) visible.add(n); }

  async function tryMove(dx: number, dy: number) {
    if (fb || rapi.busy) return;
    const x = pos % size, y = Math.floor(pos / size);
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= size || ny >= size) return;
    const to = ny * size + nx;
    if (!openNeighbors(size, walls, pos).includes(to)) { setBump(true); play('wrong'); setTimeout(() => setBump(false), 300); return; }
    if (junction && junction.doors.includes(to)) {
      const idx = junction.doors.indexOf(to);
      if (triedWrong.has(idx)) return;
      const r = await rapi.answer(jItem!.id, idx);
      if (!r) return;
      setFb(r);
      if (r.correct) setState((s) => ({ pos: to, seen: [...new Set([...s.seen, to])] }));
      return;
    }
    if (lockedDoor(pos, to)) { setBump(true); setTimeout(() => setBump(false), 300); return; }
    play('move');
    setState((s) => ({ pos: to, seen: [...new Set([...s.seen, to])] }));
  }
  keyRef.current = (e: KeyboardEvent) => {
    const k = e.key.toLowerCase();
    const map: Record<string, [number, number]> = { arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] };
    if (map[k] && !fb) { e.preventDefault(); void tryMove(...map[k]); }
  };
  const doorDir = (to: number) => `${(to % size) - (pos % size)},${Math.floor(to / size) - Math.floor(pos / size)}`;
  const cellPx = 100 / size;

  return (
    <div className="gw-maze-wrap">
      <div className={`gw-maze${bump ? ' bump' : ''}`} style={{ ['--n' as string]: size }} role="grid" aria-label={`Mê cung ${size} × ${size}. Em đang ở hàng ${Math.floor(pos / size) + 1}, cột ${(pos % size) + 1}. Lối ra ở góc dưới bên phải.`}>
        {walls.map((w, c) => {
          const vis = visible.has(c);
          const isJ = board.junctions.find((j) => j.cell === c);
          const door = junction?.doors.indexOf(c) ?? -1;
          const adjacent = openNeighbors(size, walls, pos).includes(c);
          return (
            <div key={c} role="gridcell"
              className={['gw-cell', vis ? 'lit' : 'fog', c === pos && 'me', c === board.exit && 'exit', isJ && vis && (solved.has(isJ.slot) ? 'j-done' : 'j'), door >= 0 && 'door', door >= 0 && triedWrong.has(door) && 'door-bad'].filter(Boolean).join(' ')}
              style={{ borderTopWidth: w & WALL.N ? 3 : 0, borderRightWidth: w & WALL.E ? 3 : 0, borderBottomWidth: w & WALL.S ? 3 : 0, borderLeftWidth: w & WALL.W ? 3 : 0 }}
              onClick={() => { if (adjacent) { const dx = (c % size) - (pos % size), dy = Math.floor(c / size) - Math.floor(pos / size); void tryMove(dx, dy); } }}
              aria-label={c === pos ? 'Vị trí của em' : c === board.exit && vis ? 'Lối ra' : undefined}>
              {c === pos && <span className="gw-torch" aria-hidden="true"><Sprite kind="torch" size={30} /></span>}
              {c === board.exit && vis && c !== pos && <span aria-hidden="true"><Sprite kind="door" size={28} /></span>}
              {door >= 0 && <span className="gw-door-tag" aria-hidden="true">{String.fromCharCode(65 + door)}</span>}
            </div>
          );
        })}
        <div className="gw-maze-glow" aria-hidden="true" style={{ left: `${(pos % size) * cellPx + cellPx / 2}%`, top: `${Math.floor(pos / size) * cellPx + cellPx / 2}%` }} />
      </div>
      <div className="gw-maze-side">
        {junction && jItem && (
          <section className="panel gw-q">
            <p className="kicker">Ngã rẽ {junction.slot + 1}/{board.junctions.length} – chọn cửa đúng để đi tiếp</p>
            <ItemPrompt item={jItem} />
            <div className="gw-doors">
              {junction.doors.map((to, i) => (
                <button key={to} className={`gw-door${triedWrong.has(i) ? ' bad' : ''}`} disabled={triedWrong.has(i) || rapi.busy || !!fb} onClick={() => { const [dx, dy] = doorDir(to).split(',').map(Number); void tryMove(dx, dy); }}>
                  <span className="gw-door-letter">{String.fromCharCode(65 + i)} {ARROWS[doorDir(to)]}</span>
                  <span><MathText text={jItem.choices![i]} /></span>
                  <span className="sr-only">{DIR_NAMES[doorDir(to)]}</span>
                </button>
              ))}
            </div>
          </section>
        )}
        {fb && <FeedbackBox fb={fb} onNext={() => (rapi.finished ? onDone() : setFb(null))} nextLabel={rapi.finished ? 'Lối ra đã mở – xem kết quả' : fb.correct ? 'Đi tiếp' : 'Chọn cửa khác'} />}
        {!junction && !fb && <RobotSays>Dùng phím mũi tên, W A S D hoặc các nút bên dưới để đi. Gặp ngã rẽ có cửa chữ cái thì giải câu hỏi để chọn cửa. Còn {ev.livesLeft} ngọn đuốc.</RobotSays>}
        <div className="gw-dpad" aria-label="Nút điều hướng">
          <button className="btn btn-secondary" aria-label="Đi lên" onClick={() => tryMove(0, -1)}>↑</button>
          <div><button className="btn btn-secondary" aria-label="Sang trái" onClick={() => tryMove(-1, 0)}>←</button><button className="btn btn-secondary" aria-label="Đi xuống" onClick={() => tryMove(0, 1)}>↓</button><button className="btn btn-secondary" aria-label="Sang phải" onClick={() => tryMove(1, 0)}>→</button></div>
        </div>
        <p className="small muted">Ngã rẽ đã giải: {solved.size}/{board.junctions.length}. Đi nhầm cửa mất một ngọn đuốc.</p>
      </div>
    </div>
  );
}
