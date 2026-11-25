import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../data';
import type { Block, Difficulty, PublishStatus, Question, QuestionType } from '../../domain/types';
import { DIFFICULTY_LABELS, QUESTION_TYPE_LABELS } from '../../domain/types';
import { Blocks, blocksToPlain } from '../../components/Blocks';
import { MathText } from '../../components/MathText';
import { QuestionView } from '../../components/QuestionView';
import { Empty, ErrorState, Loading } from '../../components/States';
import { errorText, useAsync, useTitle, useToast } from '../../lib/hooks';
import { RichField, RichHelp, STATUS_TEXT } from './Lessons';

/** Chuyển khối học liệu sang văn bản sửa được; trả null nếu có hình/bảng/thẻ phức tạp. */
function toEditable(blocks: Block[]): string | null {
  const out: string[] = [];
  for (const b of blocks) {
    if (b.t === 'p') out.push(b.text);
    else if (b.t === 'math') out.push('$$' + b.tex.replace(/\s*\n\s*/g, ' ') + '$$');
    else if (b.t === 'rich') out.push(b.source);
    else if (b.t === 'list' && b.lettered && b.items.every((it) => it.every((x) => x.t === 'p' || x.t === 'math')))
      out.push(b.items.map((it, i) => `**${String.fromCharCode(97 + i)})** ` + it.map((x) => (x.t === 'p' ? x.text : '$' + (x as { tex: string }).tex + '$')).join(' ')).join('\n\n'));
    else if (b.t === 'list' && b.items.every((it) => it.every((x) => x.t === 'p'))) out.push(b.items.map((it) => '- ' + it.map((x) => (x as { text: string }).text).join(' ')).join('\n'));
    else return null;
  }
  return out.join('\n\n');
}

