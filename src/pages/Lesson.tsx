import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../data';
import { Blocks } from '../components/Blocks';
import { RichText } from '../components/MathText';
import { Empty, ErrorState, GuestNotice, Loading } from '../components/States';
import { useTutorContext } from '../components/Tutor';
import { CONFIDENCE_LABELS, EXPANSION_LABELS, type Confidence, type ExpansionCategory, type Lesson, type LessonProgress, type LessonSectionKey } from '../domain/types';
import { errorText, useAsync, useAuth, useTitle, useToast, useTrial } from '../lib/hooks';
import { gameInfo } from '../games/catalog';
import { TrialInvite } from '../components/TrialInvite';
import { TRIAL_LESSON_ID, TRIAL_PRACTICE_SET, recordTrialLesson } from '../lib/trial';
import { RobotTAssistant, type RobotMood } from '../components/RobotT';
import { QuickQuizSection } from './QuickQuiz';
import { LessonOpeningVideo } from '../components/LessonOpeningVideo';
import { studyDate } from '../domain/learning-journey';

const SECTIONS: { key: LessonSectionKey; label: string; optional?: boolean }[] = [
  { key: 'muc-tieu', label: 'Mục tiêu bài học' },
  { key: 'trong-tam', label: 'Kiến thức trọng tâm' },
  { key: 'vi-du', label: 'Ví dụ minh họa' },
  { key: 'mo-rong', label: 'Mở rộng kiến thức', optional: true },
  { key: 'tong-ket', label: 'Tổng kết bài học' },
  { key: 'tu-danh-gia', label: 'Tự đánh giá' },
  { key: 'kiem-tra-nhanh', label: 'Kiểm tra nhanh' },
];

/** Robot T hướng dẫn theo từng mục của bài học. */
const ROBOT_TIPS: Record<string, { mood: RobotMood; text: string }> = {
  'muc-tieu': { mood: 'huong-dan', text: 'Đọc yêu cầu cần đạt rồi viết mục tiêu của em cho buổi học này nhé.' },
  'trong-tam': { mood: 'huong-dan', text: 'Đọc chậm từng ý, chép công thức vào vở. Vướng chỗ nào thì bấm Hỏi Gia sư.' },
  'vi-du': { mood: 'suy-nghi', text: 'Em tự làm thử trước, rồi mới mở lời giải để so sánh.' },
  'mo-rong': { mood: 'dong-vien', text: 'Phần tự chọn – thử sức nếu em còn thời gian, không bắt buộc đâu.' },
  'tong-ket': { mood: 'huong-dan', text: 'Nhắc lại các ý chính bằng lời của em trước khi đọc tổng kết.' },
  'tu-danh-gia': { mood: 'chuc-mung', text: 'Sắp xong rồi! Em thấy mình hiểu bài đến đâu?' },
  'kiem-tra-nhanh': { mood: 'dong-vien', text: 'Bốn câu ngắn để em tự kiểm tra – cứ bình tĩnh làm, không tính giờ đâu.' },
};

export function LessonPage() {
  const { lessonId = '' } = useParams();
  const { user } = useAuth();
  const data = useAsync(async () => {
    const [lesson, progress, quiz] = await Promise.all([
      api.getLesson(lessonId),
      user ? api.getMyProgress(lessonId) : Promise.resolve(null),
      api.listAssessments().then((as) => as.find((a) => a.lessonId === lessonId) ?? null),
    ]);
    const nQuestions = (await api.listQuestions({ lessonId })).length;
    return { lesson, progress, quiz, nQuestions };
  }, [lessonId, user?.id]);
  useTitle(data.data?.lesson?.title ?? 'Bài học');
  useTutorContext(data.data?.lesson ? { lesson: data.data.lesson } : null);

  if (data.loading) return <Loading label="Đang mở bài học…" />;
  if (data.error) return <ErrorState error={data.error} onRetry={data.reload} />;
  if (!data.data?.lesson)
    return (
      <div className="page page-narrow">
        <Empty title="Không tìm thấy bài học" action={<Link className="btn" to="/tu-hoc">Về danh sách bài</Link>}>Bài có thể đã được giáo viên ẩn.</Empty>
      </div>
    );
  return <LessonView key={lessonId} lesson={data.data.lesson} initial={data.data.progress} quizId={data.data.quiz?.id ?? null} nQuestions={data.data.nQuestions} />;
}

