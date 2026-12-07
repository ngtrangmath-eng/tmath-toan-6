import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../data';
import { MIDTERM_REVIEW_PATH, midtermTopicForSet } from '../domain/midterm-review';
import { applySelfGrade, gradeAnswer } from '../domain/grading';
import { outstandingWrong } from '../domain/insights';
import type { Attempt, AttemptAnswer, Question } from '../domain/types';
import { Blocks } from '../components/Blocks';
import { MathText } from '../components/MathText';
import { isAnswered, QuestionView } from '../components/QuestionView';
import { Empty, ErrorState, GuestNotice, Loading } from '../components/States';
import { useTutorContext } from '../components/Tutor';
import { TrialInvite } from '../components/TrialInvite';
import { markStep, updateTrial } from '../lib/trial';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../lib/hooks';
import { RobotTAssistant } from '../components/RobotT';

interface Source { id: string; title: string; lessonId: string | null; chapterId: string | null; questions: Question[]; backTo: string }

export function PracticeSession() {
  const [params] = useSearchParams();
  const { user } = useAuth();
  const bai = params.get('bai');
  const bo = params.get('bo');
  const wrongOnly = params.get('cau-sai') === '1';
  const diff = params.get('muc-do');
  const data = useAsync(async (): Promise<Source | null> => {
    const [cur, all, sets] = await Promise.all([api.getCurriculum(), api.listQuestions(), api.listPracticeSets()]);
    const byDiff = (qs: Question[]) => (diff ? qs.filter((q) => q.difficulty === diff) : qs);
    if (wrongOnly) {
      if (!user) return null;
      const ids = outstandingWrong(await api.listMyAttempts());
      return { id: 'lam-lai-cau-sai', title: 'Làm lại câu sai', lessonId: null, chapterId: null, questions: all.filter((q) => ids.includes(q.id)), backTo: '/luyen-tap' };
    }
    if (bai) {
      const lesson = cur.lessons.find((l) => l.id === bai);
      if (!lesson) return null;
      if (lesson.kind === 'review') {
        const set = sets.find((s) => s.chapterId === lesson.chapterId);
        if (set) return { id: set.id, title: set.title, lessonId: null, chapterId: set.chapterId ?? null, questions: byDiff(all.filter((q) => set.questionIds.includes(q.id))), backTo: `/tu-hoc/${bai}?muc=tu-danh-gia` };
      }
      return { id: 'bai-' + lesson.id, title: `Luyện tập – ${lesson.title}`, lessonId: lesson.id, chapterId: lesson.chapterId, questions: byDiff(all.filter((q) => q.lessonId === lesson.id)), backTo: `/tu-hoc/${bai}?muc=tu-danh-gia` };
    }
    if (bo) {
      const set = sets.find((s) => s.id === bo);
      if (!set) return null;
      const topic = midtermTopicForSet(set.id);
      return { id: set.id, title: set.title, lessonId: null, chapterId: set.chapterId ?? null, questions: byDiff(set.questionIds.map((id) => all.find((q) => q.id === id)).filter((q): q is Question => !!q)), backTo: topic ? `${MIDTERM_REVIEW_PATH}?chu-de=${topic.number}` : '/luyen-tap' };
    }
    return null;
  }, [bai, bo, wrongOnly, diff, user?.id]);
  useTitle(data.data?.title ?? 'Luyện tập');

  if (data.loading) return <Loading label="Đang chuẩn bị câu hỏi…" />;
  if (data.error) return <ErrorState error={data.error} onRetry={data.reload} />;
  if (wrongOnly && !user) return <div className="page page-narrow"><GuestNotice what="danh sách câu sai" /></div>;
  if (!data.data || !data.data.questions.length)
    return (
      <div className="page page-narrow">
        <Empty title="Chưa có câu hỏi phù hợp" action={<Link className="btn" to="/luyen-tap">Chọn bài luyện khác</Link>}>
          {wrongOnly ? 'Em không còn câu sai nào. Giỏi lắm!' : 'Giáo viên chưa thêm câu hỏi cho lựa chọn này.'}
        </Empty>
      </div>
    );
  return <Session key={data.data.id + data.data.questions.length} src={data.data} />;
}

interface QState { response: AttemptAnswer['response']; checked: boolean; hints: number; selfGrade?: AttemptAnswer['selfGrade'] }

