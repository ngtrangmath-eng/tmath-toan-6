// Ô trả lời có bảng kí hiệu Toán kiểu MathType.
// - Học sinh gõ chữ bình thường vào ô bài làm.
// - Kí hiệu đơn (∈, ≤, ⋮, ⇒ …) chèn thẳng vào bài làm tại vị trí con trỏ.
// - Mẫu công thức (phân số, lũy thừa, căn, ngoặc …) mở "khung công thức" trực quan (MathLive): có ô trống để điền,
//   Tab/mũi tên chuyển ô; bấm "Chèn vào bài làm" thì công thức được lưu dạng $…$ (LaTeX) trong bài làm.
// - Phần "Bài làm hiển thị" vẽ công thức như trên giấy; bấm vào một công thức để sửa lại.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { MathText } from '../MathText';
import { KTeX as TeX, renderTex } from '../../lib/katex';
import { hasEmptyBox, mathSegments, PALETTE, tidyTex, type PaletteItem } from './palette';
import { loadMathLive, type MathField } from './mathlive';

export const ANSWER_MAX = 6000;

interface Props {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  rows?: number;
  hint?: string;
  placeholder?: string;
}

type Box = { initial: string; template?: string; replace?: { start: number; end: number } };

export function MathAnswer({ id, label, value, onChange, disabled, rows = 7, hint, placeholder }: Props) {
  const ta = useRef<HTMLTextAreaElement>(null);
  const caret = useRef<{ start: number; end: number }>({ start: value.length, end: value.length });
  const [tab, setTab] = useState(PALETTE[0].id);
  const [box, setBox] = useState<Box | null>(null);
  const mf = useRef<MathField | null>(null);
  const valueRef = useRef(value);
  valueRef.current = value;

  const saveCaret = () => {
    const el = ta.current;
    if (el) caret.current = { start: el.selectionStart ?? el.value.length, end: el.selectionEnd ?? el.value.length };
  };

  const insertText = useCallback((s: string, cursorBack = 0) => {
    const v = valueRef.current;
    const { start, end } = caret.current;
    const a = Math.min(start, v.length);
    const b = Math.min(end, v.length);
    const next = (v.slice(0, a) + s + v.slice(b)).slice(0, ANSWER_MAX);
    onChange(next);
    const pos = a + s.length - cursorBack;
    caret.current = { start: pos, end: pos };
    requestAnimationFrame(() => { const el = ta.current; if (el) { el.focus(); el.setSelectionRange(pos, pos); } });
  }, [onChange]);

  function pick(item: PaletteItem) {
    if (box && mf.current) {
      mf.current.insert(item.tex, { selectionMode: 'placeholder', focus: true });
      return;
    }
    if (item.text) {
      // Không tạo hai dấu cách liền nhau: bỏ cách đầu/cuối nếu bên cạnh con trỏ đã có khoảng trắng.
      const v = valueRef.current;
      const { start, end } = caret.current;
      let t = item.text;
      if (t.startsWith(' ') && (start === 0 || /\s/.test(v[start - 1] ?? ''))) t = t.slice(1);
      if (t.endsWith(' ') && /\s/.test(v[end] ?? '')) t = t.slice(0, -1);
      // Kí hiệu có ngoặc: đặt con trỏ vào trong ngoặc, ví dụ ƯCLN(| ; )
      const inside = t.indexOf('(');
      insertText(t, inside >= 0 ? t.length - inside - 1 : 0);
      return;
    }
    saveCaret();
    setBox({ initial: '', template: item.tex });
  }

  if (disabled) {
    return (
      <div className="math-answer field">
        <span className="ma-label">{label}</span>
        <div className="ma-readonly content">{value.trim() ? <AnswerView value={value} /> : <span className="muted">(Bỏ trống)</span>}</div>
      </div>
    );
  }

  const segs = mathSegments(value);
  const preview: ReactNode[] = [];
  let last = 0;
  segs.forEach((s, i) => {
    if (s.start > last) preview.push(<MathText key={'t' + i} text={value.slice(last, s.start)} />);
    preview.push(
      <button key={'m' + i} type="button" className="ma-formula" title="Bấm để sửa công thức" aria-label={`Sửa công thức thứ ${i + 1}`}
        onClick={() => setBox({ initial: s.tex, replace: { start: s.start, end: s.end } })}>
        <TeX tex={'\\displaystyle ' + s.tex} />
      </button>,
    );
    last = s.end;
  });
  if (last < value.length) preview.push(<MathText key="end" text={value.slice(last)} />);

  const current = PALETTE.find((t) => t.id === tab) ?? PALETTE[0];

  return (
    <div className="math-answer field">
      <label htmlFor={id}>{label}</label>
      {hint && <span className="hint">{hint}</span>}

      <div className="ma-toolbar" role="toolbar" aria-label="Bảng kí hiệu Toán học" aria-controls={id}>
        <div className="ma-tabs" role="tablist" aria-label="Nhóm kí hiệu">
          {PALETTE.map((t) => (
            <button key={t.id} type="button" role="tab" id={`${id}-tab-${t.id}`} aria-selected={t.id === tab} aria-controls={`${id}-pal`}
              className={`ma-tab${t.id === tab ? ' on' : ''}`} onMouseDown={(e) => e.preventDefault()} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>
        <div className="ma-grid" id={`${id}-pal`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`}>
          {current.items.map((it) => (
            <button key={it.name + it.tex} type="button" className="math-key ma-key" title={it.name} aria-label={`Chèn ${it.name}`}
              onMouseDown={(e) => e.preventDefault()} onClick={() => pick(it)}>
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: renderTex(it.show, false) }} />
            </button>
          ))}
          <button type="button" className="math-key ma-key ma-new" onMouseDown={(e) => e.preventDefault()}
            onClick={() => { saveCaret(); setBox({ initial: '' }); }} disabled={!!box}>
            <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: renderTex('\\sum', false) }} /> Công thức mới
          </button>
        </div>
      </div>

      {box && (
        <FormulaBox key={(box.replace ? `r${box.replace.start}` : 'n') + box.initial + (box.template ?? '')} box={box} mfRef={mf}
          onCancel={() => { setBox(null); requestAnimationFrame(() => ta.current?.focus()); }}
          onDone={(tex) => {
            const b = box;
            setBox(null);
            if (b.replace) {
              const v = valueRef.current;
              const next = tex ? v.slice(0, b.replace.start) + `$${tex}$` + v.slice(b.replace.end) : v.slice(0, b.replace.start) + v.slice(b.replace.end);
              onChange(next.slice(0, ANSWER_MAX));
              return;
            }
            if (!tex) return;
            const v = valueRef.current;
            const at = Math.min(caret.current.start, v.length);
            const before = at > 0 && !/\s/.test(v[at - 1]) ? ' ' : '';
            const after = at < v.length && !/\s/.test(v[at]) ? ' ' : '';
            insertText(`${before}$${tex}$${after}`);
          }} />
      )}

      <textarea ref={ta} id={id} value={value} rows={rows} maxLength={ANSWER_MAX} spellCheck={false}
        onChange={(e) => { onChange(e.target.value); caret.current = { start: e.target.selectionStart, end: e.target.selectionEnd }; }}
        onSelect={saveCaret} onBlur={saveCaret} onKeyUp={saveCaret} onClick={saveCaret}
        placeholder={placeholder ?? 'Gõ bài làm ở đây. Ví dụ: Ta có 125 + 75 = 200 …'} />

      {value.trim() && (
        <div className="math-preview ma-preview" aria-live="polite">
          <span className="small muted">Bài làm hiển thị{segs.length ? ' (bấm vào công thức để sửa)' : ''}:</span>
          <div className="content">{preview}</div>
        </div>
      )}
    </div>
  );
}

function FormulaBox({ box, mfRef, onDone, onCancel }: {
  box: Box;
  mfRef: React.MutableRefObject<MathField | null>;
  onDone: (tex: string) => void;
  onCancel: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    let alive = true;
    let el: MathField | null = null;
    loadMathLive().then((MFE) => {
      if (!alive || !host.current) return;
      el = new MFE();
      el.mathVirtualKeyboardPolicy = 'manual';
      el.smartFence = true;
      el.value = box.initial;
      el.setAttribute('aria-label', 'Khung công thức');
      el.className = 'ma-field';
      el.addEventListener('input', () => setMsg(''));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { e.preventDefault(); onCancel(); }
      });
      host.current.appendChild(el);
      try { el.menuItems = []; } catch { /* menu chỉ đặt được sau khi gắn vào trang; đã ẩn bằng CSS */ }
      mfRef.current = el;
      setState('ready');
      requestAnimationFrame(() => {
        if (!el) return;
        if (box.template) el.insert(box.template, { selectionMode: 'placeholder', focus: true });
        else el.focus();
      });
    }).catch(() => { if (alive) setState('error'); });
    return () => {
      alive = false;
      if (el) { el.remove(); if (mfRef.current === el) mfRef.current = null; }
    };
    // Mỗi lần mở khung là một phiên mới (key thay đổi) – không phụ thuộc onCancel.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function done() {
    const el = mfRef.current;
    if (!el) return;
    const raw = el.getValue('latex-expanded');
    if (hasEmptyBox(raw)) {
      setMsg('Còn ô trống ▢ trong công thức. Em điền vào ô trống hoặc xóa ô đó đi.');
      el.focus();
      try { el.executeCommand('moveToNextPlaceholder'); } catch { /* bỏ qua */ }
      return;
    }
    onDone(tidyTex(raw));
  }

  return (
    <div className="ma-box" role="group" aria-label="Khung công thức">
      <div className="ma-box-head">
        <strong>{box.replace ? 'Sửa công thức' : 'Khung công thức'}</strong>
        <span className="small muted">Bấm nút trong bảng kí hiệu để thêm; Tab hoặc phím mũi tên để chuyển ô.</span>
      </div>
      <div ref={host} className="ma-field-host">
        {state === 'loading' && <span className="small muted">Đang mở khung công thức…</span>}
        {state === 'error' && <span className="small" role="alert">Chưa mở được khung công thức (thiết bị đang mất mạng hoặc trình duyệt quá cũ). Em vẫn gõ được bài làm bằng chữ và các kí hiệu đơn.</span>}
      </div>
      {msg && <p className="ma-msg" role="alert">{msg}</p>}
      <div className="btn-row">
        <button type="button" className="btn btn-sm" onClick={done} disabled={state !== 'ready'}>{box.replace ? 'Cập nhật công thức' : 'Chèn vào bài làm'}</button>
        <button type="button" className="btn btn-sm btn-secondary" onClick={onCancel}>Hủy</button>
      </div>
    </div>
  );
}

/** Bài làm đã nộp: công thức vẽ cỡ đầy đủ (phân số to như viết trên giấy). */
export function AnswerView({ value }: { value: string }) {
  const segs = mathSegments(value);
  const out: ReactNode[] = [];
  let last = 0;
  segs.forEach((s, i) => {
    if (s.start > last) out.push(<MathText key={'t' + i} text={value.slice(last, s.start)} />);
    out.push(<span key={'m' + i} className="ma-f"><TeX tex={'\\displaystyle ' + s.tex} /></span>);
    last = s.end;
  });
  if (last < value.length) out.push(<MathText key="end" text={value.slice(last)} />);
  return <>{out}</>;
}
