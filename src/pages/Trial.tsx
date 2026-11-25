// Học thử miễn phí: hành trình 5 bước dùng lại Tự học, Luyện tập, Kiểm tra, Trò chơi, Gia sư sẵn có.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../data';
import type { AttemptAnswer, PublicQuestion, Question } from '../domain/types';
import { Blocks } from '../components/Blocks';
import { ConfirmButton } from '../components/ConfirmButton';
import { isAnswered, QuestionView } from '../components/QuestionView';
import { ErrorState, Loading } from '../components/States';
import { TrialInvite } from '../components/TrialInvite';
import { RobotTImage } from '../components/RobotT';
import { IconBook, IconCheck, IconChest, IconClipboard, IconPencil, IconTrophy } from '../components/Icons';
import { errorText, isStaff, useAsync, useAuth, useTitle, useToast, useTrial } from '../lib/hooks';
import { clearTrial, markStep, TRIAL_LESSON_ID, TRIAL_PRACTICE_SET, tutorRemaining, TUTOR_DAILY_LIMIT, updateTrial, type TrialStep } from '../lib/trial';

const STEPS: { key: TrialStep | 'loi-moi'; title: string; desc: string; to: string; cta: string; icon: JSX.Element }[] = [
  { key: 'bai-hoc', title: 'Khám phá kiến thức', desc: 'Học Bài 1. Tập hợp đủ 5 mục: mục tiêu, kiến thức trọng tâm, ví dụ, mở rộng, tổng kết – rồi tự đánh giá.', to: `/tu-hoc/${TRIAL_LESSON_ID}?muc=muc-tieu`, cta: 'Học Bài 1', icon: <IconBook size={24} /> },
  { key: 'luyen-tap', title: 'Thử sức cùng bài tập', desc: '9 câu ôn tập Chương I: chấm ngay, có gợi ý khi gặp khó và lời giải sau mỗi câu.', to: `/luyen-tap/lam?bo=${TRIAL_PRACTICE_SET}`, cta: 'Luyện tập thử', icon: <IconPencil size={24} /> },
  { key: 'kiem-tra', title: 'Kiểm tra bản thân', desc: '6 câu kiểm tra ngắn về tính chia hết. Làm xong mới xem đáp án và biết phần cần ôn.', to: '/hoc-thu/kiem-tra', cta: 'Làm kiểm tra thử', icon: <IconClipboard size={24} /> },
  { key: 'tro-choi', title: 'Chinh phục trò chơi', desc: 'Cái rương bí mật: giải Toán mở chữ, đoán từ khóa lịch sử và khám phá câu chuyện phía sau.', to: '/tro-choi/ruong-bi-mat?chuong=chuong-1', cta: 'Mở rương', icon: <IconChest size={24} /> },
  { key: 'loi-moi', title: 'Nhận lời mời tham gia lớp', desc: 'Tạo tài khoản để lưu kết quả và nhận mã học sinh TM.HS; có mã lớp của giáo viên thì nhập luôn để nhận nhiệm vụ và được theo dõi tiến bộ.', to: '/dang-ky?tu=hoc-thu', cta: 'Nhập mã lớp và đăng ký', icon: <IconTrophy size={24} /> },
];

