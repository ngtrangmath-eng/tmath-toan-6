// Thám tử mật mã: mỗi câu hỏi Toán mở đúng một chữ cái của từ khóa bí mật.
// Trả lời đúng → lộ chữ; sai hoặc bỏ qua → ô đó mất chữ vĩnh viễn. Hết câu hỏi mới được giải mật mã cuối cùng.
// Bố cục: A – thanh điều khiển (ShellBar ở GamePage) · B – Hồ sơ vụ án · C – Mở manh mối · D – Giải mật mã cuối cùng.
// Mọi việc chấm câu, mở chữ, kiểm tra mật mã đều do máy chủ làm; trình duyệt chỉ hiển thị nhật kí máy chủ trả về.
import { useEffect, useMemo, useRef, useState } from 'react';
import type { GameProps } from '../../pages/GamePage';
import type { PublicGameItem } from '../engine/types';
import { canGuess, cipherCells, type CipherCell } from '../engine/cipher';
import { wordLetters } from '../engine/data';
import { reduceMotion } from '../../lib/motion';
import { Sprite } from './GameArt';
import { ItemPrompt, NumberEntry, progressOf, RobotSays } from './kit';

type Status = 'chua-mo' | 'dung' | 'sai' | 'bo-qua';
const STATUS_LABEL: Record<Status, string> = { 'chua-mo': 'Chưa mở', dung: 'Đã đúng', sai: 'Đã sai', 'bo-qua': 'Đã bỏ qua' };
type Msg = { itemId: string; kind: 'ok' | 'bad' | 'skip'; letter?: string | null } | null;