function LessonView({ lesson, initial, quizId, nQuestions }: { lesson: Lesson; initial: LessonProgress | null; quizId: string | null; nQuestions: number }) {
  const { user } = useAuth();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [progress, setProgress] = useState<LessonProgress | null>(initial);
  const trial = useTrial();
  const guestLesson = !user && trial.lesson?.lessonId === lesson.id ? trial.lesson : null;
  const current = SECTIONS.find((s) => s.key === params.get('muc'))?.key
    ?? SECTIONS.find((s) => s.key === (initial?.lastSection ?? guestLesson?.lastSection))?.key ?? 'muc-tieu';
  const idx = SECTIONS.findIndex((s) => s.key === current);
  const topRef = useRef<HTMLDivElement>(null);
  const reviewed = useRef(false);

  const parts = useMemo(() => ({
    core: lesson.parts.filter((p) => p.kind === 'core'),
    example: lesson.parts.filter((p) => p.kind === 'example'),
    summary: lesson.parts.filter((p) => p.kind === 'summary'),
  }), [lesson]);

  // Ghi nhận mục đã xem và vị trí đang học.
  useEffect(() => {
    if (!user) {
      // Khách học thử: ghi tiến độ trên thiết bị (không có thông tin cá nhân).
      recordTrialLesson(lesson.id, { section: current });
      return;
    }
    const viewed = new Set(progress?.viewedSections ?? []);
    const isReview = !reviewed.current && (progress?.status === 'completed' || progress?.status === 'needs_review');
    reviewed.current = true;
    if (viewed.has(current) && progress?.lastSection === current && !isReview && studyDate(progress.lastOpenedAt) === studyDate()) return;
    viewed.add(current);
    api.saveMyProgress(lesson.id, { viewedSections: [...viewed], lastSection: current, ...(isReview ? { reviewCount: (progress?.reviewCount ?? 0) + 1 } : {}) })
      .then(setProgress)
      .catch((e) => toast(errorText(e), 'error'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, user?.id]);

  const go = (key: LessonSectionKey) => {
    setParams({ muc: key }, { replace: false });
    topRef.current?.scrollIntoView({ block: 'start' });
    topRef.current?.focus({ preventScroll: true });
  };

  const viewed = new Set(user ? progress?.viewedSections ?? [] : guestLesson?.viewed ?? []);

  return (
    <div className="page lesson-page">
      <div className="lesson-head">
        <Link to="/tu-hoc" className="small">← Danh sách bài</Link>
        <p className="lesson-kicker">{lesson.kicker}</p>
        <h1>{lesson.title}</h1>
        {lesson.status !== 'published' && <span className="tag tag-warn">Học sinh chưa thấy bài này ({lesson.status === 'draft' ? 'bản nháp' : 'đang ẩn'})</span>}
      </div>
      {!user && <GuestNotice what="tiến độ và tự đánh giá" savedLocally={lesson.id === TRIAL_LESSON_ID} />}
      <div className="lesson-layout">
        <nav className="lesson-steps" aria-label="Các mục của bài học">
          <ol>
            {SECTIONS.map((s, i) => (
              <li key={s.key}>
                <button className={s.key === current ? 'current' : viewed.has(s.key) ? 'seen' : ''} aria-label={`${s.label}${viewed.has(s.key) ? ' (đã xem)' : ''}`} aria-current={s.key === current ? 'step' : undefined} onClick={() => go(s.key)}>
                  <span className="step-n" aria-hidden="true">{viewed.has(s.key) && s.key !== current ? '✓' : i + 1}</span>
                  <span>{s.label}{s.optional && <em className="opt"> · tự chọn</em>}</span>
                  {viewed.has(s.key) && <span className="sr-only">(đã xem)</span>}
                </button>
              </li>
            ))}
          </ol>
          <RobotTAssistant size="sm" still mood={ROBOT_TIPS[current].mood} className="lesson-robot">{ROBOT_TIPS[current].text}</RobotTAssistant>
        </nav>
        <article className="lesson-body" ref={topRef} tabIndex={-1} aria-labelledby="section-title">
          <h2 id="section-title" className="section-title">
            <span className="section-n">{idx + 1}</span> {SECTIONS[idx].label}
            {SECTIONS[idx].optional && <span className="tag tag-violet">Mở rộng · tự chọn</span>}
          </h2>
          <div className="content">
            {current === 'muc-tieu' && <>
              <LessonOpeningVideo lessonId={lesson.id} title={lesson.title} />
              <Objectives lesson={lesson} progress={progress} onSaved={setProgress} />
            </>}
            {current === 'trong-tam' && <PartsView parts={parts.core} empty="Bài này chưa có kiến thức trọng tâm." />}
            {current === 'vi-du' && (
              <PartsView parts={parts.example} hideSolutions empty={lesson.kind === 'review' ? 'Bài ôn tập không có mục ví dụ riêng. Em chuyển sang Luyện tập để làm các bài tập của chương.' : 'Giáo viên chưa thêm ví dụ minh họa cho bài này.'} />
            )}
            {current === 'mo-rong' && <Expansion lesson={lesson} />}
            {current === 'tong-ket' && <PartsView parts={parts.summary} empty="Bài này chưa có phần tổng kết." />}
            {current === 'kiem-tra-nhanh' && (lesson.kind === 'review'
              ? <p className="muted">Bài ôn tập dùng bộ luyện tập của chương. Kiểm tra nhanh có ở cuối mỗi bài học.</p>
              : <QuickQuizSection lesson={lesson} />)}
            {current === 'tu-danh-gia' && <SelfAssess lesson={lesson} progress={progress} onSaved={setProgress} quizId={quizId} nQuestions={nQuestions} />}
          </div>
          <div className="lesson-nav">
            {idx > 0 ? <button className="btn btn-secondary" onClick={() => go(SECTIONS[idx - 1].key)}>← {SECTIONS[idx - 1].label}</button> : <span />}
            {idx < SECTIONS.length - 1 && <button className="btn" onClick={() => go(SECTIONS[idx + 1].key)}>{SECTIONS[idx + 1].label} →</button>}
          </div>
        </article>
      </div>
    </div>
  );
}

function PartsView({ parts, empty, hideSolutions }: { parts: Lesson['parts']; empty: string; hideSolutions?: boolean }) {
  if (!parts.length) return <p className="muted">{empty}</p>;
  return (
    <>
      {parts.map((p, i) => (
        <section key={i} className="lesson-part">
          {p.title && <h3>{p.title}</h3>}
          <Blocks blocks={p.blocks} opts={{ hideSolutions }} />
        </section>
      ))}
    </>
  );
}

function Objectives({ lesson, progress, onSaved }: { lesson: Lesson; progress: LessonProgress | null; onSaved: (p: LessonProgress) => void }) {
  const { user } = useAuth();
  const toast = useToast();
  const [goal, setGoal] = useState(progress?.personalGoal ?? '');
  const [busy, setBusy] = useState(false);
  return (
    <>
      <h3>Yêu cầu cần đạt</h3>
      {lesson.objectives.trim() ? <RichText source={lesson.objectives} /> : <p className="muted">Giáo viên chưa nhập mục tiêu cho bài này.</p>}
      {lesson.chips.length > 0 && (
        <>
          <h3>Nội dung chính của bài</h3>
          <div className="chips">{lesson.chips.map((c) => <span key={c} className="tag">{c}</span>)}</div>
        </>
      )}
      <h3 style={{ marginTop: 20 }}>Mục tiêu của em</h3>
      <p className="small muted">Em muốn làm được điều gì sau bài này? Viết cụ thể để cuối bài em tự kiểm tra. Ví dụ: “Em viết được một tập hợp bằng hai cách”.</p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          try { onSaved(await api.saveMyProgress(lesson.id, { personalGoal: goal.trim().slice(0, 300) })); toast('Đã lưu mục tiêu của em'); }
          catch (err) { toast(errorText(err), 'error'); }
          finally { setBusy(false); }
        }}
      >
        <label className="sr-only" htmlFor="personal-goal">Mục tiêu của em</label>
        <textarea id="personal-goal" value={goal} onChange={(e) => setGoal(e.target.value)} maxLength={300} disabled={!user} placeholder={user ? '' : 'Đăng nhập để lưu mục tiêu'} />
        {user && <button className="btn btn-secondary" disabled={busy || goal.trim() === (progress?.personalGoal ?? '')} style={{ marginTop: 8 }}>Lưu mục tiêu</button>}
      </form>
    </>
  );
}

