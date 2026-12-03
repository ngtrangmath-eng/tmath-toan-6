import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../data';
import { loadTeacherWorkspace } from '../../data/teacher-workspace';
import { assignmentProgress, dateTimeVN } from '../../domain/assignments';
import { ErrorState, Loading } from '../../components/States';
import { ConfirmButton } from '../../components/ConfirmButton';
import { errorText, useAsync, useTitle, useToast } from '../../lib/hooks';
import { downloadText, toCsv } from '../../lib/csv';

export function AdminAssignments() {
  useTitle('Giao bài và nhiệm vụ');
  const data = useAsync(loadTeacherWorkspace, []), toast = useToast();
  const [classId, setClassId] = useState(''), [title, setTitle] = useState(''), [body, setBody] = useState('');
  const [due, setDue] = useState(''), [lessons, setLessons] = useState<string[]>([]), [exams, setExams] = useState<string[]>([]);
  const [busy, setBusy] = useState(false), [showArchived, setShowArchived] = useState(false);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { classes, cur, assessments, notices, students } = data.data;
  if (!classes.length) return <div className="panel"><h2>Giao bài cho lớp</h2><p>Tạo lớp và cấp mã tham gia trước khi giao nhiệm vụ.</p><Link className="btn" to="/quan-tri/lop-hoc">Tạo lớp học</Link></div>;
  const selectedClass = classId || classes[0].id;
  const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
  const tasks = notices.filter(n => n.assignment && n.classId === selectedClass && (showArchived || !n.assignment.archivedAt));
  return <div className="stack">
    <form className="panel" onSubmit={async e => {
      e.preventDefault(); if (busy) return; setBusy(true);
      try {
        await api.createNotice({ classId: selectedClass, title, body, assignment: { lessonIds: lessons, assessmentIds: exams, dueAt: due ? new Date(`${due}:00+07:00`).toISOString() : null } });
        toast('Đã giao nhiệm vụ cho lớp'); setTitle(''); setBody(''); setLessons([]); setExams([]); setDue(''); data.reload();
      } catch (error) { toast(errorText(error), 'error'); } finally { setBusy(false); }
    }}>
      <h2>Giao bài học và đề kiểm tra</h2>
      <div className="inline-fields"><div className="field"><label htmlFor="task-class">Lớp nhận nhiệm vụ</label><select id="task-class" value={selectedClass} onChange={e => setClassId(e.target.value)}>{classes.map(c => <option key={c.id} value={c.id}>{c.name} · {c.schoolYear}</option>)}</select></div>
      <div className="field"><label htmlFor="task-due">Hạn hoàn thành (giờ Việt Nam, không bắt buộc)</label><input id="task-due" type="datetime-local" value={due} onChange={e => setDue(e.target.value)} /></div></div>
      <div className="field"><label htmlFor="task-title">Tên nhiệm vụ</label><input id="task-title" value={title} onChange={e => setTitle(e.target.value)} maxLength={120} required placeholder="Ví dụ: Ôn tập cuối học kì I – tuần 14" /></div>
      <div className="field"><label htmlFor="task-body">Yêu cầu của giáo viên</label><textarea id="task-body" value={body} onChange={e => setBody(e.target.value)} maxLength={2000} required /></div>
      <div className="cols-2"><fieldset className="task-pick"><legend>Bài học ({lessons.length} đã chọn)</legend><div>{cur.lessons.filter(l => l.status === 'published').map(l => <label className="check" key={l.id}><input type="checkbox" checked={lessons.includes(l.id)} onChange={() => setLessons(toggle(lessons, l.id))} /><span>{l.number ? `Bài ${l.number}. ` : ''}{l.title}</span></label>)}</div></fieldset>
      <fieldset className="task-pick"><legend>Đề kiểm tra ({exams.length} đã chọn)</legend><div>{assessments.filter(a => a.status === 'published').map(a => <label className="check" key={a.id}><input type="checkbox" checked={exams.includes(a.id)} onChange={() => setExams(toggle(exams, a.id))} /><span>{a.title}</span></label>)}</div></fieldset></div>
      <p className="small muted">Chọn tối đa 30 bài/đề. Bài học đã hoàn thành được tính; đề kiểm tra cần có lượt nộp mới từ lúc giao. Điểm tự luyện không phải điểm kiểm tra chính thức.</p>
      <button className="btn" disabled={busy || lessons.length + exams.length === 0}>{busy ? 'Đang giao…' : 'Giao nhiệm vụ'}</button>
    </form>
    <section className="panel"><div className="teacher-heading"><h2>Theo dõi nhiệm vụ của lớp</h2><label className="check small"><input type="checkbox" checked={showArchived} onChange={e => setShowArchived(e.target.checked)} />Hiện nhiệm vụ đã lưu trữ</label></div>
      {!tasks.length && <p className="muted">Lớp này chưa có nhiệm vụ đang giao.</p>}
      {tasks.map(task => {
        const rows = students.filter(s => s.classRoom.id === task.classId).map(s => ({ ...s, result: assignmentProgress(task, s.data) }));
        return <article className="assignment-card" key={task.id}><h3>{task.title} {task.assignment!.archivedAt && <span className="tag tag-grey">Đã lưu trữ</span>}</h3><p>{task.body}</p>
          <p className="small">Giao lúc {dateTimeVN(task.createdAt)} · {task.assignment!.dueAt ? `Hạn ${dateTimeVN(task.assignment!.dueAt)}` : 'Không đặt hạn'} · <strong>{rows.filter(r => r.result.completed).length}/{rows.length} học sinh hoàn thành</strong></p>
          <div className="btn-row"><button className="btn btn-secondary btn-sm" disabled={!rows.length} onClick={() => downloadText('TMath_nhiem-vu.csv', toCsv([['Mã HS', 'Học sinh', 'Lớp', 'Nhiệm vụ', 'Hoàn thành', 'Tổng', 'Trạng thái'], ...rows.map(r => [r.user.studentCode, r.user.displayName, r.classRoom.name, task.title, r.result.done, r.result.total, r.result.completed ? r.result.overdue ? 'Hoàn thành muộn' : 'Hoàn thành' : r.result.overdue ? 'Quá hạn' : 'Chưa hoàn thành'])]))}>Xuất CSV</button>
          {!task.assignment!.archivedAt && <ConfirmButton className="btn btn-ghost btn-sm" confirmText="Bấm lần nữa để lưu trữ nhiệm vụ" onConfirm={async () => { try { await api.archiveAssignment(task.id); data.reload(); } catch (e) { toast(errorText(e), 'error'); } }}>Lưu trữ nhiệm vụ</ConfirmButton>}</div>
          <details><summary>Xem tiến độ từng học sinh</summary><div className="table-wrap"><table className="data"><thead><tr><th>Học sinh</th><th>Tiến độ</th><th>Trạng thái</th></tr></thead><tbody>{rows.map(r => <tr key={r.user.id}><td><Link to={`/quan-tri/hoc-sinh/${r.user.id}`}>{r.user.displayName}</Link></td><td>{r.result.done}/{r.result.total}</td><td>{r.result.completed ? r.result.overdue ? 'Hoàn thành muộn' : 'Hoàn thành' : r.result.overdue ? 'Quá hạn' : 'Chưa hoàn thành'}</td></tr>)}</tbody></table></div>{!rows.length && <p>Chưa có học sinh tham gia lớp.</p>}</details>
        </article>;
      })}
    </section>
  </div>;
}
