// "KIỂM TRA NHANH – EM ĐÃ HIỂU BÀI CHƯA?" – 4 câu cuối mỗi bài: 2 trắc nghiệm, 2 tự luận, tổng 10 điểm.
// Gồm: khối giới thiệu trong bài học, trang làm bài (lưu nháp, xác nhận nộp), trang kết quả (giải thích, chấm theo hướng dẫn).
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { api } from '../data';
import type { Attempt, AttemptAnswer, EssayResponse, Lesson, PublicQuestion, Question, QuickQuiz } from '../domain/types';
import { asEssay, ESSAY_STATE_LABELS, essayState, fmtPoints, quickAssessmentId, quickSummary, scaledRubric } from '../domain/quickquiz';
import { Blocks } from '../components/Blocks';
import { MathInput } from '../components/MathInput';
import { AnswerView } from '../components/math/MathAnswer';
import { MathText } from '../components/MathText';
import { isAnswered, QuestionView } from '../components/QuestionView';
import { RobotTAssistant } from '../components/RobotT';
import { Empty, ErrorState, Loading } from '../components/States';
import { useTutorContext } from '../components/Tutor';
import { IconCheck, IconClipboard, IconClock, IconPencil } from '../components/Icons';
import { errorText, isStaff, useAsync, useAuth, useTitle, useToast } from '../lib/hooks';

type Resp = AttemptAnswer['response'];
const SLOT_KIND = ['Trắc nghiệm', 'Trắc nghiệm', 'Tự luận', 'Tự luận – vận dụng'];

function fmtDuration(sec: number | null) {
  if (sec === null) return '—';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? `${m} phút ${s} giây` : `${s} giây`;
}
const typesOf = (qs: { id: string; type: Question['type'] }[]) => Object.fromEntries(qs.map((q) => [q.id, q.type])) as Record<string, Question['type']>;

/* =================== Khối trong bài học =================== */
export function QuickQuizSection({ lesson }: { lesson: Lesson }) {
  const { user } = useAuth();
  const data = useAsync(async () => {
    const quizzes = await api.listQuickQuizzes();
    const quiz = quizzes.find((q) => q.lessonId === lesson.id) ?? null;
    const attempts = user ? (await api.listMyAttempts()).filter((a) => a.activityId === quickAssessmentId(lesson.id)) : [];
    const qs = quiz ? await api.listQuestions({ ids: quiz.questionIds, includeUnpublished: true }) : [];
    return { quiz, attempts, types: typesOf(qs) };
  }, [lesson.id, user?.id]);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { quiz, attempts, types } = data.data;
  const published = quiz?.status === 'published';
  const draft = attempts.find((a) => a.status === 'in_progress');
  const done = attempts.filter((a) => a.status === 'submitted').sort((a, b) => (a.submittedAt ?? '').localeCompare(b.submittedAt ?? ''));

  return (
    <div className="quick-section">
      <div className="quick-banner">
        <p className="kicker">Cuối bài học</p>
        <h3 className="quick-title">KIỂM TRA NHANH – EM ĐÃ HIỂU BÀI CHƯA?</h3>
        <RobotTAssistant size="sm" mood={done.length ? 'dong-vien' : 'huong-dan'} still>
          {done.length
            ? 'Mỗi lần làm lại là một lần em hiểu bài sâu hơn. Kết quả các lần trước vẫn được giữ nguyên trong hồ sơ.'
            : '4 câu ngắn giúp em biết mình đã hiểu bài đến đâu. Đây là bài tự kiểm tra, không phải điểm chính thức trên lớp.'}
        </RobotTAssistant>
      </div>

      {!published ? (
        <div className="panel">
          <p>Thầy cô đang chuẩn bị và duyệt đề Kiểm tra nhanh cho bài này. Em quay lại sau nhé.</p>
          {isStaff(user) && <Link className="btn btn-secondary btn-sm" to={`/quan-tri/kiem-tra-nhanh?bai=${lesson.id}`}>Soạn / duyệt đề trong Khu vực giáo viên</Link>}
        </div>
      ) : (
        <>
          <ol className="quick-structure" aria-label="Cấu trúc đề">
            {quiz!.questionIds.map((id, i) => (
              <li key={id}><span className="qs-n">Câu {i + 1}</span><span>{SLOT_KIND[i]}</span><strong>{fmtPoints(quiz!.points[i])} điểm</strong></li>
            ))}
          </ol>
          {!user ? (
            <div className="panel">
              <p>Em cần tài khoản để làm bài và lưu kết quả vào hồ sơ. Đăng ký không cần mã lớp.</p>
              <div className="btn-row">
                <Link className="btn" to={`/dang-nhap?tiep=/tu-hoc/${lesson.id}?muc=kiem-tra-nhanh`}>Đăng nhập</Link>
                <Link className="btn btn-secondary" to="/dang-ky">Tạo tài khoản</Link>
              </div>
            </div>
          ) : (
            <div className="btn-row">
              <Link className="btn btn-cta btn-lg" to={`/kiem-tra-nhanh/${lesson.id}`}>
                <IconPencil size={20} />{draft ? 'Làm tiếp bài đang lưu nháp' : done.length ? `Làm lại (lần ${done.length + 1})` : 'Bắt đầu kiểm tra nhanh'}
              </Link>
            </div>
          )}
          {done.length > 0 && <QuickHistory attempts={done} types={types} />}
        </>
      )}
    </div>
  );
}

