import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../data';
import { ErrorState, Loading } from '../../components/States';
import { ConfirmButton } from '../../components/ConfirmButton';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../../lib/hooks';
import { loadTeacherWorkspace } from '../../data/teacher-workspace';

export function AdminDashboard() {
  useTitle('Khu vực giáo viên');
  const { user } = useAuth();
  const toast = useToast();
  const data = useAsync(async () => {
    const [workspace, msgs, qs] = await Promise.all([loadTeacherWorkspace(), api.listTeacherMessages(), api.listQuestions({ includeUnpublished: true })]);
    const counts = workspace.classes.map(c => workspace.students.filter(s => s.classRoom.id === c.id).length);
    return { ...workspace, counts, msgs, qs };
  }, [user?.id]);
  const [notice, setNotice] = useState({ classId: '', title: '', body: '' });
  const [demo, setDemo] = useState<{ username: string; password: string }[] | null>(null);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { classes, counts, msgs, cur, qs, notices, students } = data.data;
  const unread = msgs.filter((m) => m.status === 'moi');
  const lessons = cur.lessons;
  const noObjectives = lessons.filter((l) => !l.objectives.trim()).length;
  const noExpansion = lessons.filter((l) => !l.expansion.length).length;

  return (
    <div className="stack">
      <div className="teacher-kpis" aria-label="Tổng quan lớp học">
        {[['Lớp phụ trách', classes.length], ['Học sinh', students.length], ['Cần hỗ trợ', students.filter(s => s.data.progress.some(p => p.selfRating === 'can-ho-tro')).length], ['Lượt có tự luận chờ tự chấm', students.flatMap(s => s.data.attempts).filter(a => a.status === 'submitted' && a.pendingSelfGrade > 0).length]].map(([label, value]) => <div className="panel" key={label}><span>{label}</span><strong>{value}</strong></div>)}
      </div>
      <div className="teacher-shortcuts"><Link className="btn" to="/quan-tri/nhiem-vu">Giao nhiệm vụ</Link><Link className="btn btn-secondary" to="/quan-tri/hoc-sinh">Theo dõi học sinh</Link><Link className="btn btn-secondary" to="/quan-tri/ket-qua">Xem kết quả thi thử</Link><Link className="btn btn-secondary" to="/quan-tri/bao-cao">Báo cáo lớp</Link></div>
      <div className="cols">
        <div className="panel">
          <h3>Lớp học</h3>
          {classes.length ? (
            <ul className="plain">{classes.map((c, i) => <li key={c.id}>{c.name} – {counts[i]} học sinh{c.isDemo && <span className="tag tag-warn" style={{ marginLeft: 6 }}>Minh họa</span>}</li>)}</ul>
          ) : <p className="muted">Chưa có lớp nào.</p>}
          <Link to="/quan-tri/lop-hoc">Quản lý lớp và mã tham gia</Link>
        </div>
        <div className="panel">
          <h3>Học liệu cần bổ sung</h3>
          <ul className="plain">
            <li>{lessons.length} bài học · {qs.length} câu hỏi</li>
            <li>{noObjectives} bài chưa có <strong>mục tiêu bài học</strong></li>
            <li>{noExpansion} bài chưa có <strong>mở rộng kiến thức</strong></li>
            <li>{cur.chapters.filter(c => c.lessonIds.length > 0).length} chương đã có học liệu · {cur.lessons.filter(l => l.status === 'published').length} bài đã xuất bản</li>
          </ul>
          <Link to="/quan-tri/bai-hoc">Mở danh sách bài học</Link>
        </div>
        <div className="panel">
          <h3>Dữ liệu minh họa</h3>
          <p className="small">Tạo một lớp minh họa với 3 tài khoản học sinh để thử các chức năng. Dữ liệu được gắn nhãn và xóa riêng được.</p>
          <div className="btn-row">
            <button className="btn btn-secondary btn-sm" onClick={async () => { try { const r = await api.createDemoData(); setDemo(r.students); data.reload(); } catch (e) { toast(errorText(e), 'error'); } }}>Tạo lớp minh họa</button>
            <ConfirmButton className="btn btn-ghost btn-sm" confirmText="Bấm lần nữa để xóa hết dữ liệu minh họa" onConfirm={async () => { try { const n = await api.clearDemoData(); toast(`Đã xóa ${n} tài khoản minh họa`); setDemo(null); data.reload(); } catch (e) { toast(errorText(e), 'error'); } }}>Xóa dữ liệu minh họa</ConfirmButton>
          </div>
          {demo && (
            <div className="alert alert-info small">
              Tài khoản minh họa (ghi lại để đăng nhập thử):
              <ul>{demo.map((s) => <li key={s.username}><code>{s.username}</code> / <code>{s.password}</code></li>)}</ul>
            </div>
          )}
        </div>
      </div>

      <div className="panel">
        <h2>Câu hỏi và báo lỗi từ học sinh {unread.length > 0 && <span className="tag tag-bad">{unread.length} mới</span>}</h2>
        {msgs.length === 0 ? <p className="muted">Chưa có tin nhắn. Học sinh gửi câu hỏi từ phần Tự đánh giá cuối bài hoặc từ Gia sư.</p> : (
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Học sinh</th><th>Loại</th><th>Nội dung</th><th>Bài</th><th>Thời gian</th><th></th></tr></thead>
              <tbody>
                {msgs.slice(0, 30).map((m) => (
                  <tr key={m.id} className={m.status === 'moi' ? 'row-new' : ''}>
                    <td><Link to={`/quan-tri/hoc-sinh/${m.userId}`}>{m.studentName}</Link></td>
                    <td>{m.kind === 'bao-loi' ? <span className="tag tag-warn">Báo lỗi</span> : <span className="tag">Câu hỏi</span>}</td>
                    <td>{m.text}</td>
                    <td className="small">{m.lessonId ? lessons.find((l) => l.id === m.lessonId)?.title ?? m.lessonId : '–'}{m.questionId && <><br /><Link to={`/quan-tri/cau-hoi/${m.questionId}`}>Mở câu hỏi</Link></>}</td>
                    <td className="small">{new Date(m.createdAt).toLocaleString('vi-VN')}</td>
                    <td>{m.status === 'moi' && <button className="btn btn-ghost btn-sm" onClick={async () => { await api.markMessageRead(m.id); data.reload(); }}>Đã xem</button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="cols-2">
        <form className="panel" onSubmit={async (e) => {
          e.preventDefault();
          try { await api.createNotice({ classId: notice.classId || null, title: notice.title, body: notice.body }); toast('Đã gửi thông báo'); setNotice({ classId: notice.classId, title: '', body: '' }); data.reload(); }
          catch (x) { toast(errorText(x), 'error'); }
        }}>
          <h3>Gửi thông báo</h3>
          <div className="field">
            <label htmlFor="n-class">Gửi tới</label>
            <select id="n-class" value={notice.classId} onChange={(e) => setNotice({ ...notice, classId: e.target.value })} required={user?.role !== 'admin'}>
              {user?.role === 'admin' && <option value="">Toàn trường</option>}
              {user?.role !== 'admin' && <option value="">Chọn lớp</option>}
              {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="field"><label htmlFor="n-title">Tiêu đề</label><input id="n-title" type="text" value={notice.title} maxLength={120} onChange={(e) => setNotice({ ...notice, title: e.target.value })} required /></div>
          <div className="field"><label htmlFor="n-body">Nội dung</label><textarea id="n-body" value={notice.body} maxLength={1000} onChange={(e) => setNotice({ ...notice, body: e.target.value })} required /></div>
          <button className="btn">Gửi thông báo</button>
        </form>
        <div className="panel">
          <h3>Thông báo đã gửi</h3>
          {notices.length ? notices.slice(0, 6).map((n) => (
            <div key={n.id} className="notice"><strong>{n.title}</strong> <span className="small muted">→ {n.classId ? classes.find((c) => c.id === n.classId)?.name : 'Toàn trường'}</span><p className="small">{n.body}</p></div>
          )) : <p className="muted">Chưa có thông báo.</p>}
        </div>
      </div>
    </div>
  );
}
