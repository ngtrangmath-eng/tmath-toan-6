// Khu vực giáo viên – Kiểm tra nhanh: soạn/duyệt đề 4 câu từng bài, chấm tự luận, xem kết quả, xuất báo cáo.
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../../data';
import type { QuickResultRow } from '../../data/api';
import type { Lesson, PublishStatus, Question, QuickQuiz } from '../../domain/types';
import { ESSAY_STATE_LABELS, fmtPoints, QUICK_DEFAULT_POINTS, QUICK_SLOT_LABELS, QUICK_SLOT_TYPES, scaledRubric, validateQuickQuiz } from '../../domain/quickquiz';
import { Blocks } from '../../components/Blocks';
import { MathText } from '../../components/MathText';
import { QuestionView } from '../../components/QuestionView';
import { Empty, ErrorState, Loading } from '../../components/States';
import { downloadText, toCsv } from '../../lib/csv';
import { errorText, useAsync, useTitle, useToast } from '../../lib/hooks';

const STATUS: Record<PublishStatus, string> = { draft: 'Bản nháp – chưa mở cho học sinh', published: 'Đã duyệt – học sinh đang làm', hidden: 'Đang ẩn' };

export function AdminQuickQuiz() {
  useTitle('Kiểm tra nhanh');
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'soan';
  const setTab = (t: string) => { const p = new URLSearchParams(params); p.set('tab', t); setParams(p, { replace: true }); };
  return (
    <div className="stack">
      <div className="panel">
        <h2>Kiểm tra nhanh – Em đã hiểu bài chưa?</h2>
        <p className="small">Mỗi bài 4 câu: Câu 1, 2 trắc nghiệm (A–D); Câu 3 tự luận trình bày cách giải; Câu 4 tự luận vận dụng/phân hóa. Điểm đề xuất 1 – 1 – 3 – 5, thầy cô chỉnh được nhưng tổng luôn bằng 10.
          Câu hỏi dùng chung ngân hàng câu hỏi; câu do trợ lý soạn ở trạng thái nháp và chỉ mở cho học sinh sau khi thầy cô duyệt. Kết quả là kết quả tự học, không thay điểm kiểm tra chính thức trên lớp.</p>
        <div className="tabs" role="tablist">
          {[['soan', 'Soạn và duyệt đề'], ['cham', 'Chấm tự luận'], ['ket-qua', 'Kết quả và báo cáo']].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}
        </div>
      </div>
      {tab === 'soan' && <Compose />}
      {tab === 'cham' && <Results pendingOnly />}
      {tab === 'ket-qua' && <Results />}
    </div>
  );
}

