import { Link } from 'react-router-dom';
import { api } from '../data';
import { ASSESSMENT_TYPE_LABELS, type Assessment, type AssessmentType } from '../domain/types';
import { ErrorState, Loading } from '../components/States';
import { useAsync, useAuth, useTitle } from '../lib/hooks';
import { PageHero } from '../components/PageHero';
import { isMockExam } from '../domain/mock-exams';
import { MIDTERM_REVIEW_PATH, MIDTERM_TOPICS } from '../domain/midterm-review';

const GROUPS: { type: AssessmentType; desc: string }[] = [
  { type: 'kiem-tra-ngan', desc: 'Kiểm tra nhanh cuối mỗi bài: 4 câu (2 trắc nghiệm, 2 tự luận), 10 điểm, không tính giờ, lưu nháp được. Cũng mở được ở cuối bài trong thẻ Tự học.' },
  { type: 'thuong-xuyen', desc: 'Đề luyện theo hình thức kiểm tra thường xuyên (tự luận, tự chấm theo lời giải).' },
  { type: 'giua-ki', desc: 'Đề ôn tập trước kiểm tra giữa học kì.' },
  { type: 'cuoi-ki', desc: 'Đề ôn tập tổng hợp học kì.' },
  { type: 'tu-luyen', desc: 'Đề giáo viên tạo từ ngân hàng câu hỏi.' },
];