function Session({ src }: { src: Source }) {
  const { user } = useAuth();
  const toast = useToast();
  const [questions, setQuestions] = useState(src.questions);
  const [i, setI] = useState(0);
  const [state, setState] = useState<Record<string, QState>>({});
  const [startedAt, setStartedAt] = useState(() => new Date().toISOString());
  const [finished, setFinished] = useState<Attempt | 'guest' | null>(null);
  const [saving, setSaving] = useState(false);
  const q = questions[i];
  const st = state[q.id] ?? { response: null, checked: false, hints: 0 };
  const midterm = !!midtermTopicForSet(src.id);
  const canCheck = (!midterm && q.type === 'essay') || isAnswered(q, st.response);
  const set = (patch: Partial<QState>) => setState((s) => ({ ...s, [q.id]: { ...st, ...patch } }));
  useTutorContext(finished ? null : { question: q, answered: st.checked, studentWork: typeof st.response === 'string' || typeof st.response === 'number' ? String(st.response) : undefined });

  const grade = useMemo(() => (st.checked ? gradeAnswer(q, st.response) : null), [q, st.checked, st.response]);
  const answeredCount = questions.filter((x) => state[x.id]?.checked).length;

  function result(x: Question): boolean | null {
    const s = state[x.id];
    if (!s?.checked) return null;
    if (x.type === 'essay') return s.selfGrade ? s.selfGrade === 'dung' : null;
    return gradeAnswer(x, s.response).correct;
  }

  async function finish() {
    const answers: AttemptAnswer[] = questions.filter((x) => state[x.id]?.checked).map((x) => {
      const s = state[x.id];
      const base: AttemptAnswer = { questionId: x.id, version: x.version, response: s.response, usedHints: s.hints, ...gradeAnswer(x, s.response) };
      return x.type === 'essay' && s.selfGrade ? applySelfGrade(base, s.selfGrade) : base;
    });
    if (!answers.length) return toast('Em hãy làm ít nhất một câu trước khi kết thúc.', 'error');
    if (!user) {
      // Học thử: lưu tạm trên thiết bị để có thể chuyển sang tài khoản khi đăng ký (nếu em đồng ý).
      updateTrial((d) => ({
        ...d,
        attempts: [...d.attempts, { activityId: src.id, title: src.title, lessonId: src.lessonId, chapterId: src.chapterId, questionIds: questions.map((x) => x.id), startedAt, finishedAt: new Date().toISOString(), answers: answers.map((a) => ({ questionId: a.questionId, response: a.response, usedHints: a.usedHints, selfGrade: a.selfGrade })) }].slice(-10),
      }));
      markStep('luyen-tap');
      return setFinished('guest');
    }
    setSaving(true);
    try {
      setFinished(await api.savePracticeAttempt({ activityId: src.id, title: src.title, lessonId: src.lessonId, chapterId: src.chapterId, questionIds: questions.map((x) => x.id), answers, startedAt }));
    } catch (e) {
      toast(errorText(e), 'error');
    } finally {
      setSaving(false);
    }
  }

  function retryWrong() {
    const wrong = questions.filter((x) => result(x) === false);
    setQuestions(wrong.length ? wrong : questions);
    setState({});
    setI(0);
    setFinished(null);
    setStartedAt(new Date().toISOString());
  }

  if (finished) {
    const graded = questions.filter((x) => result(x) !== null);
    const right = graded.filter((x) => result(x)).length;
    const wrong = questions.filter((x) => result(x) === false);
    return (
      <div className="page page-narrow">
        <h1>Kết quả luyện tập</h1>
        {graded.length > 0 && (
          <RobotTAssistant className="result-robot" mood={right === graded.length ? 'chuc-mung' : right * 2 >= graded.length ? 'dong-vien' : 'huong-dan'}
            title={right === graded.length ? 'Tuyệt vời!' : right * 2 >= graded.length ? 'Em làm tốt lắm!' : 'Mình cùng ôn lại nhé!'}>
            {right === graded.length ? 'Em làm đúng hết các câu đã chấm. Thử mức độ khó hơn nhé!' : `Còn ${wrong.length} câu chưa đúng. Xem lại kiến thức bài liên quan rồi bấm “Làm lại câu sai”.`}
          </RobotTAssistant>
        )}
        <div className="panel">
          <p className="result-line">Em làm đúng <strong>{right}/{graded.length}</strong> câu đã chấm{answeredCount < questions.length ? ` (đã làm ${answeredCount}/${questions.length} câu)` : ''}.</p>
          {finished === 'guest' ? <p className="small muted">Kết quả học thử được lưu tạm trên thiết bị này.</p> : <p className="small muted">Đã lưu vào Hồ sơ cá nhân của em.</p>}
          {finished === 'guest' && <TrialInvite />}
          {wrong.length > 0 ? (
            <>
              <h3>Câu cần xem lại</h3>
              <ul>{wrong.map((x) => <li key={x.id}>Câu {questions.indexOf(x) + 1}{x.lessonId && <> – <Link to={`/tu-hoc/${x.lessonId}?muc=trong-tam`}>ôn kiến thức bài liên quan</Link></>}</li>)}</ul>
            </>
          ) : graded.length > 0 ? <p>Em làm đúng tất cả các câu đã chấm. Hãy thử mức độ khó hơn hoặc học bài tiếp theo!</p> : null}
          <div className="btn-row">
            {wrong.length > 0 && <button className="btn" onClick={retryWrong}>Làm lại {wrong.length} câu sai</button>}
            <Link className="btn btn-secondary" to={src.backTo}>Quay lại</Link>
            {user && <Link className="btn btn-ghost" to="/ho-so?tab=nhat-ky">Viết nhật ký tự học</Link>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-narrow">
      <Link to={src.backTo} className="small">← Quay lại</Link>
      <h1>{src.title}</h1>
      {!user && <GuestNotice what="kết quả luyện tập khi bấm Kết thúc" savedLocally />}
      <nav className="progress-dots" aria-label="Chọn câu">
        {questions.map((x, k) => {
          const r = result(x);
          return (
            <button key={x.id} className={[k === i && 'current', r === true && 'ok', r === false && 'bad', state[x.id]?.checked && r === null && 'done'].filter(Boolean).join(' ')} onClick={() => setI(k)} aria-label={`Câu ${k + 1}${r === true ? ', đúng' : r === false ? ', sai' : ''}`} aria-current={k === i}>
              {k + 1}
            </button>
          );
        })}
      </nav>

      <QuestionView q={q} index={i} value={st.response} onChange={st.checked ? undefined : (v) => set({ response: v })} reveal={st.checked && q.type !== 'essay' ? q : null} />

      {!st.checked && (
        <div className="btn-row" style={{ marginTop: 12 }}>
          <button className="btn" disabled={!canCheck} onClick={() => { if (canCheck) set({ checked: true }); }}>
            {q.type === 'essay' ? midterm ? 'Đối chiếu bài làm' : 'Xem lời giải và tự chấm' : 'Kiểm tra'}
          </button>
          <button className="btn btn-ghost" onClick={() => set({ hints: st.hints + 1 })} disabled={st.hints >= 2}>Gợi ý {Math.min(st.hints + 1, 2)}</button>
        </div>
      )}
      {midterm && !st.checked && <p className="small muted">Nhập {q.type === 'essay' ? 'bài làm' : 'đáp số'} rồi bấm {q.type === 'essay' ? '“Đối chiếu bài làm”' : '“Kiểm tra”'} để xem đáp án tham khảo của câu này.</p>}
      {!st.checked && st.hints > 0 && (
        <div className="feedback neutral">
          <h4>Gợi ý</h4>
          <p>Đề cho biết gì? Đề hỏi gì? Em gạch chân các số và kí hiệu quan trọng.</p>
          {st.hints > 1 && (q.hints[0] ? <p><MathText text={q.hints[0]} /></p> : q.lessonId ? <p>Câu này dùng kiến thức của <Link to={`/tu-hoc/${q.lessonId}?muc=trong-tam`} target="_blank">bài liên quan</Link> (mở ở thẻ mới). Em xem lại quy tắc rồi áp dụng từng bước.</p> : <p>Em xem lại phần Tổng kết của chương rồi áp dụng từng bước.</p>)}
        </div>
      )}

      {st.checked && q.type !== 'essay' && grade && (
        <div className={`feedback ${grade.correct ? 'ok' : 'bad'}`} role="status">
          <h4>{grade.correct ? '✓ Chính xác!' : q.type === 'true-false' && grade.earned > 0 ? `Em đúng ${Math.round(grade.earned * 4)}/4 phát biểu` : '✗ Chưa đúng'}</h4>
          {!grade.correct && <p className="small">Em đọc lời giải, tìm bước em làm khác, rồi thử lại ở lượt sau. Sai là một phần của việc học!</p>}
          <details open={!grade.correct} className="solution">
            <summary>Lời giải</summary>
            <div className="content"><Blocks blocks={q.solution} /></div>
          </details>
        </div>
      )}

      {st.checked && q.type === 'essay' && (
        <div className="feedback neutral">
          <h4>Lời giải tham khảo</h4>
          <div className="content"><Blocks blocks={q.solution} /></div>
          <p style={{ marginTop: 10 }}><strong>Em tự chấm bài làm của mình:</strong></p>
          <div className="btn-row" role="group" aria-label="Tự chấm">
            {([['dung', 'Đúng hết'], ['mot-phan', 'Đúng một phần'], ['chua-dung', 'Chưa đúng']] as const).map(([k, t]) => (
              <button key={k} className={`btn btn-sm ${st.selfGrade === k ? '' : 'btn-secondary'}`} aria-pressed={st.selfGrade === k} onClick={() => set({ selfGrade: k })}>{t}</button>
            ))}
          </div>
        </div>
      )}

      <div className="lesson-nav">
        <button className="btn btn-secondary" disabled={i === 0} onClick={() => setI(i - 1)}>← Câu trước</button>
        {i < questions.length - 1 ? (
          <button className="btn" onClick={() => setI(i + 1)}>Câu tiếp →</button>
        ) : (
          <button className="btn" onClick={finish} disabled={saving}>{saving ? 'Đang lưu…' : 'Kết thúc và xem kết quả'}</button>
        )}
      </div>
      {i < questions.length - 1 && answeredCount > 0 && (
        <p className="small" style={{ textAlign: 'right' }}><button className="link-btn" onClick={finish}>Kết thúc sớm ({answeredCount}/{questions.length} câu)</button></p>
      )}
    </div>
  );
}