function Expansion({ lesson }: { lesson: Lesson }) {
  const cats = Object.keys(EXPANSION_LABELS) as ExpansionCategory[];
  const present = cats.filter((c) => lesson.expansion.some((e) => e.category === c));
  const [tab, setTab] = useState<ExpansionCategory | null>(present[0] ?? null);
  if (!lesson.expansionEnabled) return <p className="muted">Giáo viên chưa mở phần mở rộng cho bài này.</p>;
  return (
    <>
      <p className="small muted">Phần này không bắt buộc. Em không xem vẫn hoàn thành được bài học; nếu thích thử thách, em hãy khám phá nhé.</p>
      {!present.length ? (
        <p className="muted">Giáo viên chưa thêm nội dung mở rộng cho bài này. Các nhóm sẽ có: {cats.map((c) => EXPANSION_LABELS[c]).join('; ')}.</p>
      ) : (
        <>
          <div className="tabs" role="tablist" aria-label="Nhóm mở rộng">
            {present.map((c) => (
              <button key={c} role="tab" aria-selected={tab === c} onClick={() => setTab(c)}>{EXPANSION_LABELS[c]}</button>
            ))}
          </div>
          <div role="tabpanel">
            {lesson.expansion.filter((e) => e.category === tab).map((e) => (
              <section key={e.id} className="blk-card" style={{ marginBottom: 12 }}>
                <header className="blk-card-head"><span className="kicker">{EXPANSION_LABELS[e.category]}</span><h4>{e.title}</h4></header>
                <RichText source={e.body} />
              </section>
            ))}
          </div>
        </>
      )}
    </>
  );
}

