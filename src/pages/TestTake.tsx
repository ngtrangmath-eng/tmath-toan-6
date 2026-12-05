import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { api } from '../data';
import type { Assessment, Attempt, AttemptAnswer, PublicQuestion } from '../domain/types';
import { isAnswered, QuestionView } from '../components/QuestionView';
import { Empty, ErrorState, Loading } from '../components/States';
import { useTutorContext } from '../components/Tutor';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../lib/hooks';
import { RobotTAssistant } from '../components/RobotT';
import { isMockExam } from '../domain/mock-exams';

type Responses = Record<string, AttemptAnswer['response']>;

export function TestTake() {
  const { assessmentId = '' } = useParams();
  const { user } = useAuth();
  const info = useAsync(async () => {
    const a = (await api.listAssessments()).find((x) => x.id === assessmentId) ?? null;
    const resume = (await api.listMyAttempts()).find((x) => x.activityId === assessmentId && x.status === 'in_progress') ?? null;
    return { a, resume };
  }, [assessmentId, user?.id]);
  const [session, setSession] = useState<{ attempt: Attempt; questions: PublicQuestion[] } | null>(null);
  const [starting, setStarting] = useState(false);
  const toast = useToast();
  useTitle(info.data?.a?.title ?? 'Kiểm tra');
  useTutorContext({ locked: true });

  if (info.loading) return <Loading />;
  if (info.error) return <ErrorState error={info.error} onRetry={info.reload} />;
  const a = info.data?.a;
  if (a?.kind === 'quick') return <Navigate to={`/kiem-tra-nhanh/${a.lessonId}`} replace />;
  if (!a) return <div className="page page-narrow"><Empty title="Không tìm thấy đề" action={<Link className="btn" to="/kiem-tra">Về danh sách đề</Link>} /></div>;

  async function start() {
    setStarting(true);
    try { setSession(await api.startAssessment(assessmentId)); }
    catch (e) { toast(errorText(e), 'error'); }
    finally { setStarting(false); }
  }

  if (!session) return <Intro a={a} resuming={!!info.data?.resume} onStart={start} busy={starting} />;
  return <Working a={a} attempt={session.attempt} questions={session.questions} />;
}