export function AdminQuestions() {
  useTitle('Ngân hàng câu hỏi');
  const data = useAsync(async () => ({ qs: await api.listQuestions({ includeUnpublished: true }), cur: await api.getCurriculum() }), []);
  const [f, setF] = useState({ chapter: '', lesson: '', type: '', status: '', text: '' });
  const list = useMemo(() => {
    if (!data.data) return [];
    const t = f.text.trim().toLowerCase();
    return data.data.qs.filter((q) =>
      (!f.chapter || String(q.chapter) === f.chapter) && (!f.lesson || q.lessonId === f.lesson) && (!f.type || q.type === f.type) && (!f.status || q.status === f.status) &&
      (!t || blocksToPlain(q.stem).toLowerCase().includes(t) || q.id.includes(t)));
  }, [data.data, f]);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { cur } = data.data;
  const title = (id: string | null) => (id ? cur.lessons.find((l) => l.id === id)?.title ?? id : '–');

  return (
    <div className="stack">
      <div className="btn-row" style={{ justifyContent: 'space-between' }}>
        <p className="muted" style={{ margin: 0 }}>{data.data.qs.length} câu hỏi. Sửa câu đã có sẽ tạo phiên bản mới; bài làm cũ của học sinh vẫn giữ phiên bản lúc làm.</p>
        <Link className="btn" to="/quan-tri/cau-hoi/moi">Thêm câu hỏi</Link>
      </div>
      <div className="inline-fields filters">
        <div className="field"><label htmlFor="fq-ch">Chương</label><select id="fq-ch" value={f.chapter} onChange={(e) => setF({ ...f, chapter: e.target.value })}><option value="">Tất cả</option>{cur.chapters.map((c) => <option key={c.id} value={c.id.split('-')[1]}>{c.short}</option>)}</select></div>
        <div className="field"><label htmlFor="fq-l">Bài</label><select id="fq-l" value={f.lesson} onChange={(e) => setF({ ...f, lesson: e.target.value })}><option value="">Tất cả</option>{cur.lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</select></div>
        <div className="field"><label htmlFor="fq-t">Dạng</label><select id="fq-t" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}><option value="">Tất cả</option>{(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((t) => <option key={t} value={t}>{QUESTION_TYPE_LABELS[t]}</option>)}</select></div>
        <div className="field"><label htmlFor="fq-s">Trạng thái</label><select id="fq-s" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}><option value="">Tất cả</option>{(Object.keys(STATUS_TEXT) as PublishStatus[]).map((s) => <option key={s} value={s}>{STATUS_TEXT[s]}</option>)}</select></div>
        <div className="field"><label htmlFor="fq-x">Tìm trong đề</label><input id="fq-x" type="search" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} /></div>
      </div>
      {list.length === 0 ? <Empty title="Không có câu hỏi phù hợp bộ lọc" /> : (
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Đề bài</th><th>Dạng</th><th>Mức độ</th><th>Bài</th><th>Nguồn</th><th>Phiên bản</th><th></th></tr></thead>
            <tbody>
              {list.map((q) => {
                const first = q.stem.find((b) => b.t === 'p' || b.t === 'rich');
                const text = first ? (first.t === 'p' ? first.text : first.t === 'rich' ? first.source.split('\n')[0] : '') : '(có hình vẽ)';
                return (
                  <tr key={q.id}>
                    <td className="q-stem-cell"><MathText text={text.length > 140 ? text.slice(0, 140) + '…' : text} /></td>
                    <td className="small">{QUESTION_TYPE_LABELS[q.type]}</td>
                    <td className="small">{q.difficulty ? DIFFICULTY_LABELS[q.difficulty] : <span className="muted">Chưa phân loại</span>}</td>
                    <td className="small">{title(q.lessonId)}</td>
                    <td className="small muted">{sourceLabel(q)}</td>
                    <td className="small">v{q.version}{q.status !== 'published' && <span className="tag tag-warn" style={{ marginLeft: 4 }}>{STATUS_TEXT[q.status]}</span>}</td>
                    <td><Link to={`/quan-tri/cau-hoi/${q.id}`}>Sửa</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function AdminQuestionEdit() {
  const { questionId = '' } = useParams();
  const data = useAsync(async () => {
    const cur = await api.getCurriculum();
    if (questionId === 'moi') return { cur, q: null };
    const q = (await api.listQuestions({ includeUnpublished: true })).find((x) => x.id === questionId) ?? null;
    return { cur, q };
  }, [questionId]);
  useTitle(questionId === 'moi' ? 'Thêm câu hỏi' : 'Sửa câu hỏi');
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  if (questionId !== 'moi' && !data.data.q) return <Empty title="Không tìm thấy câu hỏi" action={<Link className="btn" to="/quan-tri/cau-hoi">Về ngân hàng câu hỏi</Link>} />;
  return <QuestionForm key={questionId + (data.data.q?.version ?? 0)} q={data.data.q} lessons={data.data.cur.lessons.map((l) => ({ id: l.id, title: l.title, chapter: Number(l.chapterId.split('-')[1]) }))} />;
}

function QuestionForm({ q, lessons }: { q: Question | null; lessons: { id: string; title: string; chapter: number }[] }) {
  const toast = useToast();
  const nav = useNavigate();
  const stemText = q ? toEditable(q.stem) : '';
  const solText = q ? toEditable(q.solution) : '';
  const [type, setType] = useState<QuestionType>(q?.type ?? 'single');
  const [stem, setStem] = useState(stemText ?? '');
  const [replaceStem, setReplaceStem] = useState(stemText !== null);
  const [solution, setSolution] = useState(solText ?? '');
  const [replaceSol, setReplaceSol] = useState(solText !== null);
  const [options, setOptions] = useState<string[]>(q?.options ?? ['', '', '', '']);
  const [single, setSingle] = useState<number>(typeof q?.answer === 'number' ? q.answer : 0);
  const [tf, setTf] = useState<boolean[]>(Array.isArray(q?.answer) ? (q!.answer as boolean[]) : [true, true, true, true]);
  const [short, setShort] = useState(typeof q?.answer === 'string' ? q.answer : '');
  const [hints, setHints] = useState<string[]>(q?.hints.length ? q.hints : ['', '']);
  const [lessonId, setLessonId] = useState(q?.lessonId ?? '');
  const [difficulty, setDifficulty] = useState<Difficulty | ''>(q?.difficulty ?? 'co-ban');
  const [status, setStatus] = useState<PublishStatus>(q?.status ?? 'published');
  const [points, setPoints] = useState(q?.points ? String(q.points) : '');
  const [game, setGame] = useState(q?.gameEligible ?? true);
  const [rubric, setRubric] = useState<{ text: string; points: string; final: boolean }[]>(q?.rubric?.map((r) => ({ text: r.text, points: String(r.points), final: !!r.final })) ?? [{ text: '', points: '', final: false }]);
  const [finalLabel, setFinalLabel] = useState(q?.finalAnswer?.label ?? '');
  const [finalKind, setFinalKind] = useState<'number' | 'set' | 'text'>(q?.finalAnswer?.kind ?? 'number');
  const [finalAccept, setFinalAccept] = useState(q?.finalAnswer?.accept.join(' | ') ?? '');
  const [busy, setBusy] = useState(false);

  const build = (): Question => {
    const rich = (s: string): Block[] => (s.trim() ? [{ t: 'rich', source: s }] : []);
    const opts = type === 'single' || type === 'true-false' ? options.map((o) => o.trim()) : undefined;
    const lesson = lessons.find((l) => l.id === lessonId);
    return {
      ...(q ?? { id: '', position: undefined, source: undefined, part: null, tag: null, level: null }),
      type,
      stem: replaceStem ? rich(stem) : q!.stem,
      solution: replaceSol ? rich(solution) : q!.solution,
      options: opts,
      answer: type === 'single' ? single : type === 'true-false' ? tf.slice(0, options.length) : type === 'short' ? short.trim() : undefined,
      hints: hints.map((h) => h.trim()).filter(Boolean),
      lessonId: lessonId || null,
      chapter: lesson?.chapter ?? q?.chapter ?? null,
      difficulty: difficulty || null,
      status,
      points: points ? Number(points) : undefined,
      gameEligible: game && (type === 'single' || type === 'true-false'),
      version: q?.version ?? 1,
      origin: q?.origin ?? 'giao-vien',
      rubric: type === 'essay' ? rubric.filter((r) => r.text.trim() && Number(r.points.replace(',', '.')) > 0).map((r) => ({ text: r.text.trim(), points: Number(r.points.replace(',', '.')), ...(r.final ? { final: true } : {}) })) : undefined,
      finalAnswer: type === 'essay' && finalLabel.trim() && finalAccept.trim() ? { label: finalLabel.trim(), kind: finalKind, accept: finalAccept.split('|').map((x) => x.trim()).filter(Boolean) } : undefined,
    } as Question;
  };
  const preview = build();

  return (
    <form className="question-editor" onSubmit={async (e) => {
      e.preventDefault();
      setBusy(true);
      try {
        const saved = await api.saveQuestion(build());
        toast(q ? `Đã lưu phiên bản ${saved.version}` : 'Đã thêm câu hỏi');
        nav('/quan-tri/cau-hoi');
      } catch (x) { toast(errorText(x), 'error'); }
      finally { setBusy(false); }
    }}>
      <div className="stack">
        <Link to="/quan-tri/cau-hoi" className="small">← Ngân hàng câu hỏi</Link>
        <div className="panel">
          <h2>{q ? `Sửa câu hỏi (đang ở phiên bản ${q.version})` : 'Thêm câu hỏi mới'}</h2>
          {q?.source && <p className="small muted">Nguồn: {sourceLabel(q)}{q.tag && ` · mã ${q.tag}`}</p>}
          <div className="inline-fields">
            <div className="field"><label htmlFor="q-type">Dạng câu hỏi</label><select id="q-type" value={type} onChange={(e) => setType(e.target.value as QuestionType)}>{(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((t) => <option key={t} value={t}>{QUESTION_TYPE_LABELS[t]}</option>)}</select></div>
            <div className="field"><label htmlFor="q-lesson">Bài học</label><select id="q-lesson" value={lessonId} onChange={(e) => setLessonId(e.target.value)}><option value="">Không gắn bài</option>{lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</select></div>
            <div className="field"><label htmlFor="q-diff">Mức độ</label><select id="q-diff" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}><option value="">Chưa phân loại</option>{(Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((d) => <option key={d} value={d}>{DIFFICULTY_LABELS[d]}</option>)}</select></div>
            <div className="field"><label htmlFor="q-status">Trạng thái</label><select id="q-status" value={status} onChange={(e) => setStatus(e.target.value as PublishStatus)}>{(Object.keys(STATUS_TEXT) as PublishStatus[]).map((s) => <option key={s} value={s}>{STATUS_TEXT[s]}</option>)}</select></div>
            <div className="field"><label htmlFor="q-pts">Điểm (khi nằm trong đề)</label><input id="q-pts" type="number" min={0} step={0.25} value={points} onChange={(e) => setPoints(e.target.value)} placeholder="1" /></div>
          </div>
          {(type === 'single' || type === 'true-false') && <label className="check"><input type="checkbox" checked={game} onChange={(e) => setGame(e.target.checked)} /> Dùng trong trò chơi</label>}
        </div>

        <div className="panel">
          {q && stemText === null && (
            <div className="alert alert-info small">
              Đề gốc có hình vẽ, bảng hoặc định dạng từ tệp .tex nên đang được giữ nguyên.
              <label className="check" style={{ marginTop: 6 }}><input type="checkbox" checked={replaceStem} onChange={(e) => setReplaceStem(e.target.checked)} /> Thay đề bằng nội dung soạn mới</label>
            </div>
          )}
          {replaceStem && <RichField id="q-stem" label="Đề bài" value={stem} onChange={setStem} rows={5} />}
          {replaceStem && <ImageInsert onInsert={(line) => setStem((s) => (s.trim() ? s.trimEnd() + '\n\n' : '') + line)} />}
          <RichHelp />

          {(type === 'single' || type === 'true-false') && (
            <fieldset className="field">
              <legend className="label">{type === 'single' ? 'Phương án (chọn đáp án đúng)' : 'Các phát biểu (đánh dấu Đúng/Sai)'}</legend>
              {options.map((o, i) => (
                <div key={i} className="option-row">
                  {type === 'single' ? (
                    <label className="check"><input type="radio" name="correct" checked={single === i} onChange={() => setSingle(i)} /><span className="sr-only">Đáp án đúng là</span>{String.fromCharCode(65 + i)}</label>
                  ) : (
                    <select aria-label={`Phát biểu ${i + 1} đúng hay sai`} value={tf[i] ? 'd' : 's'} onChange={(e) => setTf(tf.map((x, k) => (k === i ? e.target.value === 'd' : x)))}><option value="d">Đúng</option><option value="s">Sai</option></select>
                  )}
                  <input type="text" aria-label={`Nội dung phương án ${i + 1}`} value={o} onChange={(e) => setOptions(options.map((x, k) => (k === i ? e.target.value : x)))} />
                  {options.length > 2 && <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setOptions(options.filter((_, k) => k !== i)); setTf(tf.filter((_, k) => k !== i)); if (single >= options.length - 1) setSingle(0); }}>Xóa</button>}
                </div>
              ))}
              {options.length < 6 && <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setOptions([...options, '']); setTf([...tf, true]); }}>Thêm phương án</button>}
            </fieldset>
          )}
          {type === 'short' && <div className="field"><label htmlFor="q-short">Đáp án</label><span className="hint">Hệ thống chấp nhận cách viết số khác nhau: 8440000, 8 440 000, 8.440.000.</span><input id="q-short" type="text" value={short} onChange={(e) => setShort(e.target.value)} /></div>}

          {q && solText === null && (
            <div className="alert alert-info small">
              Lời giải gốc có định dạng từ tệp .tex nên đang được giữ nguyên.
              <label className="check" style={{ marginTop: 6 }}><input type="checkbox" checked={replaceSol} onChange={(e) => setReplaceSol(e.target.checked)} /> Thay lời giải bằng nội dung soạn mới</label>
            </div>
          )}
          {replaceSol && <RichField id="q-sol" label="Lời giải" value={solution} onChange={setSolution} rows={6} />}
          {type === 'essay' && (
            <fieldset className="field rubric-edit">
              <legend className="label">Hướng dẫn chấm và điểm thành phần (theo điểm mặc định của câu)</legend>
              <span className="hint">Mỗi dòng một ý chấm. Đánh dấu “gắn đáp số” cho ý mà hệ thống được phép gợi ý điểm khi đáp số khớp. Tổng hiện tại: {rubric.reduce((x, r) => x + (Number(r.points.replace(',', '.')) || 0), 0)} điểm.</span>
              {rubric.map((r, i) => (
                <div key={i} className="option-row">
                  <input type="text" aria-label={`Ý chấm ${i + 1}`} value={r.text} placeholder="Ví dụ: Tìm đúng ƯCLN(24, 18) = 6" onChange={(e) => setRubric(rubric.map((x, k) => (k === i ? { ...x, text: e.target.value } : x)))} />
                  <input type="text" inputMode="decimal" aria-label={`Điểm ý ${i + 1}`} value={r.points} placeholder="1" style={{ maxWidth: 80 }} onChange={(e) => setRubric(rubric.map((x, k) => (k === i ? { ...x, points: e.target.value } : x)))} />
                  <label className="check small"><input type="checkbox" checked={r.final} onChange={(e) => setRubric(rubric.map((x, k) => (k === i ? { ...x, final: e.target.checked } : x)))} /> gắn đáp số</label>
                  {rubric.length > 1 && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRubric(rubric.filter((_, k) => k !== i))}>Xóa</button>}
                </div>
              ))}
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRubric([...rubric, { text: '', points: '', final: false }])}>Thêm ý chấm</button>
              <div className="inline-fields" style={{ marginTop: 10 }}>
                <div className="field"><label htmlFor="q-fl">Ô đáp số (không bắt buộc)</label><input id="q-fl" type="text" value={finalLabel} onChange={(e) => setFinalLabel(e.target.value)} placeholder="Ví dụ: Số nhóm nhiều nhất" /></div>
                <div className="field"><label htmlFor="q-fk">Kiểu đáp số</label><select id="q-fk" value={finalKind} onChange={(e) => setFinalKind(e.target.value as 'number' | 'set' | 'text')}><option value="number">Số</option><option value="set">Tập hợp {'{a; b; c}'}</option><option value="text">Chữ</option></select></div>
                <div className="field"><label htmlFor="q-fa">Đáp số đúng (nhiều cách viết ngăn bằng |)</label><input id="q-fa" type="text" value={finalAccept} onChange={(e) => setFinalAccept(e.target.value)} placeholder="Ví dụ: 6  hoặc  {1;2;3;6}" /></div>
              </div>
            </fieldset>
          )}
          <fieldset className="field">
            <legend className="label">Gợi ý theo tầng (hiện trước khi học sinh xem lời giải)</legend>
            {hints.map((h, i) => <input key={i} type="text" aria-label={`Gợi ý ${i + 1}`} value={h} placeholder={i === 0 ? 'Gợi ý 1: phương pháp cần dùng' : 'Gợi ý 2: bước bắt đầu'} onChange={(e) => setHints(hints.map((x, k) => (k === i ? e.target.value : x)))} style={{ marginBottom: 6 }} />)}
          </fieldset>
        </div>
        <div className="btn-row"><button className="btn" disabled={busy}>{busy ? 'Đang lưu…' : q ? 'Lưu phiên bản mới' : 'Thêm câu hỏi'}</button></div>
      </div>
      <aside className="question-preview">
        <h3>Xem trước (đã hiện đáp án)</h3>
        {preview.stem.length ? <QuestionView q={preview} value={type === 'single' ? single : type === 'true-false' ? tf : type === 'short' ? short : null} reveal={type === 'essay' ? null : preview} /> : <p className="muted">Nhập đề bài để xem trước.</p>}
        {preview.solution.length > 0 && <div className="solution content"><strong>Lời giải</strong><Blocks blocks={preview.solution} /></div>}
      </aside>
    </form>
  );
}

/** Chèn hình minh họa: thu nhỏ ảnh (tối đa 900 px), lưu dạng WebP nhúng trong câu hỏi. */
function ImageInsert({ onInsert }: { onInsert: (line: string) => void }) {
  const toast = useToast();
  const [alt, setAlt] = useState('');
  return (
    <div className="image-insert inline-fields">
      <div className="field"><label htmlFor="img-alt">Mô tả hình (cho học sinh khiếm thị)</label><input id="img-alt" type="text" value={alt} onChange={(e) => setAlt(e.target.value)} placeholder="Ví dụ: Hình lục giác đều ABCDEF tâm O" /></div>
      <div className="field"><label htmlFor="img-file">Chèn hình minh họa</label>
        <input id="img-file" type="file" accept="image/png,image/jpeg,image/webp" onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          if (file.size > 8 * 1024 * 1024) return toast('Ảnh quá lớn (tối đa 8 MB).', 'error');
          try {
            const bmp = await createImageBitmap(file);
            const scale = Math.min(1, 900 / Math.max(bmp.width, bmp.height));
            const c = document.createElement('canvas');
            c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
            c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
            let url = c.toDataURL('image/webp', 0.85);
            if (!url.startsWith('data:image/webp')) url = c.toDataURL('image/png');
            if (url.length > 700_000) return toast('Ảnh sau khi thu nhỏ vẫn quá lớn – hãy dùng ảnh đơn giản hơn.', 'error');
            onInsert(`![${alt.replace(/[[\]]/g, '').trim() || 'Hình minh họa'}](${url})`);
            toast('Đã chèn hình vào đề bài');
          } catch { toast('Không đọc được ảnh này.', 'error'); }
        }} />
      </div>
    </div>
  );
}

/** Nguồn câu hỏi; nhãn "trợ lý soạn, chờ duyệt" tự mất khi giáo viên đã duyệt câu. */
function sourceLabel(q: { source?: string; position?: number; origin?: string; status: string }): string {
  if (!q.source) return 'Soạn trên web';
  if (q.origin === 'tro-ly') return q.status === 'published' ? 'TMath – Kiểm tra nhanh (đã duyệt)' : q.source;
  return q.position ? `${q.source} · câu ${q.position}` : q.source;
}
