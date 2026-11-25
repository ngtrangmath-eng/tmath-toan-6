import { Link, useParams } from 'react-router-dom';
import { api } from '../../data';
import { ErrorState, Loading } from '../../components/States';
import { useAsync, useTitle } from '../../lib/hooks';
import { ProfileView } from '../Profile';

export function AdminStudent() {
  const { userId = '' } = useParams();
  const data = useAsync(async () => {
    const [d, cur, qs] = await Promise.all([api.getStudentData(userId), api.getCurriculum(), api.listQuestions({ includeUnpublished: true })]);
    return { d, cur, qs };
  }, [userId]);
  useTitle(data.data ? `Hồ sơ ${data.data.d.user.displayName}` : 'Hồ sơ học sinh');
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const assessments = data.data.d.attempts.filter((a) => a.activityType === 'assessment' && a.status === 'submitted');
  return (
    <div>
      <Link to="/quan-tri/lop-hoc" className="small">← Lớp học</Link>
      <h2>Hồ sơ của {data.data.d.user.displayName} {data.data.d.user.studentCode && <code className="code-chip">{data.data.d.user.studentCode}</code>}</h2>
      <p className="small">Khối: {data.data.d.user.grade ?? 'chưa cập nhật'} · Lớp đã tham gia: {data.data.d.user.classHistory.map((m) => m.className + (m.leftAt ? ' (đã rời)' : '')).join(', ') || 'chưa có'}</p>
      <p className="small muted">Chế độ chỉ xem. Giáo viên chỉ thấy học sinh trong lớp mình phụ trách.</p>
      {assessments.length > 0 && <p className="small">Bài kiểm tra đã nộp: {assessments.map((a, i) => <span key={a.id}>{i > 0 && ', '}<Link to={`/kiem-tra/ket-qua/${a.id}`}>{a.title}</Link></span>)}</p>}
      <ProfileView {...data.data} onChange={data.reload} readOnly />
    </div>
  );
}