export function DetectiveGame({ rapi, onDone }: GameProps) {
  const { run } = rapi;
  const ev = progressOf(run);
  const board = run.board.type === 'cipher' ? run.board : null;
  const [open, setOpen] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [confirmSkip, setConfirmSkip] = useState<string | null>(null);
  const [msg, setMsg] = useState<Msg>(null);
  const [guess, setGuess] = useState('');
  const [guessMsg, setGuessMsg] = useState<{ ok: boolean; meaning?: string | null } | null>(null);
  const finalRef = useRef<HTMLElement>(null);
  const guessRef = useRef<HTMLInputElement>(null);
  const unlocked = !!board && canGuess(run.rules, ev.slotsDone, run.outcome);
  const wasUnlocked = useRef(unlocked);

  // Vừa hoàn thành câu cuối: tự mở và đưa em tới phần giải mật mã (đặt con trỏ vào ô nhập khi máy chủ đã trả lời xong).
  const wantFocus = useRef(false);
  useEffect(() => {
    if (unlocked && !wasUnlocked.current) {
      finalRef.current?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
      wantFocus.current = true;
    }
    wasUnlocked.current = unlocked;
  }, [unlocked]);
  useEffect(() => {
    if (wantFocus.current && unlocked && !rapi.busy && guessRef.current && !guessRef.current.disabled) {
      wantFocus.current = false;
      guessRef.current.focus({ preventScroll: true });
    }
  });

  const items = useMemo(() => [...run.items].sort((a, b) => a.slot - b.slot), [run.items]);

  if (!board) return <p>Không đọc được hồ sơ vụ án.</p>;
  if (!run.rules.finalWord) {
    // Lượt chơi bắt đầu trước khi đổi luật (có bảng mã): không chơi tiếp theo luật cũ.
    return (
      <section className="panel">
        <h2 className="h3">Lượt chơi theo luật cũ</h2>
        <p>Trò chơi Thám tử mật mã đã đổi luật: không còn bảng mã, mỗi câu hỏi mở một chữ cái. Em bấm <strong>Dừng chơi</strong> (kết quả đến lúc này vẫn được lưu), rồi bắt đầu lượt mới nhé.</p>
      </section>
    );
  }

  const won = run.outcome === 'thang';
  const ended = run.outcome !== 'dang-choi';
  const solvedLetters = won && run.solved ? wordLetters(run.solved.word) : null;
  const cells: CipherCell[] = cipherCells(board, run.answers).map((c, i) => (solvedLetters ? { ...c, state: 'mo', ch: solvedLetters[i] ?? c.ch } : c));
  const groups = board.groups?.length ? board.groups : [cells.length];
  const grouped: CipherCell[][] = [];
  let k = 0;
  for (const n of groups) { grouped.push(cells.slice(k, k + n)); k += n; }
  if (k < cells.length) grouped.push(cells.slice(k));

  const statusOf = (it: PublicGameItem): Status => {
    const a = run.answers.find((x) => x.slot === it.slot);
    return !a ? 'chua-mo' : a.correct ? 'dung' : a.skipped ? 'bo-qua' : 'sai';
  };
  const remaining = items.filter((it) => statusOf(it) === 'chua-mo').length;
  const guesses = run.guesses ?? [];

  async function check(it: PublicGameItem) {
    if (rapi.busy || !text.trim() || ended) return;
    const r = await rapi.answer(it.id, text);
    if (!r) return;
    setMsg({ itemId: it.id, kind: r.correct ? 'ok' : 'bad', letter: r.reveal });
    setText('');
    setOpen(null);
  }
  async function skip(it: PublicGameItem) {
    if (rapi.busy || ended) return;
    const r = await rapi.skip(it.id);
    setConfirmSkip(null);
    if (!r) return;
    setMsg({ itemId: it.id, kind: 'skip' });
    setOpen(null);
  }
  async function submitGuess() {
    if (rapi.busy || !guess.trim() || !unlocked) return;
    const r = await rapi.guess(guess);
    if (!r) return;
    setGuessMsg({ ok: r.correct, meaning: r.meaning });
    if (!r.correct) setGuess('');
  }

  const cellLabel = (c: CipherCell, i: number) => `Ô số ${i + 1}: ${c.state === 'mo' ? `chữ ${c.ch}` : c.state === 'mat' ? 'đã mất chữ' : 'chưa mở'}`;
  let cellIndex = 0;

  return (
    <div className="gw-detective2">
      {/* ===== B. Hồ sơ vụ án ===== */}
      <section className="panel gw-case2" aria-labelledby="tk-title">
        <div className="gw-case2-text">
          <p className="kicker">Hồ sơ vụ án · còn {ev.livesLeft} lần được sai</p>
          <h2 id="tk-title" className="h3">Từ khóa bí mật</h2>
          <div className="gw-code" role="list" aria-label={`Từ khóa gồm ${cells.length} chữ cái`}>
            {grouped.map((g, gi) => (
              <div key={gi} className="gw-code-word">
                {g.map((c) => {
                  const i = cellIndex++;
                  return (
                    <span key={c.slot} role="listitem" aria-label={cellLabel(c, i)} title={`Ô số ${i + 1}`} className={`gw-code-cell ${c.state}`}>
                      {c.state === 'an' ? '?' : c.state === 'mo' ? c.ch : ''}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="gw-case2-tip"><span aria-hidden="true" className="gw-i">i</span> Trả lời đúng để mở chữ cái. Bỏ qua hoặc trả lời sai sẽ mất manh mối.</p>
        </div>
        <div className="gw-case2-art" aria-hidden="true"><Sprite kind="search" size={84} /></div>
      </section>

      {/* ===== C. Mở manh mối ===== */}
      <section className="gw-clues2" aria-labelledby="mm-title">
        <h3 id="mm-title" className="h4 gw-sec-title"><span className="gw-sec-ico" aria-hidden="true"><Sprite kind="search" size={22} /></span> Mở manh mối</h3>
        <ul>
          {items.map((it, i) => {
            const st = statusOf(it);
            const isOpen = open === it.id && st === 'chua-mo' && !ended;
            const m = msg?.itemId === it.id ? msg : null;
            return (
              <li key={it.id} className={`gw-clue2 st-${st}${isOpen ? ' open' : ''}`}>
                <button type="button" className="gw-clue2-head" aria-expanded={isOpen} disabled={st !== 'chua-mo' || ended}
                  onClick={() => { setOpen(isOpen ? null : it.id); setText(''); setConfirmSkip(null); setMsg(null); }}>
                  <span className="gw-clue2-ico" aria-hidden="true">{st === 'dung' ? '✓' : st === 'sai' ? '✗' : st === 'bo-qua' ? '⊘' : <Sprite kind="lock" size={20} />}</span>
                  <span className="gw-clue2-title"><strong>Câu {i + 1}</strong><span className="small">Mở ô chữ số {i + 1}{it.meta?.clue === 'day-so' ? ' · manh mối dãy số' : ''}</span></span>
                  <span className={`gw-chip ${st}`}>{STATUS_LABEL[st]}</span>
                  {st === 'chua-mo' && !ended && <span className="gw-chev" aria-hidden="true">›</span>}
                </button>
                {isOpen && (
                  <div className="gw-clue2-body">
                    <ItemPrompt item={it} />
                    <NumberEntry id={`cl-${it.id}`} value={text} onChange={setText} onSubmit={() => check(it)} disabled={rapi.busy} />
                    {confirmSkip === it.id ? (
                      <div className="gw-confirm" role="alertdialog" aria-labelledby={`bq-${it.id}`}>
                        <p id={`bq-${it.id}`}><strong>Bỏ qua câu {i + 1}?</strong> Em sẽ mất chữ cái ở ô số {i + 1} và không mở lại được.</p>
                        <div className="btn-row">
                          <button type="button" className="btn btn-sm" disabled={rapi.busy} onClick={() => skip(it)}>Đồng ý bỏ qua</button>
                          <button type="button" className="btn btn-sm btn-secondary" onClick={() => setConfirmSkip(null)}>Quay lại làm bài</button>
                        </div>
                      </div>
                    ) : (
                      <div className="btn-row">
                        <button type="button" className="btn" disabled={rapi.busy || !text.trim()} onClick={() => check(it)}>Kiểm tra</button>
                        <button type="button" className="btn btn-ghost" disabled={rapi.busy} onClick={() => setConfirmSkip(it.id)}>Bỏ qua câu hỏi</button>
                      </div>
                    )}
                  </div>
                )}
                {m && (
                  <p className={`gw-clue2-msg ${m.kind}`} role="status">
                    {m.kind === 'ok' ? <>Chính xác! Bạn đã khám phá được một chữ cái{m.letter ? <>: <strong className="gw-reveal">{m.letter}</strong></> : ''}.</>
                      : m.kind === 'bad' ? 'Chưa chính xác! Bạn đã mất manh mối này.'
                        : `Đã bỏ qua câu ${i + 1}. Ô chữ số ${i + 1} bị mất.`}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* ===== D. Giải mật mã cuối cùng ===== */}
      <section ref={finalRef} className={`panel gw-final${unlocked ? ' unlocked' : ''}${won ? ' won' : ''}`} aria-labelledby="gm-title">
        <div className="gw-final-head">
          <span className="gw-sec-ico big" aria-hidden="true"><Sprite kind={unlocked || won ? 'key' : 'lock'} size={30} /></span>
          <div>
            <h3 id="gm-title" className="h4">GIẢI MẬT MÃ CUỐI CÙNG</h3>
            {!unlocked && !ended && <p className="small muted gw-final-lock">Hãy hoàn thành các câu hỏi để mở khóa phần giải mật mã. (Còn {remaining} câu.)</p>}
            {unlocked && <p className="small">Dựa vào các chữ đã mở, em suy luận và nhập từ khóa bí mật. Mỗi lần đoán sai mất 1 tim.</p>}
          </div>
        </div>
        {!won && run.outcome === 'dang-choi' && (
          <form className="gw-final-form" onSubmit={(e) => { e.preventDefault(); void submitGuess(); }}>
            <label htmlFor="gm-input" className="sr-only">Mật mã</label>
            <input ref={guessRef} id="gm-input" type="text" autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={40}
              disabled={!unlocked || rapi.busy} value={guess} onChange={(e) => { setGuess(e.target.value); if (guessMsg && !guessMsg.ok) setGuessMsg(null); }}
              placeholder={unlocked ? 'Nhập từ khóa bí mật…' : 'Chưa mở khóa'} />
            <button type="submit" className="btn" disabled={!unlocked || rapi.busy || !guess.trim()}>XÁC NHẬN MẬT MÃ</button>
          </form>
        )}
        {guessMsg && !guessMsg.ok && !ended && <p className="gw-final-msg bad" role="status">Mật mã chưa chính xác. Hãy suy luận lại! (Còn {ev.livesLeft} lần được sai.)</p>}
        {guesses.filter((g) => !g.correct).length > 0 && !won && (
          <p className="small muted">Các lần đã đoán: {guesses.filter((g) => !g.correct).map((g, i) => <span key={i} className="tag tag-bad">{g.text}</span>)}</p>
        )}
        {won && (
          <div className="gw-final-win" role="status">
            {!reduceMotion() && <div className="gw-confetti" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ ['--i' as string]: i }} />)}</div>}
            <p className="gw-final-msg ok"><strong>Chúc mừng! Bạn đã giải mã thành công!</strong></p>
            {(guessMsg?.meaning ?? run.solved?.meaning) && <p className="small">{guessMsg?.meaning ?? run.solved?.meaning}</p>}
          </div>
        )}
        {ended && !won && <p className="gw-final-msg bad" role="status">Vụ án khép lại – lần này em chưa giải được mật mã. Xem lại các câu hỏi rồi chơi lại nhé!</p>}
        {ended && rapi.finished && <button type="button" className="btn" onClick={onDone}>Xem kết quả</button>}
      </section>

      <RobotSays mood={won ? 'chuc-mung' : ended ? 'dong-vien' : 'suy-nghi'}>
        {won ? 'Phá án thành công! Em đã suy luận rất giỏi.'
          : unlocked ? 'Nhìn các chữ đã mở và các ô trống, thử đoán xem từ khóa liên quan đến bài học nào nhé.'
            : 'Mở từng manh mối theo thứ tự nào cũng được. Cẩn thận: trả lời sai hay bỏ qua thì ô chữ đó sẽ mất!'}
      </RobotSays>
    </div>
  );
}
