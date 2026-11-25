import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../data';
import { newId } from '../../lib/id';
import { EXPANSION_LABELS, type ExpansionCategory, type ExpansionItem, type Lesson, type PublishStatus } from '../../domain/types';
import { RichText } from '../../components/MathText';
import { Empty, ErrorState, Loading } from '../../components/States';
import { errorText, useAsync, useTitle, useToast } from '../../lib/hooks';

export const STATUS_TEXT: Record<PublishStatus, string> = { draft: 'Bản nháp', published: 'Đã xuất bản', hidden: 'Đang ẩn' };

export function RichHelp() {
  return (
    <details className="small muted rich-help">
      <summary>Cách gõ công thức và định dạng</summary>
      <ul>
        <li>Công thức trong dòng: <code>{'$A=\\{1;2;3\\}$'}</code>, <code>{'$a^2$'}</code>, <code>{'$\\dfrac{1}{2}$'}</code>, <code>{'$4\\in A$'}</code>.</li>
        <li>Công thức riêng một dòng: <code>$$a\cdot(b+c)=a\cdot b+a\cdot c$$</code></li>
        <li>Chữ đậm: <code>**quan trọng**</code>. Danh sách: bắt đầu dòng bằng <code>- </code>.</li>
        <li>Để trống một dòng để sang đoạn mới.</li>
      </ul>
    </details>
  );
}

export function RichField({ id, label, value, onChange, hint, rows = 5 }: { id: string; label: string; value: string; onChange: (v: string) => void; hint?: string; rows?: number }) {
  const [preview, setPreview] = useState(false);
  return (
    <div className="field">
      <div className="rich-field-head">
        <label htmlFor={id}>{label}</label>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPreview((p) => !p)} aria-pressed={preview}>{preview ? 'Soạn' : 'Xem trước'}</button>
      </div>
      {hint && <span className="hint">{hint}</span>}
      {preview ? <div className="rich-preview content">{value.trim() ? <RichText source={value} /> : <span className="muted">Chưa có nội dung.</span>}</div> : <textarea id={id} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />}
    </div>
  );
}

