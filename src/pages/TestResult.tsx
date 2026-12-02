import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { api } from '../data';
import type { Attempt, Question } from '../domain/types';
import { Blocks } from '../components/Blocks';
import { QuestionView } from '../components/QuestionView';
import { ErrorState, Loading } from '../components/States';
import { useTutorContext } from '../components/Tutor';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../lib/hooks';
import { RobotTAssistant } from '../components/RobotT';
import { MathText } from '../components/MathText';
import { scaledRubric } from '../domain/quickquiz';

export function TestResult() {
  const { attemptId = '' } = useParams();
  const { user } = useAuth();
  const data = useAsync(() => api.getAttemptReview(attemptId), [attemptId, user?.id]);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [focusQ, setFocusQ] = useState<Question | null>(null);
  const toast = useToast();
  useTitle('Kết quả kiểm tra');
  useTutorContext(focusQ ? { question: focusQ, answered: true } : null);

  if (data.loading) return <Loading />;
  if (data.data?.attempt.activityId.startsWith('kn-')) return <Navigate to={`/kiem-tra-nhanh/ket-qua/${data.data.attempt.id}`} replace />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const at = attempt ?? data.data.attempt;
  const { questions, owner } = data.data;
  const isOwner = owner.id === user?.id;
  const objective = at.answers.filter((x) => x.correct !== null || x.selfGrade);
  const wrong = at.answers.filter((x) => x.correct === false);
  const pendingPoints = at.answers.filter((x) => x.correct === null && !x.selfGrade).reduce((sum, x) => sum + x.max, 0);

  async function grade(qid: string, g: 'dung' | 'mot-phan' | 'chua-dung') {
    try { setAttempt(await api.selfGrade(at.id, qid, g)); }
    catch (e) { toast(errorText(e), 'error'); }
  }

  return (
    <div className="page page-narrow">
      <Link to={isOwner ? '/kiem-tra' : '/quan-tri'} className="small">← Quay lại</Link>
      <h1>{at.title}</h1>
      {!isOwner && <p className="alert alert-info">Giáo viên đang xem bài làm của <strong>{owner.displayName}</strong>.</p>}
      {isOwner && (
        <RobotTAssistant className="result-robot" mood={wrong.length === 0 ? 'chuc-mung' : 'dong-vien'} title={wrong.length === 0 ? 'Chúc mừng em!' : 'Em đã nộp bài!'}>
          {wrong.length === 0 ? 'Các câu trắc nghiệm đều đúng. Nhớ tự chấm câu tự luận (nếu có) theo lời giải nhé.' : `Mình cùng xem lại ${wrong.length} câu chưa đúng bên dưới: đọc lời giải, tìm bước em làm khác, rồi luyện lại câu sai.`}
        </RobotTAssistant>
      )}
      <div className="panel result-summary">
        <div>
          {at.pendingSelfGrade > 0 && <p className="small">Điểm đã chấm</p>}
          <p className="result-score"><strong>{at.score}</strong> / {at.maxScore} điểm</p>
          <p className="small muted">Kết quả tự luyện · nộp lúc {new Date(at.submittedAt!).toLocaleString('vi-VN')}</p>
          {at.pendingSelfGrade > 0 && <p className="small">Chưa gồm {pendingPoints.toLocaleString('vi-VN')} điểm tự luận đang chờ đối chiếu và tự chấm.</p>}
        </div>
        <ul className="small">
          <li>{objective.filter((x) => x.correct).length} câu đúng, {wrong.length} câu chưa đúng</li>
          {at.pendingSelfGrade > 0 && <li><strong>{at.pendingSelfGrade} câu tự luận</strong> chờ {isOwner ? 'em' : 'học sinh'} tự chấm theo lời giải bên dưới</li>}
        </ul>
        {isOwner && (
          <div className="btn-row">
            {wrong.length > 0 && <Link className="btn btn-secondary btn-sm" to="/luyen-tap/lam?cau-sai=1">Luyện lại câu sai</Link>}
            <Link className="btn btn-ghost btn-sm" to="/ho-so?tab=nhat-ky">Viết nhật ký tự học</Link>
          </div>
        )}
      </div>

      <div className="stack">
        {questions.map((q, k) => {
          const ans = at.answers.find((x) => x.questionId === q.id);
          return (
            <div key={q.id} className="review-item">
              {q.part && q.part !== questions[k - 1]?.part && <h2 className="part-title">{q.part}</h2>}
              <QuestionView q={q} index={k} value={ans?.response ?? null} reveal={q.type === 'essay' ? null : q} />
              <div className={`feedback ${ans?.correct === true ? 'ok' : ans?.correct === false ? 'bad' : 'neutral'}`}>
                <h4>
                  {q.type === 'essay'
                    ? ans?.selfGrade ? `Tự chấm: ${ans.earned}/${ans.max} điểm` : `Câu tự luận – ${ans?.max ?? 1} điểm, chưa chấm`
                    : ans?.correct ? `✓ Đúng (+${ans.earned})` : ans?.response === null ? '✗ Em chưa làm câu này' : `✗ Chưa đúng${ans && ans.earned > 0 ? ` (+${ans.earned})` : ''}`}
                </h4>
                <details open={q.type === 'essay' || ans?.correct === false} className="solution">
                  <summary>Lời giải</summary>
                  <div className="content"><Blocks blocks={q.solution} /></div>
                  {q.type === 'essay' && q.rubric && q.rubric.length > 0 && (
                    <div className="table-wrap essay-rubric">
                      <h5>Hướng dẫn chấm từng ý</h5>
                      <table className="data">
                        <thead><tr><th>Yêu cầu cần đạt</th><th>Điểm</th></tr></thead>
                        <tbody>{scaledRubric(q, ans?.max ?? q.points ?? 1).map((item, i) => <tr key={i}><td><MathText text={item.text} /></td><td>{item.points.toLocaleString('vi-VN')}</td></tr>)}</tbody>
                      </table>
                    </div>
                  )}
                </details>
                {q.type === 'essay' && isOwner && (
                  <div style={{ marginTop: 10 }}>
                    <p className="small"><strong>So với lời giải, bài làm của em:</strong></p>
                    <div className="btn-row" role="group" aria-label={`Tự chấm câu ${k + 1}`}>
                      {([['dung', 'Đúng hết'], ['mot-phan', 'Đúng một phần'], ['chua-dung', 'Chưa đúng']] as const).map(([g, t]) => (
                        <button key={g} className={`btn btn-sm ${ans?.selfGrade === g ? '' : 'btn-secondary'}`} aria-pressed={ans?.selfGrade === g} onClick={() => grade(q.id, g)}>{t}</button>
                      ))}
                    </div>
                    {q.rubric && q.rubric.length > 0 && <p className="small muted">Tự chấm tham khảo: “Đúng một phần” tạm tính 50% điểm của câu. Em dùng hướng dẫn từng ý ở trên để đối chiếu bài làm và trao đổi với giáo viên.</p>}
                  </div>
                )}
                {isOwner && <button className="link-btn small" style={{ marginTop: 8 }} onClick={() => setFocusQ(q)}>Hỏi Gia sư về câu này</button>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