export function TrialPage() {
  useTitle('Học thử miễn phí');
  const { user } = useAuth();
  const trial = useTrial();
  const toast = useToast();
  const done = trial.done.length;
  const total = 4;
  const left = tutorRemaining();

  return (
    <div className="page trial-page">
      <section className="trial-hero">
        <div>
          <p className="eyebrow">KHÔNG CẦN ĐĂNG KÝ</p>
          <h1>Học thử miễn phí</h1>
          <p className="lead-muted">Trải nghiệm một buổi học TMath thật sự: không cần tài khoản, không cần mã lớp, không hỏi thông tin cá nhân. Tiến độ học thử chỉ lưu trên thiết bị này.</p>
          {user && (
            <p className="alert alert-info small">
              Em đang đăng nhập{isStaff(user) ? ' bằng tài khoản giáo viên' : ''}. Kết quả các hoạt động sẽ lưu theo tài khoản như bình thường. <Link to="/">Về Trang chủ</Link>
            </p>
          )}
        </div>
        <div className="trial-side">
        <div className="trial-mascot" aria-hidden="true"><RobotTImage pose="gioi-thieu" width={140} priority /></div>
        <div className="trial-meter" aria-label={`Đã hoàn thành ${done}/${total} hoạt động học thử`}>
          <span className="trial-meter-n">{done}<small>/{total}</small></span>
          <span className="small">hoạt động đã hoàn thành</span>
          <div className="bar violet"><span style={{ width: `${(done / total) * 100}%` }} /></div>
        </div>
        </div>
      </section>

      <ol className="journey" aria-label="Hành trình học thử">
        {STEPS.map((s, i) => {
          const isDone = s.key !== 'loi-moi' && trial.done.includes(s.key);
          const ready = s.key !== 'loi-moi' || done >= total;
          return (
            <li key={s.key} className={`journey-step ${isDone ? 'done' : ''} ${s.key === 'loi-moi' ? 'final' : ''}`}>
              <span className="journey-n" aria-hidden="true">{isDone ? <IconCheck size={24} /> : s.icon}<small>{i + 1}</small></span>
              <div className="journey-body">
                <h2>{s.title}</h2>
                <p>{s.desc}</p>
                <div className="btn-row">
                  {s.key === 'loi-moi' ? (
                    user ? <span className="small muted">Em đã có tài khoản.</span> : ready ? null : <Link className="btn btn-secondary" to={s.to}>{s.cta}</Link>
                  ) : (
                    <Link className={`btn ${isDone ? 'btn-secondary' : ''}`} to={s.to}>{isDone ? 'Làm lại' : s.cta}</Link>
                  )}
                  {isDone && <span className="tag tag-ok">Đã xong</span>}
                </div>
                {s.key === 'loi-moi' && ready && <TrialInvite force />}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="cols-2 trial-extra">
        <div className="panel">
          <h2>Gia sư TMath (thử)</h2>
          <p>Trong bài học và khi luyện tập, bấm nút <strong>Hỏi Gia sư</strong> ở góc màn hình để nhận gợi ý từng bước.</p>
          <p className="small"><span className="tag tag-warn">Hướng dẫn theo kịch bản – chưa kết nối AI</span></p>
          <p className="small muted">Gia sư trả lời theo kịch bản và tra cứu học liệu của giáo viên. Khi học thử, mỗi ngày em có {TUTOR_DAILY_LIMIT} lượt hỏi trên thiết bị này{user ? '' : ` – hôm nay còn ${Math.max(0, left)} lượt`}.</p>
          <Link className="btn btn-secondary btn-sm" to={`/tu-hoc/${TRIAL_LESSON_ID}?muc=trong-tam`}>Thử hỏi Gia sư trong Bài 1</Link>
        </div>
        <div className="panel">
          <h2>Dữ liệu học thử</h2>
          <ul className="small">
            <li>Không cần tên, email hay số điện thoại.</li>
            <li>Chỉ dùng nội dung công khai; không xem được đề, lớp hay dữ liệu của lớp học chính thức.</li>
            <li>Kết quả học thử không phải điểm đánh giá chính thức.</li>
            <li>Khi đăng ký, em có thể chọn chuyển kết quả học thử sang tài khoản mới.</li>
          </ul>
          {!user && (
            <ConfirmButton confirmText="Bấm lần nữa để xóa" onConfirm={() => { clearTrial(); toast('Đã xóa dữ liệu học thử trên thiết bị này'); }}>
              Xóa dữ liệu học thử trên máy này
            </ConfirmButton>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Kiểm tra thử ---------------- */

export function TrialQuizPage() {
  useTitle('Kiểm tra thử');
  const { user } = useAuth();
  const toast = useToast();
  const data = useAsync(() => api.getTrialQuiz(), []);
  const [responses, setResponses] = useState<Record<string, AttemptAnswer['response']>>({});
  const [result, setResult] = useState<{ questions: Question[]; answers: AttemptAnswer[]; score: number; maxScore: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [startedAt] = useState(() => new Date().toISOString());
  const [confirm, setConfirm] = useState(false);

  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const qs: PublicQuestion[] = data.data;
  const unanswered = qs.filter((q) => !isAnswered(q, responses[q.id] ?? null)).length;

  async function submit() {
    setBusy(true);
    try {
      const r = await api.gradeTrialQuiz(responses);
      setResult(r);
      const payload = { activityId: 'kiem-tra-thu', title: 'Kiểm tra thử', lessonId: null, chapterId: 'chuong-2', questionIds: qs.map((q) => q.id), startedAt };
      if (user && user.role === 'student') {
        await api.savePracticeAttempt({ ...payload, answers: r.answers });
      } else if (!user) {
        updateTrial((d) => ({ ...d, attempts: [...d.attempts.filter((a) => a.activityId !== 'kiem-tra-thu'), { ...payload, finishedAt: new Date().toISOString(), answers: r.answers.map((a) => ({ questionId: a.questionId, response: a.response, usedHints: 0 })) }] }));
        markStep('kiem-tra');
      }
      window.scrollTo(0, 0);
    } catch (e) {
      toast(errorText(e), 'error');
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    const wrong = result.answers.filter((a) => a.correct === false);
    const lessonIds = [...new Set(wrong.map((a) => result.questions.find((q) => q.id === a.questionId)?.lessonId).filter((x): x is string => !!x))];
    return <TrialQuizResult result={result} wrongLessons={lessonIds} saved={!!user && user.role === 'student'} />;
  }

  return (
    <div className="page page-narrow">
      <Link to="/hoc-thu" className="small">← Hành trình học thử</Link>
      <h1>Kiểm tra thử</h1>
      <p className="alert alert-info small">{qs.length} câu về tính chia hết (Chương II). Đây là bài <strong>học thử</strong>: kết quả không phải điểm đánh giá chính thức. Em làm hết rồi bấm Nộp bài để xem đáp án.</p>
      <div className="stack">
        {qs.map((q, k) => <QuestionView key={q.id} q={q} index={k} value={responses[q.id] ?? null} onChange={(v) => setResponses((r) => ({ ...r, [q.id]: v }))} />)}
      </div>
      <div className="panel submit-panel">
        {!confirm ? (
          <button className="btn" disabled={busy} onClick={() => (unanswered ? setConfirm(true) : void submit())}>{busy ? 'Đang chấm…' : 'Nộp bài'}</button>
        ) : (
          <>
            <p>Em còn <strong>{unanswered}</strong> câu chưa làm. Em vẫn muốn nộp bài?</p>
            <div className="btn-row" style={{ justifyContent: 'center' }}>
              <button className="btn" disabled={busy} onClick={() => void submit()}>Vẫn nộp bài</button>
              <button className="btn btn-secondary" onClick={() => setConfirm(false)}>Làm tiếp</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function TrialQuizResult({ result, wrongLessons, saved }: { result: { questions: Question[]; answers: AttemptAnswer[]; score: number; maxScore: number }; wrongLessons: string[]; saved: boolean }) {
  const cur = useAsync(() => api.getCurriculum(), []);
  const title = (id: string) => cur.data?.lessons.find((l) => l.id === id)?.title ?? id;
  return (
    <div className="page page-narrow">
      <Link to="/hoc-thu" className="small">← Hành trình học thử</Link>
      <h1>Kết quả kiểm tra thử</h1>
      <div className="panel result-summary">
        <div>
          <p className="result-score"><strong>{result.score}</strong> / {result.maxScore} câu đúng</p>
          <p className="small muted">Kết quả học thử – không phải điểm đánh giá chính thức.{saved ? ' Đã lưu vào Hồ sơ của em.' : ''}</p>
        </div>
      </div>
      <div className="panel">
        <h2>Kiến thức cần ôn</h2>
        {wrongLessons.length ? (
          <ul>{wrongLessons.map((id) => <li key={id}><Link to={`/tu-hoc/${id}?muc=trong-tam`}>{title(id)}</Link></li>)}</ul>
        ) : <p>Em làm đúng tất cả. Giỏi lắm! Em có thể thử trò chơi Cái rương bí mật.</p>}
      </div>
      <TrialInvite />
      <div className="stack" style={{ marginTop: 16 }}>
        {result.questions.map((q, k) => {
          const a = result.answers.find((x) => x.questionId === q.id);
          return (
            <div key={q.id} className="review-item">
              <QuestionView q={q} index={k} value={a?.response ?? null} reveal={q} />
              <div className={`feedback ${a?.correct ? 'ok' : 'bad'}`}>
                <h4>{a?.correct ? '✓ Đúng' : a?.response === null ? '✗ Em chưa làm câu này' : '✗ Chưa đúng'}</h4>
                <details open={!a?.correct} className="solution"><summary>Lời giải</summary><div className="content"><Blocks blocks={q.solution} /></div></details>
              </div>
            </div>
          );
        })}
      </div>
      <div className="btn-row" style={{ marginTop: 16 }}>
        <Link className="btn" to="/tro-choi/ruong-bi-mat?chuong=chuong-1">Tiếp: Chinh phục trò chơi</Link>
        <Link className="btn btn-secondary" to="/hoc-thu">Về hành trình học thử</Link>
      </div>
    </div>
  );
}