export function TestsIndex() {
  useTitle('Kiểm tra');
  const { user } = useAuth();
  const data = useAsync(async () => ({ list: await api.listAssessments(), attempts: user ? await api.listMyAttempts() : [] }), [user?.id]);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { list, attempts } = data.data;
  const mockExams = list.filter(isMockExam);
  const history = attempts.filter((a) => a.activityType === 'assessment' && a.status === 'submitted');

  return (
    <div className="page">
      <PageHero kicker="Kiểm tra" title="Tự đánh giá, biết phần cần ôn" tone="mint" robot={{ mood: 'huong-dan', title: 'Trước khi làm bài', text: 'Đọc kĩ đề, bài làm tự lưu. Trong lúc em làm, mình sẽ im lặng để em tập trung; nộp xong mình cùng xem lại từng câu.' }}
        lead={<>Các đề ở đây là đề <strong>tự luyện và ôn tập</strong>, giúp em tự đánh giá. Kết quả không phải điểm kiểm tra chính thức của nhà trường. Trong khi làm bài, đáp án và Gia sư được khóa; sau khi nộp em xem lại từng câu.</>}>
        {!user && <p className="alert alert-info small" style={{ margin: 0 }}>Em cần <Link to="/dang-nhap?tiep=/kiem-tra">đăng nhập</Link> để làm bài kiểm tra và lưu kết quả.</p>}
      </PageHero>
      <section className="test-group" aria-labelledby="on-tap-giua-ki-1">
        <p className="kicker">Toán Cô Trang · 5 chủ đề · 90 bài và ý</p>
        <h2 id="on-tap-giua-ki-1">Ôn tập kiểm tra giữa kì I</h2>
        <p>Ôn theo từng dạng với kiến thức cần nhớ và hình minh họa. Chọn Luyện từng câu, nhập bài làm rồi kiểm tra hoặc đối chiếu để xem đáp án tham khảo; đăng nhập để lưu kết quả.</p>
        <div className="cols">{MIDTERM_TOPICS.map(t => <div className="panel practice-card" key={t.id}>
          <span className="tag">Chủ đề {t.number} · {t.count} bài và ý</span><h3>{t.title}</h3><p className="small muted">{t.description}</p>
          <div className="btn-row"><Link className="btn btn-secondary btn-sm" to={`${MIDTERM_REVIEW_PATH}?chu-de=${t.number}`}>Xem chủ đề</Link><Link className="btn btn-ghost btn-sm" to={`/luyen-tap/lam?bo=${t.id}`}>Luyện từng câu</Link></div>
        </div>)}</div>
      </section>
      {mockExams.length > 0 && (
        <section className="test-group mock-exams" aria-labelledby="thi-thu-hk1">
          <p className="kicker">Thi thử Toán 6</p>
          <h2 id="thi-thu-hk1">Thi thử cuối học kì I</h2>
          <p>Chọn một đề để thi thử trong 90 phút. Mỗi đề gồm 8 câu trắc nghiệm và 5 bài tự luận, tổng 10 điểm. Sau khi nộp, em xem đáp án, lời giải và hướng dẫn chấm từng ý.</p>
          <div className="cols">
            {mockExams.map((a) => <TestCard key={a.id} a={a} attempts={attempts.filter((x) => x.activityId === a.id)} />)}
          </div>
        </section>
      )}
      {GROUPS.map((g) => {
        const items = list.filter((a) => a.type === g.type && !isMockExam(a));
        if (!items.length && g.type === 'cuoi-ki' && mockExams.length) return null;
        if (!items.length && g.type === 'tu-luyen') return null;
        return (
          <section key={g.type} className="test-group">
            <h2>{ASSESSMENT_TYPE_LABELS[g.type]}</h2>
            <p className="muted small">{g.desc}</p>
            {items.length === 0 ? (
              <p className="muted">Chưa có đề trong nhóm này. Giáo viên sẽ bổ sung khi đến giai đoạn ôn tập.</p>
            ) : (
              <div className="cols">
                {items.map((a) => <TestCard key={a.id} a={a} attempts={attempts.filter((x) => x.activityId === a.id)} />)}
              </div>
            )}
          </section>
        );
      })}
      {user && (
        <section className="test-group">
          <h2>Lịch sử làm bài</h2>
          {history.length === 0 ? <p className="muted">Em chưa nộp bài kiểm tra nào.</p> : (
            <div className="table-wrap">
              <table className="data">
                <thead><tr><th>Đề</th><th>Ngày nộp</th><th>Điểm</th><th></th></tr></thead>
                <tbody>
                  {history.map((h) => (
                    <tr key={h.id}>
                      <td>{h.title}</td>
                      <td>{new Date(h.submittedAt!).toLocaleString('vi-VN')}</td>
                      <td>{h.score}/{h.maxScore}{h.activityId.startsWith('kn-') && h.pendingSelfGrade ? <span className="tag tag-warn" style={{ marginLeft: 6 }}>Tự luận chờ chấm</span> : !h.activityId.startsWith('kn-') && h.pendingSelfGrade ? <span className="tag tag-warn" style={{ marginLeft: 6 }}>Còn {h.pendingSelfGrade} câu chưa tự chấm</span> : null}</td>
                      <td><Link to={h.activityId.startsWith('kn-') ? `/kiem-tra-nhanh/ket-qua/${h.id}` : `/kiem-tra/ket-qua/${h.id}`}>Xem lại</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function TestCard({ a, attempts }: { a: Assessment; attempts: { id: string; status: string; score: number; maxScore: number }[] }) {
  const mock = isMockExam(a);
  const inProgress = attempts.find((x) => x.status === 'in_progress');
  const done = attempts.filter((x) => x.status === 'submitted');
  const last = done[0];
  return (
    <div className="panel test-card">
      {mock && <span className="tag tag-violet">Thi thử · Học kì I</span>}
      <h3>{a.title}</h3>
      <p className="small muted">
        {a.kind === 'quick' ? '4 câu · 2 trắc nghiệm, 2 tự luận · 10 điểm' : `${a.questionIds.length} câu · ${a.durationMinutes ? `${a.durationMinutes} phút` : 'Không giới hạn thời gian'}`}
      </p>
      {mock && <p className="small">Trắc nghiệm tự chấm: 2 điểm. Tự luận: 8 điểm, đối chiếu lời giải sau khi nộp.</p>}
      {last && <p className="small">Lần gần nhất: <strong>{last.score}/{last.maxScore}</strong> ({done.length} lượt)</p>}
      <div className="btn-row">
        <Link className={`btn ${mock ? '' : 'btn-secondary'} btn-sm`} to={a.kind === 'quick' ? `/kiem-tra-nhanh/${a.lessonId}` : `/kiem-tra/${a.id}`}>{inProgress ? 'Làm tiếp' : done.length ? (mock ? 'Thi thử lại' : 'Làm lại') : mock ? 'Thi thử' : 'Bắt đầu'}</Link>
        {last && <Link className="btn btn-ghost btn-sm" to={a.kind === 'quick' ? `/kiem-tra-nhanh/ket-qua/${last.id}` : `/kiem-tra/ket-qua/${last.id}`}>Xem kết quả</Link>}
      </div>
    </div>
  );
}