export function AdminLessons() {
  useTitle('Quản lý bài học');
  const data = useAsync(() => api.getCurriculum(), []);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const cur = data.data;
  return (
    <div className="stack">
      <div className="btn-row" style={{ justifyContent: 'space-between' }}>
        <p className="muted" style={{ margin: 0 }}>Nội dung chuyển từ tệp .tex giữ nguyên. Thầy/cô bổ sung Mục tiêu và Mở rộng kiến thức, ẩn/hiện bài hoặc tạo bài mới.</p>
        <Link className="btn" to="/quan-tri/bai-hoc/moi">Tạo bài học mới</Link>
      </div>
      {cur.chapters.map((c) => (
        <div key={c.id} className="panel">
          <h3>{c.short}. {c.title}</h3>
          {c.lessonIds.length === 0 ? <p className="muted small">Chưa có bài.</p> : (
            <div className="table-wrap">
              <table className="data">
                <thead><tr><th>Bài</th><th>Trạng thái</th><th>Mục tiêu</th><th>Mở rộng</th><th>Nguồn</th><th></th></tr></thead>
                <tbody>
                  {c.lessonIds.map((id) => {
                    const l = cur.lessons.find((x) => x.id === id)!;
                    return (
                      <tr key={id}>
                        <td>{l.title}</td>
                        <td><span className={`tag ${l.status === 'published' ? 'tag-ok' : 'tag-warn'}`}>{STATUS_TEXT[l.status]}</span></td>
                        <td>{l.objectives.trim() ? '✓' : <span className="muted">Chưa có</span>}</td>
                        <td>{l.expansion.length ? `${l.expansion.length} mục` : <span className="muted">Chưa có</span>}{!l.expansionEnabled && ' (tắt)'}</td>
                        <td className="small muted">{l.custom ? 'Soạn trên web' : l.source}</td>
                        <td><Link to={`/quan-tri/bai-hoc/${l.id}`}>Chỉnh sửa</Link> · <Link to={`/tu-hoc/${l.id}`}>Xem</Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function AdminLessonEdit() {
  const { lessonId = '' } = useParams();
  const data = useAsync(() => api.getLesson(lessonId), [lessonId]);
  useTitle('Sửa bài học');
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorState error={data.error} onRetry={data.reload} />;
  if (!data.data) return <Empty title="Không tìm thấy bài học" />;
  return <LessonForm key={data.data.id + data.data.updatedAt} lesson={data.data} />;
}

function LessonForm({ lesson }: { lesson: Lesson }) {
  const toast = useToast();
  const [title, setTitle] = useState(lesson.title);
  const [status, setStatus] = useState<PublishStatus>(lesson.status);
  const [objectives, setObjectives] = useState(lesson.objectives);
  const [enabled, setEnabled] = useState(lesson.expansionEnabled);
  const [items, setItems] = useState<ExpansionItem[]>(lesson.expansion);
  const [busy, setBusy] = useState(false);
  const upd = (i: number, p: Partial<ExpansionItem>) => setItems(items.map((x, k) => (k === i ? { ...x, ...p } : x)));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api.saveLessonOverride({ lessonId: lesson.id, title: title.trim() || lesson.title, status, objectives, expansionEnabled: enabled, expansion: items });
      toast('Đã lưu bài học');
    } catch (x) { toast(errorText(x), 'error'); }
    finally { setBusy(false); }
  }

  return (
    <form className="stack" onSubmit={save}>
      <Link to="/quan-tri/bai-hoc" className="small">← Danh sách bài học</Link>
      <div className="panel">
        <h2>{lesson.title}</h2>
        <p className="small muted">{lesson.kicker}{lesson.source && ` · nguồn: ${lesson.source}`}. Kiến thức trọng tâm, Ví dụ và Tổng kết lấy từ tệp .tex; muốn sửa, thầy/cô sửa tệp .tex rồi chạy lại bộ chuyển đổi.</p>
        <div className="inline-fields">
          <div className="field"><label htmlFor="l-title">Tên bài</label><input id="l-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="field">
            <label htmlFor="l-status">Trạng thái</label>
            <select id="l-status" value={status} onChange={(e) => setStatus(e.target.value as PublishStatus)}>
              {(Object.keys(STATUS_TEXT) as PublishStatus[]).map((s) => <option key={s} value={s}>{STATUS_TEXT[s]}</option>)}
            </select>
          </div>
        </div>
      </div>
      <div className="panel">
        <h3>1. Mục tiêu bài học</h3>
        <RichField id="l-obj" label="Yêu cầu cần đạt" value={objectives} onChange={setObjectives} hint="Mỗi yêu cầu một dòng, bắt đầu bằng “- ”." />
        <RichHelp />
      </div>
      <div className="panel">
        <h3>4. Mở rộng kiến thức (tự chọn)</h3>
        <label className="check"><input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} /> Hiện phần mở rộng cho học sinh</label>
        {items.map((it, i) => (
          <fieldset key={it.id} className="expansion-item">
            <legend>Mục mở rộng {i + 1}</legend>
            <div className="inline-fields">
              <div className="field">
                <label htmlFor={'cat-' + it.id}>Nhóm</label>
                <select id={'cat-' + it.id} value={it.category} onChange={(e) => upd(i, { category: e.target.value as ExpansionCategory })}>
                  {(Object.keys(EXPANSION_LABELS) as ExpansionCategory[]).map((c) => <option key={c} value={c}>{EXPANSION_LABELS[c]}</option>)}
                </select>
              </div>
              <div className="field"><label htmlFor={'t-' + it.id}>Tiêu đề</label><input id={'t-' + it.id} type="text" value={it.title} onChange={(e) => upd(i, { title: e.target.value })} required /></div>
            </div>
            <RichField id={'b-' + it.id} label="Nội dung" value={it.body} onChange={(v) => upd(i, { body: v })} />
            <button type="button" className="btn btn-danger btn-sm" onClick={() => setItems(items.filter((_, k) => k !== i))}>Xóa mục này</button>
          </fieldset>
        ))}
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setItems([...items, { id: newId('mr-'), category: 'nang-cao', title: '', body: '' }])}>Thêm mục mở rộng</button>
      </div>
      <div className="btn-row sticky-actions">
        <button className="btn" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu bài học'}</button>
        <Link className="btn btn-ghost" to={`/tu-hoc/${lesson.id}`}>Xem như học sinh</Link>
      </div>
    </form>
  );
}

export function AdminLessonNew() {
  useTitle('Tạo bài học');
  const toast = useToast();
  const nav = useNavigate();
  const cur = useAsync(() => api.getCurriculum(), []);
  const [f, setF] = useState({ chapterId: 'chuong-3', title: '', number: '', core: '', examples: '', summary: '' });
  const [busy, setBusy] = useState(false);
  if (cur.loading || !cur.data) return <Loading />;
  return (
    <form className="stack" onSubmit={async (e) => {
      e.preventDefault();
      setBusy(true);
      try {
        const l = await api.createLesson({ ...f, number: f.number ? Number(f.number) : null });
        toast('Đã tạo bài ở dạng bản nháp. Thêm mục tiêu, mở rộng rồi xuất bản.');
        nav(`/quan-tri/bai-hoc/${l.id}`);
      } catch (x) { toast(errorText(x), 'error'); }
      finally { setBusy(false); }
    }}>
      <Link to="/quan-tri/bai-hoc" className="small">← Danh sách bài học</Link>
      <div className="panel">
        <h2>Tạo bài học mới</h2>
        <div className="inline-fields">
          <div className="field">
            <label htmlFor="n-ch">Chương</label>
            <select id="n-ch" value={f.chapterId} onChange={(e) => setF({ ...f, chapterId: e.target.value })}>
              {cur.data.chapters.map((c) => <option key={c.id} value={c.id}>{c.short}. {c.title}</option>)}
            </select>
          </div>
          <div className="field"><label htmlFor="n-no">Số bài</label><input id="n-no" type="number" min={1} max={60} value={f.number} onChange={(e) => setF({ ...f, number: e.target.value })} /></div>
        </div>
        <div className="field"><label htmlFor="n-title">Tên bài</label><input id="n-title" type="text" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} required /></div>
        <RichHelp />
      </div>
      <div className="panel">
        <RichField id="n-core" label="2. Kiến thức trọng tâm" value={f.core} onChange={(v) => setF({ ...f, core: v })} rows={8} />
        <RichField id="n-ex" label="3. Ví dụ minh họa" value={f.examples} onChange={(v) => setF({ ...f, examples: v })} rows={8} />
        <RichField id="n-sum" label="5. Tổng kết bài học" value={f.summary} onChange={(v) => setF({ ...f, summary: v })} rows={5} />
        <p className="small muted">Mục tiêu (1) và Mở rộng kiến thức (4) thêm ở bước sau.</p>
      </div>
      <div className="btn-row"><button className="btn" disabled={busy}>{busy ? 'Đang tạo…' : 'Tạo bản nháp'}</button></div>
    </form>
  );
}
