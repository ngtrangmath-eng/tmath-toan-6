import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../data';
import { MathText } from '../../components/MathText';
import { Empty, ErrorState, Loading } from '../../components/States';
import { downloadText, toCsv } from '../../lib/csv';
import { useAsync, useTitle } from '../../lib/hooks';

export function AdminReports() {
  useTitle('Báo cáo');
  const classes = useAsync(() => api.listClasses(), []);
  const [classId, setClassId] = useState('');
  const [anon, setAnon] = useState(true);
  const id = classId || classes.data?.[0]?.id || '';
  const report = useAsync(async () => (id ? { r: await api.classReport(id), qs: await api.listQuestions({ includeUnpublished: true }) } : null), [id]);
  if (classes.loading) return <Loading />;
  if (classes.error) return <ErrorState error={classes.error} onRetry={classes.reload} />;
  if (!classes.data?.length) return <Empty title="Chưa có lớp" action={<Link className="btn" to="/quan-tri/lop-hoc">Tạo lớp</Link>}>Báo cáo hiển thị khi lớp có học sinh hoạt động.</Empty>;

  const r = report.data?.r;
  const name = (i: number, n: string) => (anon ? `HS${String(i + 1).padStart(2, '0')}` : n);
  function exportCsv() {
    if (!r) return;
    const head = [...(anon ? [] : ['Mã HS']), 'Học sinh', 'Bài hoàn thành', 'Bài đang học', 'Lượt làm bài', 'Tỉ lệ đúng (%)', 'Mục tiêu đặt', 'Mục tiêu hoàn thành', 'Trang nhật ký', 'Tự đánh giá: đã hiểu', 'Cần luyện', 'Cần hỗ trợ', 'Câu sai đã sửa', 'Lượt hỏi Gia sư', 'Hoạt động gần nhất', 'Dữ liệu minh họa'];
    const rows = r.rows.map((x, i) => [...(anon ? [] : [x.student.studentCode ?? '']), name(i, x.student.displayName), x.lessonsCompleted, x.lessonsInProgress, x.attempts, x.accuracy === null ? '' : Math.round(x.accuracy * 100), x.goals, x.goalsDone, x.journals, x.selfRatings['da-hieu'], x.selfRatings['can-luyen'], x.selfRatings['can-ho-tro'], x.fixedMistakes, x.tutorUses, x.lastActiveAt ? new Date(x.lastActiveAt).toLocaleString('vi-VN') : '', x.student.isDemo ? 'Có' : '']);
    downloadText(`TMath_bao-cao_${r.classRoom.name}_${new Date().toISOString().slice(0, 10)}${anon ? '_an-danh' : ''}.csv`, toCsv([head, ...rows]));
  }

  return (
    <div className="stack">
      <div className="inline-fields filters">
        <div className="field"><label htmlFor="r-class">Lớp</label><select id="r-class" value={id} onChange={(e) => setClassId(e.target.value)}>{classes.data.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="field"><span className="label">Xuất dữ liệu</span>
          <div className="btn-row">
            <label className="check small"><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Ẩn danh (HS01, HS02…)</label>
            <button className="btn btn-secondary btn-sm" onClick={exportCsv} disabled={!r?.rows.length}>Tải CSV</button>
          </div>
        </div>
      </div>
      {report.loading ? <Loading /> : report.error ? <ErrorState error={report.error} onRetry={report.reload} /> : !r ? null : r.rows.length === 0 ? (
        <Empty title="Lớp chưa có học sinh">Phát mã tham gia <strong>{r.classRoom.joinCode}</strong> để học sinh đăng ký.</Empty>
      ) : (
        <>
          <div className="panel">
            <h2>Minh chứng tự học theo học sinh</h2>
            <p className="small muted">Số liệu đếm từ hoạt động thật trên website. Đây là minh chứng bổ trợ, cần kết hợp quan sát, phiếu hỏi và bài kiểm tra trước/sau; không dùng riêng để kết luận năng lực.</p>
            <div className="table-wrap">
              <table className="data">
                <thead><tr><th>Học sinh</th><th>Bài xong</th><th>Lượt làm</th><th>Đúng</th><th>Mục tiêu</th><th>Nhật ký</th><th>Tự đánh giá (hiểu/luyện/hỗ trợ)</th><th>Sửa sai</th><th>Cần chú ý</th></tr></thead>
                <tbody>
                  {r.rows.map((x, i) => (
                    <tr key={x.student.id}>
                      <td><Link to={`/quan-tri/hoc-sinh/${x.student.id}`}>{name(i, x.student.displayName)}</Link>{x.student.isDemo && <span className="tag tag-warn" style={{ marginLeft: 4 }}>MH</span>}</td>
                      <td>{x.lessonsCompleted}</td>
                      <td>{x.attempts}</td>
                      <td>{x.accuracy === null ? '–' : Math.round(x.accuracy * 100) + '%'}</td>
                      <td>{x.goalsDone}/{x.goals}</td>
                      <td>{x.journals}</td>
                      <td>{x.selfRatings['da-hieu']}/{x.selfRatings['can-luyen']}/{x.selfRatings['can-ho-tro']}</td>
                      <td>{x.fixedMistakes}</td>
                      <td className="small">{x.needsSupport.length ? x.needsSupport.join('; ') : <span className="muted">–</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="cols-2">
            <div className="panel">
              <h3>Tỉ lệ hoàn thành từng bài</h3>
              <ul className="acc-list">
                {r.lessonCompletion.map((l) => (
                  <li key={l.lessonId}>
                    <span>{l.title}</span>
                    <span className="small">{l.completed}/{r.rows.length} xong{l.inProgress ? `, ${l.inProgress} đang học` : ''}</span>
                    <div className="bar" style={{ gridColumn: '1 / -1' }}><span style={{ width: `${(l.completed / r.rows.length) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3>Câu hỏi lớp hay sai</h3>
              {r.hardestQuestions.length === 0 ? <p className="muted small">Cần ít nhất 2 lượt trả lời mỗi câu để thống kê.</p> : (
                <ul className="acc-list">
                  {r.hardestQuestions.map((h) => {
                    const q = report.data!.qs.find((x) => x.id === h.questionId);
                    const first = q?.stem.find((b) => b.t === 'p');
                    return <li key={h.questionId}><span><MathText text={first?.t === 'p' ? first.text.slice(0, 100) : h.questionId} /></span><span className="small">{h.wrong}/{h.total} lượt sai</span></li>;
                  })}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
