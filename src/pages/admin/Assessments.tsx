import { useState } from 'react';
import { api } from '../../data';
import { ASSESSMENT_TYPE_LABELS, type Assessment, type AssessmentType, type PublishStatus } from '../../domain/types';
import { MathText } from '../../components/MathText';
import { ErrorState, Loading } from '../../components/States';
import { errorText, useAsync, useTitle, useToast } from '../../lib/hooks';
import { STATUS_TEXT } from './Lessons';

export function AdminAssessments() {
  useTitle('Đề kiểm tra');
  const toast = useToast();
  const data = useAsync(async () => ({ list: (await api.listAssessments()).filter((a) => a.type !== 'kiem-tra-ngan' || a.custom), qs: await api.listQuestions({ includeUnpublished: true }), cur: await api.getCurriculum() }), []);
  const [creating, setCreating] = useState(false);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { list, qs, cur } = data.data;

  async function patch(a: Assessment, p: Partial<Assessment>) {
    try { await api.saveAssessment({ ...a, ...p }); toast('Đã lưu đề'); data.reload(); } catch (e) { toast(errorText(e), 'error'); }
  }

  return (
    <div className="stack">
      <p className="muted">Đề trên website mặc định là đề <strong>tự luyện</strong>. Kiểm tra ngắn sau mỗi bài được tạo tự động từ các câu khách quan của bài (cần ít nhất 3 câu).</p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Đề</th><th>Nhóm</th><th>Số câu</th><th>Thời gian (phút)</th><th>Trộn câu</th><th>Trạng thái</th></tr></thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id}>
                <td>{a.title}<br /><span className="small muted">{a.source ?? 'Tạo trên web'}</span></td>
                <td className="small">{ASSESSMENT_TYPE_LABELS[a.type]}</td>
                <td>{a.questionIds.length}</td>
                <td>
                  <label className="sr-only" htmlFor={'d-' + a.id}>Thời gian</label>
                  <select id={'d-' + a.id} value={a.durationMinutes ?? ''} onChange={(e) => patch(a, { durationMinutes: e.target.value ? Number(e.target.value) : null })}>
                    <option value="">Không giới hạn</option>
                    {[10, 15, 20, 30, 45, 60, 90].map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                </td>
                <td><input type="checkbox" aria-label="Trộn thứ tự câu" checked={!!a.shuffle} onChange={(e) => patch(a, { shuffle: e.target.checked })} /></td>
                <td>
                  <label className="sr-only" htmlFor={'s-' + a.id}>Trạng thái</label>
                  <select id={'s-' + a.id} value={a.status} onChange={(e) => patch(a, { status: e.target.value as PublishStatus })}>
                    {(Object.keys(STATUS_TEXT) as PublishStatus[]).map((s) => <option key={s} value={s}>{STATUS_TEXT[s]}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!creating ? <div><button className="btn" onClick={() => setCreating(true)}>Tạo đề từ ngân hàng câu hỏi</button></div> : <NewAssessment qs={qs} chapters={cur.chapters.map((c) => ({ n: Number(c.id.split('-')[1]), label: `${c.short}. ${c.title}` }))} onDone={() => { setCreating(false); data.reload(); }} />}
    </div>
  );
}

function NewAssessment({ qs, chapters, onDone }: { qs: Awaited<ReturnType<typeof api.listQuestions>>; chapters: { n: number; label: string }[]; onDone: () => void }) {
  const toast = useToast();
  const [title, setTitle] = useState('');
  const [type, setType] = useState<AssessmentType>('tu-luyen');
  const [duration, setDuration] = useState('');
  const [chapter, setChapter] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const pool = qs.filter((q) => q.status === 'published' && (!chapter || String(q.chapter) === chapter));
  return (
    <form className="panel" onSubmit={async (e) => {
      e.preventDefault();
      try {
        await api.saveAssessment({ id: '', title, type, questionIds: picked, durationMinutes: duration ? Number(duration) : null, mode: 'tu-luyen', status: 'published', shuffle: false, custom: true });
        toast('Đã tạo đề');
        onDone();
      } catch (x) { toast(errorText(x), 'error'); }
    }}>
      <h2>Tạo đề mới</h2>
      <div className="inline-fields">
        <div className="field"><label htmlFor="a-title">Tên đề</label><input id="a-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
        <div className="field"><label htmlFor="a-type">Nhóm</label><select id="a-type" value={type} onChange={(e) => setType(e.target.value as AssessmentType)}>{(Object.keys(ASSESSMENT_TYPE_LABELS) as AssessmentType[]).map((t) => <option key={t} value={t}>{ASSESSMENT_TYPE_LABELS[t]}</option>)}</select></div>
        <div className="field"><label htmlFor="a-dur">Thời gian (phút)</label><input id="a-dur" type="number" min={1} max={180} value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="Không giới hạn" /></div>
        <div className="field"><label htmlFor="a-ch">Lọc theo chương</label><select id="a-ch" value={chapter} onChange={(e) => setChapter(e.target.value)}><option value="">Tất cả</option>{chapters.map((c) => <option key={c.n} value={c.n}>{c.label}</option>)}</select></div>
      </div>
      <p className="small">Đã chọn <strong>{picked.length}</strong> câu.</p>
      <div className="pick-list">
        {pool.map((q) => {
          const first = q.stem.find((b) => b.t === 'p' || b.t === 'rich');
          const text = first?.t === 'p' ? first.text : first?.t === 'rich' ? first.source : '(câu có hình vẽ)';
          return (
            <label key={q.id} className="check pick">
              <input type="checkbox" checked={picked.includes(q.id)} onChange={(e) => setPicked(e.target.checked ? [...picked, q.id] : picked.filter((x) => x !== q.id))} />
              <span><MathText text={text.slice(0, 160)} /></span>
            </label>
          );
        })}
      </div>
      <div className="btn-row"><button className="btn" disabled={!picked.length || !title.trim()}>Tạo đề</button><button type="button" className="btn btn-ghost" onClick={onDone}>Hủy</button></div>
    </form>
  );
}
