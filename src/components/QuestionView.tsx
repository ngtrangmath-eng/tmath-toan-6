import type { AttemptAnswer, PublicQuestion, Question } from '../domain/types';
import { DIFFICULTY_LABELS, QUESTION_TYPE_LABELS } from '../domain/types';
import { essayParts, partsValue } from '../domain/grading';
import { Blocks } from './Blocks';
import { MathText } from './MathText';
import { MathAnswer } from './math/MathAnswer';

type Resp = AttemptAnswer['response'];
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

interface Props {
  q: PublicQuestion | Question;
  value: Resp;
  onChange?: (v: Resp) => void;
  /** Khi có: hiện đúng/sai theo đáp án (chỉ truyền sau khi đã trả lời/nộp bài). */
  reveal?: Question | null;
  index?: number;
  showMeta?: boolean;
}

export function QuestionView({ q, value, onChange, reveal, index, showMeta = true }: Props) {
  const disabled = !onChange || !!reveal;
  const name = 'q-' + q.id;
  // Tự luận nhiều ý: mỗi ý a), b), c) có khung làm bài riêng ngay bên dưới.
  // (Bài đã nộp theo cách cũ – một chuỗi chung – vẫn hiện nguyên một khung như trước.)
  const isObj = !!value && typeof value === 'object' && !Array.isArray(value);
  const split = !isObj && (Array.isArray(value) || !disabled || value === null || value === '') ? essayParts(q) : null;
  const pv = split ? partsValue(value, split.parts.length) : [];
  return (
    <div className="q-card">
      {showMeta && (
        <div className="q-meta">
          {index !== undefined && <strong>Câu {index + 1}</strong>}
          <span className="tag tag-grey">{QUESTION_TYPE_LABELS[q.type]}</span>
          {q.difficulty && <span className="tag">{DIFFICULTY_LABELS[q.difficulty]}</span>}
          {q.points ? <span className="tag tag-violet">{q.points} điểm</span> : null}
        </div>
      )}
      <div className="q-stem content"><Blocks blocks={split ? split.before : q.stem} /></div>

      {split && (
        <div className="q-parts">
          {!disabled && <p className="hint q-parts-hint">Mỗi ý có khung làm bài riêng. Dùng bảng kí hiệu để chèn phân số, lũy thừa, căn, kí hiệu tập hợp…; phần “Bài làm hiển thị” cho em xem công thức như trên giấy.</p>}
          {split.parts.map((part, i) => {
            const letter = String.fromCharCode(97 + i);
            return (
              <div key={i} className="q-part">
                <div className="q-part-stem content">
                  <ol className="blk-list lettered" style={{ counterReset: `abc ${i}` }}><li><Blocks blocks={part} /></li></ol>
                </div>
                <MathAnswer id={`${name}-${letter}`} label={`Bài làm ý ${letter})`} disabled={disabled} value={pv[i]} rows={5}
                  onChange={(t) => { const next = [...pv]; next[i] = t; onChange?.(next); }} />
              </div>
            );
          })}
        </div>
      )}

      {q.type === 'single' && (
        <div className="q-options" role="radiogroup" aria-label="Chọn một đáp án">
          {(q.options ?? []).map((opt, i) => {
            const selected = value === i;
            const isKey = reveal && reveal.answer === i;
            const cls = ['q-option', selected && 'selected', isKey && 'is-correct', reveal && selected && !isKey && 'is-wrong', disabled && 'disabled'].filter(Boolean).join(' ');
            return (
              <label key={i} className={cls}>
                <input type="radio" name={name} checked={selected} disabled={disabled} onChange={() => onChange?.(i)} />
                <span className="letter" aria-hidden="true">{LETTERS[i]}</span>
                <span className="sr-only">Phương án {LETTERS[i]}:</span>
                <span><MathText text={opt} /></span>
                {isKey && <span className="verdict" style={{ color: 'var(--ok)' }}>✓ Đáp án đúng</span>}
                {reveal && selected && !isKey && <span className="verdict" style={{ color: 'var(--bad)' }}>✗ Em chọn</span>}
              </label>
            );
          })}
        </div>
      )}

      {q.type === 'true-false' && (
        <table className="tf-table">
          <thead><tr><th>Phát biểu</th><th className="c">Đúng</th><th className="c">Sai</th>{reveal && <th className="c">Kết quả</th>}</tr></thead>
          <tbody>
            {(q.options ?? []).map((opt, i) => {
              const arr = Array.isArray(value) ? value : [];
              const key = reveal ? (reveal.answer as boolean[])[i] : undefined;
              const set = (v: boolean) => {
                const next = (q.options ?? []).map((_, j) => (j === i ? v : (arr[j] as boolean | undefined))) as boolean[];
                onChange?.(next);
              };
              return (
                <tr key={i}>
                  <td><strong>{String.fromCharCode(97 + i)})</strong> <MathText text={opt} /></td>
                  <td className="c"><input type="radio" name={`${name}-${i}`} aria-label={`Phát biểu ${String.fromCharCode(97 + i)} đúng`} checked={arr[i] === true} disabled={disabled} onChange={() => set(true)} /></td>
                  <td className="c"><input type="radio" name={`${name}-${i}`} aria-label={`Phát biểu ${String.fromCharCode(97 + i)} sai`} checked={arr[i] === false} disabled={disabled} onChange={() => set(false)} /></td>
                  {reveal && <td className="c">{arr[i] === key ? <span className="tag tag-ok">✓ {key ? 'Đúng' : 'Sai'}</span> : <span className="tag tag-bad">✗ Phải là {key ? 'Đúng' : 'Sai'}</span>}</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      {q.type === 'short' && (
        <>
        {isObj && <MathAnswer id={`${name}-work`} label="Bài làm của em" disabled={disabled} value={(value as { work: string }).work} onChange={work => onChange?.({ work, final: (value as { final: string }).final })} />}
        <div className="field" style={{ maxWidth: 320 }}>
          <label htmlFor={name}>Kết quả của em</label>
          <input id={name} type="text" inputMode="decimal" autoComplete="off" value={typeof value === 'string' ? value : isObj ? (value as { final: string }).final : ''} disabled={disabled} onChange={(e) => onChange?.(isObj ? { work: (value as { work: string }).work, final: e.target.value } : e.target.value)} placeholder="Ví dụ: 108" />
          {reveal && <span className="hint">Đáp án: <strong><MathText text={'$' + String(reveal.answer) + '$'} /></strong></span>}
        </div>
        </>
      )}

      {q.type === 'essay' && !split && (
        <MathAnswer id={name} label="Bài làm của em" disabled={disabled}
          value={typeof value === 'string' ? value : value && typeof value === 'object' && !Array.isArray(value) ? value.work : ''}
          onChange={(v) => onChange?.(v)}
          hint="Trình bày từng bước vào ô dưới đây. Dùng bảng kí hiệu để chèn phân số, lũy thừa, căn, kí hiệu tập hợp… Phần “Bài làm hiển thị” cho em xem công thức như trên giấy." />
      )}
    </div>
  );
}

export function isAnswered(q: PublicQuestion, v: Resp): boolean {
  if (v === null || v === undefined) return false;
  if (q.type === 'true-false') return Array.isArray(v) && v.length === (q.options?.length ?? 0) && v.every((x) => typeof x === 'boolean');
  if (q.type === 'essay' && Array.isArray(v)) return v.some((x) => typeof x === 'string' && x.trim() !== '');
  if (typeof v === 'string') return v.trim() !== '';
  if (typeof v === 'object' && !Array.isArray(v)) return v.work.trim() !== '' || v.final.trim() !== '';
  return true;
}
