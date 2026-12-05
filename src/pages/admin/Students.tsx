import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loadTeacherWorkspace } from '../../data/teacher-workspace';
import { ErrorState, Loading } from '../../components/States';
import { useAsync, useTitle } from '../../lib/hooks';
import { dateTimeVN } from '../../domain/assignments';
import { downloadText, toCsv } from '../../lib/csv';

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
export function AdminStudents({ results = false }: { results?: boolean }) {
  useTitle(results ? 'Kết quả kiểm tra của lớp' : 'Quản lý học sinh');
  const data = useAsync(loadTeacherWorkspace, []);
  const [classId, setClassId] = useState(''), [query, setQuery] = useState(''), [filter, setFilter] = useState(''), [examId, setExamId] = useState('');
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { students, classes, assessments } = data.data;
  const rows = students.filter(s => (!classId || s.classRoom.id === classId) && normalize(`${s.user.displayName} ${s.user.username} ${s.user.studentCode ?? ''}`).includes(normalize(query.trim())) &&
    (!filter || filter === 'support' && s.data.progress.some(p => p.selfRating === 'can-ho-tro') || filter === 'pending' && s.data.attempts.some(a => a.status === 'submitted' && a.pendingSelfGrade > 0) || filter === 'locked' && s.user.status === 'locked' || filter === 'inactive' && (!s.lastActiveAt || Date.now() - Date.parse(s.lastActiveAt) > 7 * 86_400_000)));
  const attempts = rows.flatMap(s => s.data.attempts.filter(a => a.activityType === 'assessment' && a.status === 'submitted' && (!examId || a.activityId === examId) && (filter !== 'pending' || a.pendingSelfGrade > 0)).map(attempt => ({ student: s, attempt }))).sort((a, b) => (b.attempt.submittedAt ?? '').localeCompare(a.attempt.submittedAt ?? ''));
  return <div className="stack"><section className="panel">
    <div className="teacher-heading"><div><h2>{results ? 'Kết quả luyện tập và thi thử' : 'Danh sách học sinh'}</h2><p className="small muted">Quản trị viên xem toàn bộ học sinh, gồm cả tài khoản chưa phân lớp. Giáo viên xem các lớp được giao.</p></div><button className="btn btn-secondary btn-sm" onClick={data.reload}>Làm mới dữ liệu</button></div>
    <div className="inline-fields"><div className="field"><label htmlFor="teacher-class">Lọc theo lớp</label><select id="teacher-class" value={classId} onChange={e => setClassId(e.target.value)}><option value="">Tất cả học sinh được quản lý</option>{classes.map(c => <option value={c.id} key={c.id}>{c.name}</option>)}{students.some(s => !s.user.classId) && <option value="__unassigned__">Chưa phân lớp</option>}</select></div>
    <div className="field"><label htmlFor="teacher-search">Tìm học sinh</label><input id="teacher-search" type="search" placeholder="Tên, mã học sinh hoặc tên đăng nhập" value={query} onChange={e => setQuery(e.target.value)} /></div>
    <div className="field"><label htmlFor="teacher-filter">Cần theo dõi</label><select id="teacher-filter" value={filter} onChange={e => setFilter(e.target.value)}><option value="">Tất cả</option><option value="support">Cần hỗ trợ bài học</option><option value="pending">Tự luận chờ tự chấm</option><option value="inactive">Chưa hoạt động trong 7 ngày</option><option value="locked">Tài khoản đang khóa</option></select></div>
    {results && <div className="field"><label htmlFor="teacher-exam">Đề kiểm tra</label><select id="teacher-exam" value={examId} onChange={e => setExamId(e.target.value)}><option value="">Tất cả đề</option>{assessments.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}</select></div>}</div>
    <div className="teacher-heading"><p className="small" role="status">{results ? `${attempts.length} lượt nộp` : `${rows.length}/${students.length} học sinh`}</p><button className="btn btn-secondary btn-sm" disabled={results ? !attempts.length : !rows.length} onClick={() => downloadText(results ? 'TMath_ket-qua.csv' : 'TMath_hoc-sinh.csv', toCsv(results ? [
      ['Mã HS', 'Học sinh', 'Lớp', 'Đề', 'Ngày nộp (giờ VN)', 'Điểm đã chấm', 'Điểm tối đa', 'Tự luận chờ tự chấm'],
      ...attempts.map(({ student: s, attempt: a }) => [s.user.studentCode, s.user.displayName, s.classRoom.name, a.title, dateTimeVN(a.submittedAt!), a.score, a.maxScore, a.pendingSelfGrade]),
    ] : [
      ['Mã HS', 'Học sinh', 'Tên đăng nhập', 'Lớp', 'Bài hoàn thành', 'Tổng bài', 'Chuỗi ngày học', 'Kỷ lục', 'Hoạt động gần nhất (giờ VN)', 'Trạng thái'],
      ...rows.map(s => [s.user.studentCode, s.user.displayName, s.user.username, s.classRoom.name, s.path.done, s.path.total, s.streak.current, s.streak.best, s.lastActiveAt ? dateTimeVN(s.lastActiveAt) : '', s.user.status === 'active' ? 'Hoạt động' : 'Đang khóa']),
    ]))}>Xuất danh sách đang lọc (CSV)</button></div>
    {results ? <><p className="small muted">Đây là điểm tự luyện. Điểm hiển thị có thể chưa gồm phần tự luận; mở bài để xem đáp án, hướng dẫn chấm và phần học sinh đã tự chấm.</p><div className="table-wrap"><table className="data"><thead><tr><th>Học sinh</th><th>Lớp</th><th>Đề</th><th>Nộp lúc</th><th>Điểm</th><th>Tự luận chờ tự chấm</th><th></th></tr></thead><tbody>{attempts.map(({ student: s, attempt: a }) => <tr key={a.id}><td><Link to={`/quan-tri/hoc-sinh/${s.user.id}`}>{s.user.displayName}</Link></td><td>{s.classRoom.name}</td><td>{a.title}</td><td>{dateTimeVN(a.submittedAt!)}</td><td>{a.score}/{a.maxScore}</td><td>{a.pendingSelfGrade || '—'}</td><td><Link to={a.activityId.startsWith('kn-') ? `/kiem-tra-nhanh/ket-qua/${a.id}` : `/kiem-tra/ket-qua/${a.id}`}>Xem bài làm</Link></td></tr>)}</tbody></table></div>{!attempts.length && <p className="muted">Chưa có lượt nộp phù hợp với bộ lọc.</p>}</> : <><div className="table-wrap"><table className="data"><thead><tr><th>Mã HS</th><th>Học sinh</th><th>Lớp</th><th>Lộ trình</th><th>Chuỗi ngày học</th><th>Hoạt động gần nhất</th><th>Trạng thái</th><th></th></tr></thead><tbody>{rows.map(s => <tr key={s.user.id}><td><code>{s.user.studentCode ?? '—'}</code></td><td><Link to={`/quan-tri/hoc-sinh/${s.user.id}`}>{s.user.displayName}</Link><br /><span className="small muted">@{s.user.username}</span></td><td>{s.classRoom.name}</td><td>{s.path.done}/{s.path.total}<br /><span className="small">{s.path.next?.lesson.title ?? 'Đã hoàn thành lộ trình'}</span></td><td>{s.streak.current} ngày<br /><span className="small muted">Kỷ lục {s.streak.best}</span></td><td>{s.lastActiveAt ? dateTimeVN(s.lastActiveAt) : 'Chưa có hoạt động'}</td><td><span className={`tag ${s.user.status === 'active' ? 'tag-ok' : 'tag-bad'}`}>{s.user.status === 'active' ? 'Hoạt động' : 'Đang khóa'}</span></td><td><Link to="/quan-tri/lop-hoc">Quản lý tài khoản</Link></td></tr>)}</tbody></table></div>{!rows.length && <p className="muted">Chưa có học sinh phù hợp. Học sinh cần tham gia lớp bằng mã lớp của giáo viên.</p>}</>}
  </section></div>;
}
