import { Link } from 'react-router-dom';
import { assignmentProgress, dateTimeVN } from '../domain/assignments';
import type { StudentData } from '../domain/insights';
import type { Assessment, Curriculum, Notice } from '../domain/types';
export function StudentAssignments({ notices, data, cur, assessments }: { notices: Notice[]; data: StudentData; cur: Curriculum; assessments: Assessment[] }) {
  const assignments = notices.filter(n => n.assignment && !n.assignment.archivedAt);
  if (!assignments.length) return null;
  return <section className="panel" aria-label="Bài giáo viên giao"><h2>Bài giáo viên giao</h2><div className="stack">{assignments.map(n => {
    const progress = assignmentProgress(n, data);
    return <article key={n.id} className="assignment-card"><h3>{n.title}</h3><p>{n.body}</p>
      <p className="small"><span className={`tag ${progress.completed ? 'tag-ok' : progress.overdue ? 'tag-warn' : ''}`}>{progress.completed ? progress.overdue ? 'Hoàn thành muộn' : 'Đã hoàn thành' : progress.overdue ? 'Đã quá hạn' : 'Đang giao'} · {progress.done}/{progress.total}</span> {n.assignment!.dueAt ? `Hạn: ${dateTimeVN(n.assignment!.dueAt)} (giờ Việt Nam)` : 'Không đặt hạn'}</p>
      <ul className="plain">{progress.items.map(item => <li key={item.kind + item.id}><span aria-label={item.done ? 'Đã hoàn thành' : 'Chưa hoàn thành'}>{item.done ? '✓ ' : '○ '}</span><Link to={item.kind === 'lesson' ? `/tu-hoc/${item.id}` : item.id.startsWith('kn-') ? `/kiem-tra-nhanh/${assessments.find(a => a.id === item.id)?.lessonId}` : `/kiem-tra/${item.id}`}>{item.kind === 'lesson' ? cur.lessons.find(l => l.id === item.id)?.title ?? item.id : assessments.find(a => a.id === item.id)?.title ?? item.id}</Link></li>)}</ul>
      <p className="small muted">Bài học đã hoàn thành được ghi nhận. Với đề kiểm tra, em cần nộp một lượt từ lúc giáo viên giao nhiệm vụ.</p>
    </article>;
  })}</div></section>;
}