function Compose() {
  const [params, setParams] = useSearchParams();
  const data = useAsync(async () => ({ quizzes: await api.listQuickQuizzes(), cur: await api.getCurriculum(), qs: await api.listQuestions({ includeUnpublished: true }) }), []);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { quizzes, cur, qs } = data.data;
  const lessons = cur.lessons.filter((l) => l.kind === 'lesson');
  const sel = params.get('bai');
  const open = (id: string | null) => { const p = new URLSearchParams(params); if (id) p.set('bai', id); else p.delete('bai'); setParams(p, { replace: true }); };
  const lesson = lessons.find((l) => l.id === sel);
  if (lesson) return <QuizEditor key={lesson.id} lesson={lesson} quiz={quizzes.find((q) => q.lessonId === lesson.id) ?? null} qs={qs} onBack={() => open(null)} onSaved={data.reload} />;
  return (
    <div className="panel">
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Bài học</th><th>Trạng thái đề</th><th>Câu chưa duyệt</th><th>Điểm</th><th /></tr></thead>
          <tbody>
            {lessons.map((l) => {
              const q = quizzes.find((x) => x.lessonId === l.id);
              const drafts = q ? q.questionIds.filter((id) => qs.find((x) => x.id === id)?.status !== 'published').length : null;
              return (
                <tr key={l.id}>
                  <td>{l.title}</td>
                  <td>{q ? <span className={`tag ${q.status === 'published' ? 'tag-ok' : q.status === 'draft' ? 'tag-warn' : 'tag-grey'}`}>{STATUS[q.status]}</span> : <span className="muted">Chưa có đề</span>}</td>
                  <td>{drafts === null ? '—' : drafts}</td>
                  <td className="small">{q ? q.points.map(fmtPoints).join(' – ') : '—'}</td>
                  <td><button className="btn btn-secondary btn-sm" onClick={() => open(l.id)}>{q ? 'Mở để xem, sửa, duyệt' : 'Soạn đề'}</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function QuizEditor({ lesson, quiz, qs, onBack, onSaved }: { lesson: Lesson; quiz: QuickQuiz | null; qs: Question[]; onBack: () => void; onSaved: () => void }) {
  const toast = useToast();
  const [ids, setIds] = useState<string[]>(quiz?.questionIds ?? ['', '', '', '']);
  const [points, setPoints] = useState<string[]>((quiz?.points ?? QUICK_DEFAULT_POINTS).map(String));
  const [busy, setBusy] = useState(false);
  const find = (id: string) => qs.find((q) => q.id === id);
  const pts = points.map((x) => Number(x.replace(',', '.')));
  const total = Math.round(pts.reduce((s, x) => s + (Number.isFinite(x) ? x : 0), 0) * 100) / 100;
  const errs = validateQuickQuiz({ questionIds: ids, points: pts }, find);
  const notApproved = ids.map(find).filter((q): q is Question => !!q && q.status !== 'published');

  async function save(status: PublishStatus) {
    setBusy(true);
    try {
      await api.saveQuickQuiz({ lessonId: lesson.id, questionIds: ids, points: pts, status });
      toast(status === 'published' ? 'Đã duyệt – học sinh làm được đề này' : status === 'hidden' ? 'Đã ẩn đề' : 'Đã lưu bản nháp');
      onSaved();
    } catch (e) { toast(errorText(e), 'error'); } finally { setBusy(false); }
  }

  return (
    <div className="stack">
      <button className="btn btn-ghost btn-sm" onClick={onBack} style={{ justifySelf: 'start' }}>← Danh sách bài</button>
      <div className="panel">
        <h2>{lesson.title}</h2>
        <p className="small">Trạng thái: <strong>{quiz ? STATUS[quiz.status] : 'Chưa có đề'}</strong>{quiz?.updatedAt && ` · cập nhật ${new Date(quiz.updatedAt).toLocaleString('vi-VN')}`}</p>
        {notApproved.length > 0 && <p className="alert alert-warn small">{notApproved.length} câu đang là bản nháp{notApproved.some((q) => q.origin === 'tro-ly') ? ' do trợ lý soạn' : ''}. Thầy cô đọc kĩ đề, đáp án, lời giải và hướng dẫn chấm; bấm “Duyệt và mở cho học sinh” để xuất bản cả 4 câu.</p>}
      </div>
      {ids.map((id, i) => {
        const q = find(id);
        const options = qs.filter((x) => x.type === QUICK_SLOT_TYPES[i] && (x.lessonId === lesson.id || x.id === id));
        return (
          <section key={i} className="panel quick-slot">
            <div className="inline-fields">
              <div className="field" style={{ flex: 3 }}>
                <label htmlFor={`slot-${i}`}>{QUICK_SLOT_LABELS[i]}</label>
                <select id={`slot-${i}`} value={id} onChange={(e) => setIds(ids.map((x, k) => (k === i ? e.target.value : x)))}>
                  <option value="">– Chọn câu trong ngân hàng của bài –</option>
                  {options.map((o) => <option key={o.id} value={o.id}>{o.id} · {o.status === 'published' ? 'đã duyệt' : 'nháp'}{o.origin === 'tro-ly' && o.status !== 'published' ? ' · trợ lý soạn' : ''}</option>)}
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor={`pts-${i}`}>Điểm</label>
                <input id={`pts-${i}`} type="number" min={0.25} step={0.25} value={points[i]} onChange={(e) => setPoints(points.map((x, k) => (k === i ? e.target.value : x)))} />
              </div>
            </div>
            {q ? (
              <div className="slot-preview">
                <div className="btn-row" style={{ marginBottom: 8 }}>
                  <span className={`tag ${q.status === 'published' ? 'tag-ok' : 'tag-warn'}`}>{q.status === 'published' ? 'Đã duyệt' : 'Bản nháp'}</span>
                  {q.origin === 'tro-ly' && q.status !== 'published' && <span className="tag tag-violet">Trợ lý soạn – cần giáo viên kiểm tra</span>}
                  <Link className="btn btn-ghost btn-sm" to={`/quan-tri/cau-hoi/${q.id}`}>Sửa câu này (đề, đáp án, hình, hướng dẫn chấm)</Link>
                </div>
                <QuestionView q={q} value={q.type === 'single' ? (q.answer as number) : null} reveal={q.type === 'single' ? q : null} showMeta={false} />
                <details><summary>Lời giải{q.type === 'essay' ? ', hướng dẫn chấm và đáp số tự chấm' : ''}</summary>
                  <div className="content"><Blocks blocks={q.solution} /></div>
                  {q.type === 'essay' && (
                    <>
                      <table className="data">
                        <thead><tr><th>Ý chấm</th><th>Điểm (theo {fmtPoints(pts[i] || 0)} điểm của câu)</th></tr></thead>
                        <tbody>{scaledRubric(q, pts[i] || q.points || 1).map((r, k) => <tr key={k}><td><MathText text={r.text} />{r.final && <span className="tag tag-grey"> gắn với đáp số</span>}</td><td>{fmtPoints(r.points)}</td></tr>)}</tbody>
                      </table>
                      {q.finalAnswer ? <p className="small">Đáp số tự kiểm tra: <MathText text={q.finalAnswer.label} /> = <strong>{q.finalAnswer.accept.join(' hoặc ')}</strong> (chỉ gợi ý điểm, giáo viên chấm/duyệt chính thức)</p> : <p className="small muted">Câu này không có ô đáp số – chấm hoàn toàn theo hướng dẫn chấm.</p>}
                      {!q.rubric?.length && <p className="alert alert-warn small">Câu này chưa có hướng dẫn chấm chi tiết – hãy bổ sung trong trang sửa câu hỏi.</p>}
                    </>
                  )}
                </details>
              </div>
            ) : <p className="muted small">Chưa chọn câu. <Link to="/quan-tri/cau-hoi/moi">Thêm câu mới vào ngân hàng</Link> (gắn bài “{lesson.title}”) rồi chọn ở đây.</p>}
          </section>
        );
      })}
      <div className="panel">
        <p>Tổng điểm: <strong className={total === 10 ? 'ok-text' : 'bad-text'}>{fmtPoints(total)}/10</strong></p>
        {errs.length > 0 && <ul className="small bad-text">{errs.map((e) => <li key={e}>{e}</li>)}</ul>}
        <div className="btn-row">
          <button className="btn btn-secondary" onClick={() => save('draft')} disabled={busy || errs.length > 0}>Lưu bản nháp</button>
          <button className="btn" onClick={() => save('published')} disabled={busy || errs.length > 0}>Duyệt và mở cho học sinh</button>
          {quiz?.status === 'published' && <button className="btn btn-ghost" onClick={() => save('hidden')} disabled={busy || errs.length > 0}>Tạm ẩn đề</button>}
        </div>
      </div>
    </div>
  );
}

function Results({ pendingOnly = false }: { pendingOnly?: boolean }) {
  const [classId, setClassId] = useState('');
  const [lessonId, setLessonId] = useState('');
  const [anon, setAnon] = useState(false);
  const meta = useAsync(async () => ({ classes: await api.listClasses(), cur: await api.getCurriculum() }), []);
  const rows = useAsync(() => api.listQuickQuizResults({ classId: classId || undefined, lessonId: lessonId || undefined }), [classId, lessonId]);
  const list = useMemo(() => (rows.data ?? []).filter((r) => !pendingOnly || r.pending > 0), [rows.data, pendingOnly]);
  if (meta.loading) return <Loading />;
  if (meta.error || !meta.data) return <ErrorState error={meta.error} onRetry={meta.reload} />;
  const lessonTitle = (id: string | null) => meta.data!.cur.lessons.find((l) => l.id === id)?.title ?? '';
  const order = new Map<string, number>();
  const nameOf = (r: QuickResultRow) => {
    if (!anon) return r.student.displayName;
    if (!order.has(r.student.id)) order.set(r.student.id, order.size + 1);
    return `HS${String(order.get(r.student.id)).padStart(2, '0')}`;
  };

  function exportCsv() {
    const head = [...(anon ? [] : ['Mã HS']), 'Học sinh', 'Bài học', 'Lần làm', 'Nộp lúc', 'Thời gian làm (giây)', 'Điểm trắc nghiệm', 'Câu 3', 'Câu 4', 'Tổng (/10)', 'Trạng thái chấm'];
    const data = list.map((r) => [...(anon ? [] : [r.student.studentCode ?? '']), nameOf(r), lessonTitle(r.lessonId), r.attemptNo, new Date(r.submittedAt).toLocaleString('vi-VN'), r.seconds ?? '',
      fmtPoints(r.mcScore), ESSAY_STATE_LABELS[r.essayStates[0]] ?? '', ESSAY_STATE_LABELS[r.essayStates[1]] ?? '', r.total === null ? '' : fmtPoints(r.total), r.total === null ? 'Chờ chấm' : r.official ? 'Giáo viên đã chấm' : 'Có câu học sinh tự chấm']);
    downloadText(`TMath_kiem-tra-nhanh_${new Date().toISOString().slice(0, 10)}${anon ? '_an-danh' : ''}.csv`, toCsv([head, ...data]));
  }

  return (
    <div className="panel">
      <div className="inline-fields">
        <div className="field"><label htmlFor="kq-lop">Lớp</label><select id="kq-lop" value={classId} onChange={(e) => setClassId(e.target.value)}><option value="">Tất cả lớp của tôi</option>{meta.data.classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="field"><label htmlFor="kq-bai">Bài học</label><select id="kq-bai" value={lessonId} onChange={(e) => setLessonId(e.target.value)}><option value="">Tất cả bài</option>{meta.data.cur.lessons.filter((l) => l.kind === 'lesson').map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</select></div>
        {!pendingOnly && <label className="check" style={{ alignSelf: 'end' }}><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Ẩn danh khi xuất</label>}
      </div>
      {rows.loading ? <Loading /> : rows.error ? <ErrorState error={rows.error} onRetry={rows.reload} /> : !list.length ? (
        <Empty title={pendingOnly ? 'Không có bài chờ chấm' : 'Chưa có bài làm'}>{pendingOnly ? 'Các câu tự luận đã được chấm hết.' : 'Kết quả hiện khi học sinh trong lớp của thầy cô nộp bài kiểm tra nhanh.'}</Empty>
      ) : (
        <>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Mã HS</th><th>Học sinh</th><th>Bài</th><th>Lần</th><th>Nộp lúc</th><th>TN</th><th>Tự luận</th><th>Tổng</th><th /></tr></thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.attemptId}>
                    <td><code>{r.student.studentCode ?? '—'}</code></td>
                    <td>{nameOf(r)}</td>
                    <td className="small">{lessonTitle(r.lessonId)}</td>
                    <td>{r.attemptNo}</td>
                    <td className="small">{new Date(r.submittedAt).toLocaleString('vi-VN')}</td>
                    <td>{fmtPoints(r.mcScore)}/{fmtPoints(r.mcMax)}</td>
                    <td className="small">{r.essayStates.map((s) => ESSAY_STATE_LABELS[s]).join(' · ')}</td>
                    <td>{r.total === null ? <span className="muted">chờ chấm</span> : <strong>{fmtPoints(r.total)}</strong>}</td>
                    <td><Link className="btn btn-secondary btn-sm" to={`/kiem-tra-nhanh/ket-qua/${r.attemptId}`}>{r.pending ? 'Chấm' : 'Xem'}</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!pendingOnly && <div className="btn-row" style={{ marginTop: 12 }}><button className="btn btn-secondary" onClick={exportCsv}>Xuất CSV (đánh giá năng lực tự học)</button></div>}
        </>
      )}
    </div>
  );
}