function QuickHistory({ attempts, types }: { attempts: Attempt[]; types: Record<string, Question['type']> }) {
  const rows = attempts.map((a, i) => ({ a, i, s: quickSummary(a, types) }));
  const graded = rows.filter((r) => r.s.total !== null);
  return (
    <div className="panel quick-history">
      <h4>Các lần em đã làm</h4>
      {graded.length >= 2 && (
        <p className="small">Tiến bộ: {graded.map((r) => fmtPoints(r.s.total!)).join(' → ')} điểm
          {graded[graded.length - 1].s.total! > graded[0].s.total! ? ' – em đã tiến bộ!' : ''}</p>
      )}
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Lần</th><th>Nộp lúc</th><th>Thời gian</th><th>Trắc nghiệm</th><th>Tự luận</th><th>Tổng</th><th /></tr></thead>
          <tbody>
            {[...rows].reverse().map(({ a, i, s }) => (
              <tr key={a.id}>
                <td>{i + 1}</td>
                <td className="small">{new Date(a.submittedAt!).toLocaleString('vi-VN')}</td>
                <td className="small">{fmtDuration(s.seconds)}</td>
                <td>{fmtPoints(s.mcScore)}/{fmtPoints(s.mcMax)}</td>
                <td className="small">{s.states.map((x) => ESSAY_STATE_LABELS[x]).join(' · ')}</td>
                <td>{s.total !== null ? <strong>{fmtPoints(s.total)}/10</strong> : <span className="muted">chờ chấm</span>}</td>
                <td><Link to={`/kiem-tra-nhanh/ket-qua/${a.id}`}>Xem</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =================== Trang làm bài =================== */
export function QuickQuizTake() {
  const { lessonId = '' } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const data = useAsync(async () => {
    const lesson = await api.getLesson(lessonId);
    const { attempt, questions } = await api.startAssessment(quickAssessmentId(lessonId));
    return { lesson, attempt, questions };
  }, [lessonId]);
  useTitle(data.data?.lesson ? `Kiểm tra nhanh – ${data.data.lesson.title}` : 'Kiểm tra nhanh');
  useTutorContext(data.data?.lesson ? { lesson: data.data.lesson, locked: true } : null);
  if (data.loading) return <Loading label="Đang mở đề…" />;
  if (data.error || !data.data) {
    return <div className="page page-narrow"><ErrorState error={data.error} onRetry={data.reload} /><Link to={`/tu-hoc/${lessonId}?muc=kiem-tra-nhanh`}>← Về bài học</Link></div>;
  }
  if (data.data.attempt.status === 'submitted') return <Navigate to={`/kiem-tra-nhanh/ket-qua/${data.data.attempt.id}`} replace />;
  return <TakeView key={data.data.attempt.id} lesson={data.data.lesson} attempt={data.data.attempt} questions={data.data.questions} onSubmitted={(id) => { toast('Đã nộp bài'); nav(`/kiem-tra-nhanh/ket-qua/${id}`); }} />;
}

function TakeView({ lesson, attempt, questions, onSubmitted }: { lesson: Lesson | null; attempt: Attempt; questions: PublicQuestion[]; onSubmitted: (id: string) => void }) {
  const toast = useToast();
  const [resp, setResp] = useState<Record<string, Resp>>(() => Object.fromEntries(attempt.answers.map((a) => [a.questionId, a.response])));
  const [saveState, setSaveState] = useState<{ kind: 'idle' | 'saving' | 'saved' | 'error'; at?: Date }>(attempt.answers.length ? { kind: 'saved', at: new Date() } : { kind: 'idle' });
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const dirty = useRef(false);
  const timer = useRef<number>();

  const save = useCallback(async (r: Record<string, Resp>) => {
    setSaveState({ kind: 'saving' });
    try { await api.saveAssessmentDraft(attempt.id, r); dirty.current = false; setSaveState({ kind: 'saved', at: new Date() }); }
    catch (e) { setSaveState({ kind: 'error' }); toast(errorText(e), 'error'); }
  }, [attempt.id, toast]);

  const update = (id: string, v: Resp) => {
    setResp((old) => {
      const next = { ...old, [id]: v };
      dirty.current = true;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => void save(next), 1200);
      return next;
    });
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty.current) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, []);

  const answered = questions.filter((q) => isAnswered(q, resp[q.id] ?? null)).length;
  const missing = questions.map((q, i) => (isAnswered(q, resp[q.id] ?? null) ? null : i + 1)).filter((x): x is number => x !== null);

  async function submit() {
    setBusy(true);
    window.clearTimeout(timer.current);
    try { const at = await api.submitAssessment(attempt.id, resp); dirty.current = false; onSubmitted(at.id); }
    catch (e) { toast(errorText(e), 'error'); setBusy(false); }
  }

  return (
    <div className="page page-narrow quick-take">
      <Link to={`/tu-hoc/${attempt.lessonId}?muc=kiem-tra-nhanh`} className="small">← Về bài học</Link>
      <p className="kicker">{lesson?.title}</p>
      <h1>Kiểm tra nhanh – Em đã hiểu bài chưa?</h1>
      <RobotTAssistant size="sm" mood="huong-dan" still className="result-robot">
        Câu 1, 2: chọn một đáp án. Câu 3, 4: viết lời giải (dùng bàn phím Toán học nếu cần) và ghi đáp số. Bài tự lưu nháp – em sửa thoải mái trước khi nộp.
      </RobotTAssistant>

      <div className="quick-progress" role="group" aria-label="Tiến độ làm bài">
        <div className="qp-row">
          <span><strong>{answered}/{questions.length}</strong> câu đã làm</span>
          <span className={`save-state ${saveState.kind}`} role="status">
            {saveState.kind === 'saving' ? 'Đang lưu nháp…' : saveState.kind === 'saved' ? `Đã lưu nháp lúc ${saveState.at!.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}` : saveState.kind === 'error' ? 'Chưa lưu được – bấm Lưu nháp' : 'Chưa có thay đổi'}
          </span>
        </div>
        <div className="bar" aria-hidden="true"><span style={{ width: `${(answered / questions.length) * 100}%` }} /></div>
        <nav className="qp-jump" aria-label="Chuyển tới câu">
          {questions.map((q, i) => <a key={q.id} href={`#cau-${i + 1}`} className={isAnswered(q, resp[q.id] ?? null) ? 'done' : ''} onClick={(e) => { e.preventDefault(); document.getElementById(`cau-${i + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{i + 1}</a>)}
        </nav>
      </div>

      {questions.map((q, i) => (
        <section key={q.id} id={`cau-${i + 1}`} className="quick-q panel" aria-labelledby={`cau-${i + 1}-t`}>
          <header className="quick-q-head">
            <h2 id={`cau-${i + 1}-t`}>Câu {i + 1}</h2>
            <span className="tag tag-grey">{SLOT_KIND[i] ?? (q.type === 'essay' ? 'Tự luận' : 'Trắc nghiệm')}</span>
            <span className="tag tag-violet">{fmtPoints(q.points ?? 1)} điểm</span>
            {isAnswered(q, resp[q.id] ?? null) && <span className="tag tag-ok"><IconCheck size={14} /> Đã làm</span>}
          </header>
          {q.type === 'essay' ? (
            <EssayInput q={q} value={asEssay(resp[q.id] ?? null)} onChange={(v) => update(q.id, v)} />
          ) : (
            <QuestionView q={q} value={resp[q.id] ?? null} onChange={(v) => update(q.id, v)} showMeta={false} />
          )}
        </section>
      ))}

      <div className="quick-submit panel">
        {!confirm ? (
          <div className="btn-row">
            <button className="btn btn-secondary" onClick={() => void save(resp)} disabled={saveState.kind === 'saving'}>Lưu nháp</button>
            <button className="btn btn-cta" onClick={() => setConfirm(true)}>Nộp bài</button>
          </div>
        ) : (
          <div role="alertdialog" aria-labelledby="xac-nhan-t" aria-describedby="xac-nhan-d" className="confirm-box">
            <h3 id="xac-nhan-t">Em chắc chắn muốn nộp bài?</h3>
            <p id="xac-nhan-d">
              {missing.length ? <>Em còn <strong>{missing.length} câu chưa làm</strong> (câu {missing.join(', ')}). Câu bỏ trống được 0 điểm. </> : 'Em đã làm đủ 4 câu. '}
              Sau khi nộp, em không sửa được bài nữa nhưng có thể làm lại lần mới.
            </p>
            <div className="btn-row">
              <button className="btn btn-secondary" onClick={() => setConfirm(false)} disabled={busy}>Quay lại làm tiếp</button>
              <button className="btn btn-cta" onClick={submit} disabled={busy} aria-busy={busy}>Xác nhận nộp bài</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EssayInput({ q, value, onChange }: { q: PublicQuestion; value: EssayResponse; onChange: (v: EssayResponse) => void }) {
  const id = 'tl-' + q.id;
  return (
    <>
      <div className="q-stem content"><Blocks blocks={q.stem} /></div>
      <MathInput id={id} label="Lời giải của em" value={value.work} onChange={(work) => onChange({ ...value, work })}
        hint="Trình bày từng bước. Dùng bảng kí hiệu để chèn phân số, lũy thừa, kí hiệu tập hợp…; phần “Bài làm hiển thị” cho em xem công thức như trên giấy." />
      {q.finalLabel && (
        <div className="field final-field">
          <label htmlFor={id + '-ds'}>Đáp số: <MathText text={q.finalLabel} /></label>
          <span className="hint">Ghi gọn kết quả, ví dụ: 27 hoặc {'{'}6; 7; 8{'}'}. Giáo viên vẫn xem toàn bộ lời giải của em.</span>
          <input id={id + '-ds'} type="text" autoComplete="off" value={value.final} onChange={(e) => onChange({ ...value, final: e.target.value })} maxLength={200} />
        </div>
      )}
    </>
  );
}

/* =================== Trang kết quả =================== */
export function QuickQuizResult() {
  const { attemptId = '' } = useParams();
  const { user } = useAuth();
  const data = useAsync(async () => {
    const review = await api.getAttemptReview(attemptId);
    const lesson = review.attempt.lessonId ? await api.getLesson(review.attempt.lessonId) : null;
    return { ...review, lesson };
  }, [attemptId]);
  useTitle('Kết quả kiểm tra nhanh');
  useTutorContext(data.data?.lesson ? { lesson: data.data.lesson } : null);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <div className="page page-narrow"><ErrorState error={data.error} onRetry={data.reload} /></div>;
  const { attempt, questions, owner, lesson } = data.data;
  const isOwner = user?.id === owner.id;
  return <ResultView key={attempt.id + attempt.answers.map((a) => a.gradedAt ?? '').join()} attempt={attempt} questions={questions} owner={owner} lesson={lesson} isOwner={isOwner} teacher={!isOwner && isStaff(user)} onChange={data.reload} />;
}

function ResultView({ attempt, questions, owner, lesson, isOwner, teacher, onChange }: {
  attempt: Attempt; questions: Question[]; owner: { id: string; displayName: string }; lesson: Lesson | null; isOwner: boolean; teacher: boolean; onChange: () => void;
}) {
  const s = quickSummary(attempt, typesOf(questions));
  const wrongMc = questions.filter((q) => q.type !== 'essay' && attempt.answers.find((a) => a.questionId === q.id)?.correct === false);
  const weakEssay = questions.filter((q) => {
    const a = attempt.answers.find((x) => x.questionId === q.id);
    return q.type === 'essay' && a && (essayState(a) === 'bo-trong' || (a.gradedBy && a.earned < a.max));
  });
  const pending = s.states.filter((x) => x === 'cho-cham').length;
  const mood = s.total !== null && s.total >= 8 ? 'chuc-mung' : 'dong-vien';
  const msg = s.total !== null
    ? s.total >= 8 ? 'Em hiểu bài rất tốt! Thử sức với bài tập vận dụng để tiến xa hơn nhé.' : s.total >= 5 ? 'Em đã nắm được phần lớn bài. Xem lại các câu chưa trọn điểm rồi luyện thêm một chút nhé.' : 'Không sao cả – kiểm tra là để biết mình cần ôn gì. Mình cùng xem lại từng câu, rồi em làm lại khi sẵn sàng nhé.'
    : wrongMc.length === 0 ? 'Phần trắc nghiệm em làm đúng hết! Phần tự luận đang chờ chấm – em có thể tự chấm theo hướng dẫn để biết mình làm đến đâu.' : 'Em đã nộp bài. Mình cùng xem lời giải từng câu nhé – phần tự luận đang chờ chấm.';

  return (
    <div className="page page-narrow quick-result">
      <Link to={isOwner ? `/tu-hoc/${attempt.lessonId}?muc=kiem-tra-nhanh` : '/quan-tri/kiem-tra-nhanh?tab=cham'} className="small">← {isOwner ? 'Về bài học' : 'Về danh sách chấm bài'}</Link>
      <p className="kicker">{lesson?.title}</p>
      <h1>Kết quả kiểm tra nhanh</h1>
      {!isOwner && <p className="alert alert-info">Bài làm của <strong>{owner.displayName}</strong>{teacher ? ' – thầy cô chấm câu tự luận ở bên dưới.' : ''}</p>}
      {isOwner && <RobotTAssistant mood={mood} className="result-robot" title={s.total !== null && s.total >= 8 ? 'Tuyệt vời!' : 'Robot T đồng hành cùng em'}>{msg}</RobotTAssistant>}

      <div className="quick-score">
        <div className="qs-card"><span className="small">Trắc nghiệm</span><strong>{fmtPoints(s.mcScore)}/{fmtPoints(s.mcMax)}</strong><span className="small muted">đã xác định</span></div>
        <div className="qs-card"><span className="small">Tự luận</span>
          {s.essays.map((a, i) => <span key={a.questionId} className={`tag ${s.states[i] === 'giao-vien' ? 'tag-ok' : s.states[i] === 'cho-cham' ? 'tag-warn' : 'tag-grey'}`}>Câu {questions.findIndex((q) => q.id === a.questionId) + 1}: {ESSAY_STATE_LABELS[s.states[i]]}</span>)}
        </div>
        <div className="qs-card total"><span className="small">Tổng điểm</span>
          {s.total !== null ? <><strong>{fmtPoints(s.total)}/10</strong><span className="small muted">{s.official ? 'giáo viên đã chấm tự luận' : 'tạm tính – có câu tự chấm'}</span></> : <><strong className="muted">…/10</strong><span className="small muted">hiện khi chấm xong {pending} câu tự luận</span></>}
        </div>
        <div className="qs-card"><span className="small"><IconClock size={14} /> Thời gian làm</span><strong className="qs-time">{fmtDuration(s.seconds)}</strong><span className="small muted">nộp {new Date(attempt.submittedAt!).toLocaleString('vi-VN')}</span></div>
      </div>
      <p className="small muted">Kết quả kiểm tra nhanh dùng để em tự học, không phải điểm kiểm tra chính thức trên lớp.</p>

      {questions.map((q, i) => {
        const a = attempt.answers.find((x) => x.questionId === q.id)!;
        return (
          <section key={q.id} className="quick-q panel" aria-labelledby={`kq-${i}`}>
            <header className="quick-q-head">
              <h2 id={`kq-${i}`}>Câu {i + 1}</h2>
              <span className="tag tag-violet">{fmtPoints(a.max)} điểm</span>
              {q.type !== 'essay'
                ? <span className={`tag ${a.correct ? 'tag-ok' : 'tag-bad'}`}>{a.correct ? `Đúng · ${fmtPoints(a.earned)} điểm` : a.response === null ? 'Chưa làm · 0 điểm' : 'Chưa đúng · 0 điểm'}</span>
                : <span className="tag tag-grey">{ESSAY_STATE_LABELS[essayState(a)]}{a.gradedBy ? ` · ${fmtPoints(a.earned)} điểm` : ''}</span>}
            </header>
            {q.type !== 'essay' ? (
              <>
                <QuestionView q={q} value={a.response} reveal={q} showMeta={false} />
                <div className="solution content"><strong>Giải thích</strong><Blocks blocks={q.solution} /></div>
              </>
            ) : (
              <EssayReview q={q} a={a} attempt={attempt} isOwner={isOwner} teacher={teacher} onChange={onChange} />
            )}
          </section>
        );
      })}

      <div className="panel quick-next">
        <h2>Kiến thức cần ôn và gợi ý luyện tập</h2>
        {wrongMc.length + weakEssay.length === 0 && s.total !== null ? <p>Em đã làm tốt tất cả các câu. Hãy thử bộ luyện tập mức vận dụng hoặc trò chơi củng cố.</p> : (
          <ul>
            {[...wrongMc, ...weakEssay].map((q) => (
              <li key={q.id}>Câu {questions.indexOf(q) + 1}: xem lại <Link to={`/tu-hoc/${q.lessonId ?? attempt.lessonId}?muc=trong-tam`}>Kiến thức trọng tâm</Link> và <Link to={`/tu-hoc/${q.lessonId ?? attempt.lessonId}?muc=vi-du`}>Ví dụ minh họa</Link>, đối chiếu lời giải ở trên.</li>
            ))}
            {pending > 0 && <li>Phần tự luận đang chờ chấm: em đọc lời giải mẫu và hướng dẫn chấm để tự kiểm tra bài của mình.</li>}
          </ul>
        )}
        {isOwner && (
          <div className="btn-row">
            <Link className="btn" to={`/luyen-tap/lam?bai=${attempt.lessonId}`}>Luyện tập thêm bài này</Link>
            <Link className="btn btn-secondary" to={`/kiem-tra-nhanh/${attempt.lessonId}`}>Làm lại kiểm tra nhanh</Link>
            <Link className="btn btn-ghost" to="/ho-so?tab=ket-qua">Xem trong Hồ sơ</Link>
          </div>
        )}
      </div>
    </div>
  );
}

function EssayReview({ q, a, attempt, isOwner, teacher, onChange }: { q: Question; a: AttemptAnswer; attempt: Attempt; isOwner: boolean; teacher: boolean; onChange: () => void }) {
  const toast = useToast();
  const rubric = scaledRubric(q, a.max);
  const r = asEssay(a.response);
  const initial = a.rubricScores ?? rubric.map((it) => (it.final && a.finalCheck ? it.points : 0));
  const [scores, setScores] = useState<number[]>(initial);
  const [feedback, setFeedback] = useState(a.feedback ?? '');
  const [busy, setBusy] = useState(false);
  const canSelf = isOwner && a.gradedBy !== 'giao-vien' && essayState(a) !== 'bo-trong';
  const canTeach = teacher;
  const editable = canSelf || canTeach;
  const sum = Math.round(scores.reduce((x, y) => x + y, 0) * 100) / 100;

  async function save() {
    setBusy(true);
    try {
      if (canTeach) await api.gradeEssay(attempt.id, q.id, { scores, feedback });
      else await api.selfGradeRubric(attempt.id, q.id, scores);
      toast(canTeach ? 'Đã lưu điểm chính thức' : 'Đã lưu phần tự chấm (tham khảo)');
      onChange();
    } catch (e) { toast(errorText(e), 'error'); }
    finally { setBusy(false); }
  }

  return (
    <>
      <div className="q-stem content"><Blocks blocks={q.stem} /></div>
      <div className="essay-work">
        <strong>Bài làm {isOwner ? 'của em' : 'của học sinh'}</strong>
        {r.work.trim() ? <div className="work-text"><AnswerView value={r.work} /></div> : <p className="muted">(Không có lời giải)</p>}
        {q.finalAnswer && (
          <p className="small">Đáp số đã ghi ({<MathText text={q.finalAnswer.label} />}): <strong>{r.final.trim() || '(trống)'}</strong>{' '}
            {a.finalCheck === true && <span className="tag tag-ok">Khớp đáp số mẫu</span>}
            {a.finalCheck === false && <span className="tag tag-warn">Chưa khớp đáp số mẫu – giáo viên xem lại vì có thể có cách viết khác</span>}
          </p>
        )}
      </div>
      <div className="solution content"><strong>Lời giải mẫu</strong><Blocks blocks={q.solution} /><p className="small muted">Cách giải khác nhưng đúng vẫn được trọn điểm.</p></div>
      <div className="rubric">
        <strong>Hướng dẫn chấm</strong>
        <table className="data">
          <thead><tr><th>Ý chấm</th><th>Điểm tối đa</th><th>{a.gradedBy === 'giao-vien' ? 'Giáo viên chấm' : editable ? (canTeach ? 'Điểm chấm' : 'Em tự chấm') : 'Điểm'}</th></tr></thead>
          <tbody>
            {rubric.map((it, k) => (
              <tr key={k}>
                <td><MathText text={it.text} />{it.final && a.finalCheck !== null && a.finalCheck !== undefined && <span className="small muted"> · hệ thống gợi ý: {a.finalCheck ? 'đúng' : 'chưa khớp'}</span>}</td>
                <td>{fmtPoints(it.points)}</td>
                <td>
                  {editable ? (
                    <select aria-label={`Điểm ý ${k + 1}`} value={scores[k]} onChange={(e) => setScores(scores.map((x, j) => (j === k ? Number(e.target.value) : x)))}>
                      {Array.from({ length: Math.round(it.points * 4) + 1 }, (_, n) => n / 4).map((v) => <option key={v} value={v}>{fmtPoints(v)}</option>)}
                    </select>
                  ) : a.rubricScores ? fmtPoints(a.rubricScores[k] ?? 0) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><th>Cộng</th><th>{fmtPoints(a.max)}</th><th>{editable ? fmtPoints(sum) : a.gradedBy ? fmtPoints(a.earned) : '—'}</th></tr></tfoot>
        </table>
        {a.feedback && !canTeach && <p className="teacher-feedback"><strong>Nhận xét của giáo viên:</strong> {a.feedback}</p>}
        {canTeach && (
          <div className="field"><label htmlFor={`nx-${q.id}`}>Nhận xét cho học sinh (lỗi sai, điều cần chú ý)</label>
            <textarea id={`nx-${q.id}`} value={feedback} onChange={(e) => setFeedback(e.target.value)} maxLength={1000} rows={3} /></div>
        )}
        {editable && (
          <div className="btn-row">
            <button className="btn btn-sm" onClick={save} disabled={busy} aria-busy={busy}>{canTeach ? 'Lưu điểm (giáo viên)' : 'Lưu phần tự chấm'}</button>
            {canSelf && <span className="small muted">Tự chấm chỉ để em tham khảo; điểm giáo viên chấm (nếu có) là điểm được ghi nhận.</span>}
          </div>
        )}
      </div>
    </>
  );
}

/* =================== Danh sách trong thẻ Kiểm tra =================== */
export function QuickQuizList({ quizzes, lessons }: { quizzes: QuickQuiz[]; lessons: Lesson[] }) {
  const items = quizzes.filter((q) => q.status === 'published').map((q) => ({ q, l: lessons.find((l) => l.id === q.lessonId) })).filter((x) => x.l);
  if (!items.length) return <Empty title="Chưa có đề kiểm tra nhanh">Giáo viên đang duyệt đề kiểm tra nhanh cho các bài học.</Empty>;
  return (
    <ul className="quick-list">
      {items.map(({ q, l }) => (
        <li key={q.lessonId}>
          <IconClipboard size={20} />
          <span><strong>{l!.title}</strong><span className="small muted">4 câu · 2 trắc nghiệm, 2 tự luận · 10 điểm</span></span>
          <Link className="btn btn-secondary btn-sm" to={`/tu-hoc/${q.lessonId}?muc=kiem-tra-nhanh`}>Mở</Link>
        </li>
      ))}
    </ul>
  );
}