function SelfAssess({ lesson, progress, onSaved, quizId, nQuestions }: { lesson: Lesson; progress: LessonProgress | null; onSaved: (p: LessonProgress) => void; quizId: string | null; nQuestions: number }) {
  const { user } = useAuth();
  const trial = useTrial();
  const guestLesson = !user && trial.lesson?.lessonId === lesson.id ? trial.lesson : null;
  const toast = useToast();
  const nav = useNavigate();
  const [rating, setRating] = useState<Confidence | null>(progress?.selfRating ?? guestLesson?.selfRating ?? null);
  const [note, setNote] = useState(progress?.note ?? '');
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(!!(progress?.selfRating ?? guestLesson?.selfRating));
  const missing = (['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'] as LessonSectionKey[]).filter((s) => !progress?.viewedSections.includes(s));

  function saveGuest() {
    if (!rating) return;
    recordTrialLesson(lesson.id, { selfRating: rating });
    setSaved(true);
    toast(lesson.id === TRIAL_LESSON_ID ? 'Đã ghi tự đánh giá học thử trên thiết bị này' : 'Em đã tự đánh giá. Đăng nhập để lưu kết quả của bài này nhé.');
  }

  async function save() {
    if (!rating) return;
    setBusy(true);
    try {
      const p = await api.saveMyProgress(lesson.id, { selfRating: rating, note: note.trim().slice(0, 1000) });
      onSaved(p);
      setSaved(true);
      toast(p.status === 'completed' ? 'Em đã hoàn thành bài học!' : 'Đã lưu tự đánh giá');
      if (rating === 'can-ho-tro' && note.trim() && user?.classId) {
        try {
          await api.sendTeacherMessage({ kind: 'cau-hoi', text: note.trim(), lessonId: lesson.id, questionId: null });
          toast('Đã gửi câu hỏi tới giáo viên của lớp.');
        } catch (error) {
          toast(`Đã lưu tự đánh giá, nhưng chưa gửi được câu hỏi. ${errorText(error)}`, 'error');
        }
      }
    } catch (e) {
      toast(errorText(e), 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {progress?.personalGoal && (
        <div className="alert alert-info"><strong>Mục tiêu em đặt ở đầu bài:</strong> {progress.personalGoal}<br />Em đã đạt được chưa?</div>
      )}
      <fieldset className="rating">
        <legend>Sau bài học này, em thấy mình:</legend>
        {(Object.keys(CONFIDENCE_LABELS) as Confidence[]).map((c) => (
          <label key={c} className={`rating-opt ${rating === c ? 'on' : ''}`}>
            <input type="radio" name="rating" checked={rating === c} onChange={() => { setRating(c); setSaved(false); }} />
            <span className="rating-t">{CONFIDENCE_LABELS[c]}</span>
            <span className="rating-d">{c === 'da-hieu' ? 'Em làm được bài tập cơ bản của bài.' : c === 'can-luyen' ? 'Em hiểu nhưng còn hay nhầm.' : 'Có chỗ em chưa hiểu, cần thầy cô giúp.'}</span>
          </label>
        ))}
      </fieldset>
      <div className="field">
        <label htmlFor="note">Câu hỏi còn vướng hoặc ghi chú của em</label>
        {rating === 'can-ho-tro' && user && <span className="hint">{user.classId
          ? 'Nếu em ghi câu hỏi ở đây, câu hỏi sẽ được gửi tới giáo viên của lớp.'
          : <>Ghi chú vẫn được lưu. <Link to="/tham-gia-lop">Tham gia lớp học</Link> để gửi câu hỏi tới giáo viên.</>}</span>}
        <textarea id="note" value={note} onChange={(e) => { setNote(e.target.value); setSaved(false); }} maxLength={1000} disabled={!user} />
      </div>
      {user ? (
        <button className="btn" onClick={save} disabled={!rating || busy}>{busy ? 'Đang lưu…' : 'Lưu tự đánh giá'}</button>
      ) : (
        <>
          <button className="btn" onClick={saveGuest} disabled={!rating}>{lesson.id === TRIAL_LESSON_ID ? 'Lưu tự đánh giá (học thử)' : 'Xác nhận tự đánh giá'}</button>
          <p className="small muted" style={{ marginTop: 8 }}>{lesson.id === TRIAL_LESSON_ID ? 'Khi học thử, tự đánh giá chỉ lưu trên thiết bị này.' : 'Đăng nhập để lưu tự đánh giá cho bài này.'} Ô ghi chú và câu hỏi gửi giáo viên dùng được sau khi tham gia lớp.</p>
        </>
      )}
      {!user && saved && lesson.id === TRIAL_LESSON_ID && <TrialInvite />}
      {user && missing.length > 0 && rating && (
        <p className="small muted" style={{ marginTop: 8 }}>Để hoàn thành bài, em cần xem thêm: {missing.map((m) => SECTIONS.find((s) => s.key === m)!.label).join(', ')}.</p>
      )}
      {(saved || !user) && (
        <div className="next-steps">
          <h3>Bước tiếp theo</h3>
          <div className="btn-row">
            {!user && lesson.id === TRIAL_LESSON_ID ? (
              <Link className="btn" to={`/luyen-tap/lam?bo=${TRIAL_PRACTICE_SET}`}>Tiếp: Thử sức cùng bài tập</Link>
            ) : (
              <button className="btn" onClick={() => nav(`/luyen-tap/lam?bai=${lesson.id}`)} disabled={!nQuestions && lesson.kind !== 'review'}>
                Chuyển sang Luyện tập
              </button>
            )}
            {lesson.kind !== 'review' && <Link className="btn btn-secondary" to={`/tu-hoc/${lesson.id}?muc=kiem-tra-nhanh`}>Kiểm tra nhanh – Em đã hiểu bài chưa?</Link>}
            {quizId && !quizId.startsWith('kn-') && user && <Link className="btn btn-ghost" to={`/kiem-tra/${quizId}`}>Làm kiểm tra ngắn</Link>}
            {nQuestions >= 3 && <Link className="btn btn-secondary" to={`/tro-choi/ruong-bi-mat?bai=${lesson.id}`}>Chơi củng cố</Link>}
            {user && <Link className="btn btn-ghost" to={`/ho-so?tab=nhat-ky&bai=${lesson.id}`}>Viết nhật ký tự học</Link>}
          </div>
          {lesson.kind !== 'review' && <LessonGameLinks lessonId={lesson.id} />}
          {!nQuestions && lesson.kind !== 'review' && (
            <p className="small muted">Bài này chưa có câu hỏi luyện tập riêng. Em có thể luyện theo chương trong mục <Link to="/luyen-tap">Luyện tập</Link>.</p>
          )}
        </div>
      )}
    </>
  );
}

/** Trò chơi thầy cô chọn cho bài này (TMath Game World) – câu hỏi chỉ lấy trong bài. */
function LessonGameLinks({ lessonId }: { lessonId: string }) {
  const data = useAsync(() => api.getGameSettings(), []);
  const ids = (data.data?.lessonGames[lessonId] ?? []).filter((g) => g !== 'ruong-bi-mat');
  if (!ids.length) return null;
  return (
    <p className="small" style={{ marginTop: 10 }}>
      Trò chơi củng cố bài này:{' '}
      {ids.map((g, i) => { const info = gameInfo(g); return info ? <span key={g}>{i > 0 && ' · '}<Link to={`${info.route}?bai=${lessonId}`}>{info.title}</Link></span> : null; })}
    </p>
  );
}