function Intro({ a, resuming, onStart, busy }: { a: Assessment; resuming: boolean; onStart: () => void; busy: boolean }) {
  const mock = isMockExam(a);
  return (
    <div className="page page-narrow">
      <Link to="/kiem-tra" className="small">← Danh sách đề</Link>
      <h1>{a.title}</h1>
      {mock && <p className="tag tag-violet">Thi thử cuối học kì I · Thang điểm 10</p>}
      <RobotTAssistant className="result-robot" mood="huong-dan" still title="Trước khi bắt đầu">
        Em đọc hướng dẫn bên dưới. Khi em bấm “Bắt đầu”, mình sẽ tạm ẩn để em tập trung làm bài.
      </RobotTAssistant>
      <div className="panel">
        <ul className="test-facts">
          <li><strong>{a.questionIds.length}</strong> câu hỏi</li>
          {mock && <li>8 câu trắc nghiệm × 0,25 điểm và 5 bài tự luận với tổng 8 điểm.</li>}
          <li>{a.durationMinutes ? <>Thời gian: <strong>{a.durationMinutes} phút</strong>. Hết giờ bài được nộp tự động.</> : 'Không giới hạn thời gian.'}</li>
          <li>Đây là đề <strong>tự luyện</strong>, không phải điểm kiểm tra chính thức.</li>
        </ul>
        <h3>Hướng dẫn</h3>
        <ul>
          <li>Trong khi làm bài, em không xem được đáp án và Gia sư tạm nghỉ.</li>
          <li>Bài làm được lưu tự động. Theo dõi trạng thái lưu trên thanh bài làm; khi mở lại đề, em tiếp tục từ phần đã lưu thành công.</li>
          <li>Câu tự luận: em trình bày bài làm ngay trong ô trả lời. Bảng kí hiệu Toán (giống MathType) giúp em viết phân số, lũy thừa, căn, kí hiệu tập hợp, hình học… Sau khi nộp, em tự chấm theo lời giải.</li>
          {mock && <li>Giữ nguyên thứ tự như đề của giáo viên. Mỗi ý a), b), c) có ô làm bài riêng. Sau khi nộp, trắc nghiệm được chấm tự động; tự luận có đáp án và hướng dẫn chấm từng ý để em đối chiếu.</li>}
        </ul>
        <button className="btn" onClick={onStart} disabled={busy} aria-busy={busy}>{busy ? 'Đang mở đề…' : resuming ? 'Làm tiếp bài đang dở' : mock ? 'Bắt đầu thi thử' : 'Bắt đầu làm bài'}</button>
      </div>
    </div>
  );
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function Working({ a, attempt, questions }: { a: Assessment; attempt: Attempt; questions: PublicQuestion[] }) {
  const nav = useNavigate();
  const toast = useToast();
  const [responses, setResponses] = useState<Responses>(() => Object.fromEntries(attempt.answers.map((x) => [x.questionId, x.response])));
  const [confirm, setConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'error'>('saved');
  const [left, setLeft] = useState<number | null>(attempt.deadlineAt ? Math.max(0, Math.round((new Date(attempt.deadlineAt).getTime() - Date.now()) / 1000)) : null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const submittedRef = useRef(false);
  const unanswered = questions.filter((q) => !isAnswered(q, responses[q.id] ?? null)).length;

  const submit = useCallback(async (auto = false) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    try {
      const r = await api.submitAssessment(attempt.id, responses);
      toast(auto ? 'Hết giờ – bài đã được nộp tự động.' : 'Đã nộp bài');
      nav(`/kiem-tra/ket-qua/${r.id}`, { replace: true });
    } catch (e) {
      submittedRef.current = false;
      setSubmitting(false);
      toast(errorText(e) + ' Bài làm vẫn được giữ, em bấm Nộp bài lần nữa.', 'error');
    }
  }, [attempt.id, nav, responses, toast]);

  // Lưu nháp tự động
  useEffect(() => {
    clearTimeout(timer.current);
    setSaveState('saving');
    timer.current = setTimeout(() => {
      api.saveAssessmentDraft(attempt.id, responses).then(() => setSaveState('saved'), () => setSaveState('error'));
    }, 600);
    return () => clearTimeout(timer.current);
  }, [responses, attempt.id]);

  // Đồng hồ đếm ngược
  useEffect(() => {
    if (left === null) return;
    if (left <= 0) { void submit(true); return; }
    const t = setTimeout(() => setLeft(Math.max(0, Math.ceil((new Date(attempt.deadlineAt!).getTime() - Date.now()) / 1000))), 1000);
    return () => clearTimeout(t);
  }, [left, submit, attempt.deadlineAt]);

  // Cảnh báo khi rời trang lúc đang làm bài
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (!submittedRef.current) e.preventDefault(); };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, []);

  return (
    <div className="page page-narrow test-working">
      <div className="test-bar" role="region" aria-label="Trạng thái bài làm">
        <strong className="test-title">{a.title}</strong>
        <span className="small">{questions.length - unanswered}/{questions.length} câu đã làm</span>
        <span className="small muted" aria-live="polite">{saveState === 'saving' ? 'Đang lưu…' : saveState === 'saved' ? 'Đã lưu bài làm' : api.mode === 'remote' ? 'Chưa lưu được – kiểm tra kết nối mạng' : 'Chưa lưu được – kiểm tra bộ nhớ trình duyệt'}</span>
        {left !== null && <span className={`timer ${left < 60 ? 'urgent' : ''}`} aria-label={`Còn ${fmt(left)}`}>{fmt(left)}</span>}
      </div>
      <nav className="progress-dots" aria-label="Đi tới câu">
        {questions.map((q, k) => (
          <button key={q.id} className={isAnswered(q, responses[q.id] ?? null) ? 'done' : ''} onClick={() => document.getElementById('cau-' + k)?.scrollIntoView({ behavior: 'smooth' })}>{k + 1}</button>
        ))}
      </nav>
      <div className="stack">
        {questions.map((q, k) => {
          const showPart = q.part && q.part !== questions[k - 1]?.part;
          return (
            <div key={q.id} id={'cau-' + k}>
              {showPart && <h2 className="part-title">{q.part}</h2>}
              <QuestionView q={q} index={k} value={responses[q.id] ?? null} onChange={(v) => setResponses((r) => ({ ...r, [q.id]: v }))} />
            </div>
          );
        })}
      </div>
      <div className="panel submit-panel">
        {!confirm ? (
          <button className="btn" onClick={() => (unanswered ? setConfirm(true) : void submit())} disabled={submitting}>{submitting ? 'Đang nộp…' : 'Nộp bài'}</button>
        ) : (
          <>
            <p>Em còn <strong>{unanswered}</strong> câu chưa làm. Em vẫn muốn nộp bài?</p>
            <div className="btn-row">
              <button className="btn" onClick={() => void submit()} disabled={submitting}>{submitting ? 'Đang nộp…' : 'Vẫn nộp bài'}</button>
              <button className="btn btn-secondary" onClick={() => setConfirm(false)}>Làm tiếp</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
