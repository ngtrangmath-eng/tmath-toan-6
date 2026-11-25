// Gia sư TMath – CHẾ ĐỘ MÔ PHỎNG.
// Trả lời theo kịch bản sư phạm và tra cứu trong học liệu của giáo viên; KHÔNG gọi mô hình AI.
// Khi nối AI thật, chỉ thay hàm `reply` bằng lời gọi POST /api/tutor/chat ở máy chủ (khóa API giữ ở máy chủ).
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../data';
import type { Lesson, Question } from '../domain/types';
import { errorText, useAuth } from '../lib/hooks';
import { consumeTutorQuota, tutorRemaining, TUTOR_DAILY_LIMIT } from '../lib/trial';
import { Blocks, blocksToPlain } from './Blocks';
import { MathText } from './MathText';
import { RobotTHead } from './RobotT';

export interface TutorContextValue {
  lesson?: Lesson | null;
  question?: Question | null;
  answered?: boolean;
  /** Đang làm bài kiểm tra: gia sư tạm khóa để không lộ đáp án. */
  locked?: boolean;
}

const Ctx = createContext<{ value: TutorContextValue | null; set: (v: TutorContextValue | null) => void }>({ value: null, set: () => {} });

export function TutorProvider({ children }: { children: ReactNode }) {
  const [value, set] = useState<TutorContextValue | null>(null);
  return <Ctx.Provider value={{ value, set }}>{children}</Ctx.Provider>;
}

/** Trang gọi hook này để bật nút "Hỏi Gia sư" với ngữ cảnh của mình. */
export function useTutorContext(v: TutorContextValue | null) {
  const { set } = useContext(Ctx);
  const key = JSON.stringify([v?.lesson?.id, v?.question?.id, v?.answered, v?.locked]);
  const ref = useRef(v);
  ref.current = v;
  useEffect(() => {
    set(ref.current);
    return () => set(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, set]);
}

interface Msg { from: 'tutor' | 'me'; body: ReactNode }

const STOP = new Set(['là', 'và', 'của', 'cho', 'em', 'các', 'một', 'những', 'có', 'không', 'được', 'thì', 'với', 'này', 'gì', 'sao', 'nào', 'như', 'thế', 'ạ', 'hiểu', 'chưa', 'bài', 'cách', 'làm']);
const words = (s: string) => s.normalize('NFC').toLowerCase().replace(/[$\\{}()^_.,;:!?“”"'*]/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));

function searchLesson(lesson: Lesson, query: string): string[] {
  const q = new Set(words(query));
  if (!q.size) return [];
  const lines = lesson.parts.flatMap((p) => blocksToPlain(p.blocks).split('\n')).filter((l) => l.trim().length > 12);
  return lines
    .map((l) => ({ l, s: words(l).filter((w) => q.has(w)).length }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 3)
    .map((x) => x.l);
}

export function TutorLauncher() {
  const { value } = useContext(Ctx);
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!value) setOpen(false); }, [value]);
  if (!value) return null;
  return (
    <>
      {!open && (
        <button className="tutor-fab" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <RobotTHead size={40} /> Hỏi Gia sư
        </button>
      )}
      {open && <TutorPanel ctx={value} onClose={() => setOpen(false)} />}
    </>
  );
}

function TutorPanel({ ctx, onClose }: { ctx: TutorContextValue; onClose: () => void }) {
  const { user } = useAuth();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [exampleIdx, setExampleIdx] = useState(0);
  const [pendingTeacher, setPendingTeacher] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lesson = ctx.lesson ?? null;
  const q = ctx.question ?? null;

  const say = useCallback((body: ReactNode, from: Msg['from'] = 'tutor') => setMsgs((m) => [...m, { from, body }]), []);
  const [left, setLeft] = useState(() => tutorRemaining());
  /** Khách học thử: giới hạn số lượt hỏi mỗi ngày (tránh lạm dụng; khi có AI thật, máy chủ cũng giới hạn). */
  const spend = (): boolean => {
    if (user) return true;
    const r = consumeTutorQuota();
    if (r < 0) {
      setLeft(0);
      say(<>Em đã dùng hết {TUTOR_DAILY_LIMIT} lượt hỏi thử hôm nay. <Link to="/dang-ky?tu=hoc-thu">Tham gia lớp</Link> để hỏi tiếp, hoặc quay lại vào ngày mai nhé.</>);
      return false;
    }
    setLeft(r);
    return true;
  };
  const log = (mode: Parameters<typeof api.logTutorEvent>[0]['mode'], level = 0) =>
    void api.logTutorEvent({ lessonId: lesson?.id ?? q?.lessonId ?? null, questionId: q?.id ?? null, mode, hintLevel: level }).catch(() => {});

  useEffect(() => {
    if (ctx.locked) return;
    say(
      q ? (
        <>Chào em! Mình cùng xem câu này nhé. Em đã thử làm đến đâu rồi? Em có thể bấm <strong>Gợi ý</strong> để nhận từng bước nhỏ.</>
      ) : (
        <>Chào em! Em đang học bài <strong>{lesson?.title}</strong>. Em vướng ở chỗ nào? Em gõ vài chữ (ví dụ: “kí hiệu thuộc”) hoặc chọn một nút bên dưới.</>
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight }); }, [msgs]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const summaryBlocks = lesson?.parts.filter((p) => p.kind === 'summary').flatMap((p) => p.blocks) ?? [];
  const exampleCards = (lesson?.parts.filter((p) => p.kind === 'example').flatMap((p) => p.blocks) ?? []).flatMap((b) => (b.t === 'grid' ? b.children : [b])).filter((b) => b.t === 'card');

  function explain() {
    if (!spend()) return;
    say('Em chưa hiểu bài', 'me');
    log('explain');
    if (summaryBlocks.length) {
      say(<><p>Mình cùng nhìn lại những ý chính của bài nhé:</p><Blocks blocks={summaryBlocks} /><p>Ý nào em thấy khó nhất? Em gõ lại ý đó để mình tìm phần giải thích trong bài.</p></>);
    } else {
      say('Bài này chưa có phần tổng kết. Em gõ điều em chưa hiểu để mình tìm trong bài nhé.');
    }
  }

  function example() {
    if (!spend()) return;
    say('Cho em một ví dụ', 'me');
    log('explain');
    if (!exampleCards.length) return say('Bài này chưa có ví dụ minh họa. Em có thể gửi câu hỏi cho giáo viên.');
    const card = exampleCards[exampleIdx % exampleCards.length];
    setExampleIdx((i) => i + 1);
    say(<><p>Em thử tự làm ví dụ này trước, rồi mới mở lời giải:</p><Blocks blocks={[card]} opts={{ hideSolutions: true }} /></>);
  }

  function hint() {
    if (!q) return;
    if (!spend()) return;
    const level = hintLevel + 1;
    setHintLevel(level);
    say(`Gợi ý ${Math.min(level, 3)}`, 'me');
    log('hint', level);
    if (level === 1) {
      say('Em đọc lại đề và tự trả lời: Đề cho biết những gì? Đề hỏi gì? Em gạch chân các số và kí hiệu quan trọng nhé.');
    } else if (level === 2) {
      if (q.hints.length) say(<MathText text={q.hints[0]} />);
      else {
        const related = q.lessonId ? <Link to={`/tu-hoc/${q.lessonId}?muc=trong-tam`}>Kiến thức trọng tâm của bài liên quan</Link> : 'phần Kiến thức trọng tâm';
        say(<>Câu này dùng kiến thức trong {related}. Em xem lại quy tắc ở đó rồi áp dụng từng bước vào đề nhé.</>);
      }
    } else if (!ctx.answered) {
      say(q.hints[1] ? <MathText text={q.hints[1]} /> : 'Em hãy thử trả lời trước nhé. Sau khi em bấm “Kiểm tra”, mình sẽ cùng xem lời giải từng bước. Sai cũng không sao, mình học từ lỗi sai!');
      setHintLevel(2);
    } else {
      say(<><p>Đây là lời giải. Em so sánh với cách làm của em, tìm bước khác nhau nhé:</p><Blocks blocks={q.solution} /></>);
    }
  }

  function ask() {
    const t = text.trim();
    if (!t) return;
    if (!spend()) return;
    setText('');
    say(t, 'me');
    log('explain');
    const hits = lesson ? searchLesson(lesson, t) : [];
    if (hits.length) {
      say(<><p>Trong bài có phần này liên quan đến câu hỏi của em:</p>{hits.map((h, i) => <p key={i} className="tutor-quote"><MathText text={h} /></p>)}<p>Em đọc lại và thử giải thích bằng lời của em. Nếu vẫn chưa rõ, em có thể gửi câu hỏi cho giáo viên.</p></>);
    } else {
      say('Mình chưa tìm thấy nội dung phù hợp trong bài này. Em có muốn gửi câu hỏi cho giáo viên không?');
    }
    setPendingTeacher(t);
  }

  async function sendTeacher(kind: 'cau-hoi' | 'bao-loi', content: string) {
    if (!user) return say(<>Em cần <Link to="/dang-nhap">đăng nhập</Link> để gửi tin cho giáo viên.</>);
    try {
      await api.sendTeacherMessage({ kind, text: content, lessonId: lesson?.id ?? q?.lessonId ?? null, questionId: q?.id ?? null });
      log('ask-teacher');
      say(kind === 'bao-loi' ? 'Cảm ơn em! Giáo viên sẽ xem lại nội dung này.' : 'Đã gửi câu hỏi cho giáo viên. Thầy/cô sẽ trả lời em trên lớp hoặc trong thông báo.');
      setPendingTeacher(null);
    } catch (e) {
      say(errorText(e));
    }
  }

  /** Giải thích: với câu hỏi – kiến thức liên quan (chưa trả lời) hoặc lời giải (đã trả lời); với bài học – ý chính. */
  function explainAny() {
    if (!q) return explain();
    if (!spend()) return;
    say('Giải thích giúp em', 'me');
    log('explain');
    if (ctx.answered) {
      say(<><p>Mình cùng xem lời giải từng bước. Em tìm bước nào khác với cách em làm nhé:</p><Blocks blocks={q.solution} /></>);
    } else if (q.hints.length) {
      say(<><p>Câu này cần nhớ điều sau:</p><MathText text={q.hints[0]} /><p>Em thử áp dụng vào đề trước, sau khi trả lời mình sẽ cùng xem lời giải.</p></>);
    } else if (summaryBlocks.length) {
      say(<><p>Đây là những ý chính của bài liên quan:</p><Blocks blocks={summaryBlocks} /></>);
    } else {
      say('Em xem lại phần Kiến thức trọng tâm của bài, rồi thử làm từng bước nhỏ nhé.');
    }
  }

  /** Thử lại: bắt đầu lại từ gợi ý đầu tiên. */
  function retry() {
    say('Em muốn thử lại', 'me');
    log('reflect');
    setHintLevel(0);
    say(q ? 'Được nhé! Mình làm lại từ đầu: em đọc lại đề, gạch chân dữ kiện và điều đề hỏi, rồi tự làm. Cần thì bấm Gợi ý 1.' : 'Được nhé! Em đọc lại phần đang học thật chậm, rồi thử tự giải thích bằng lời của em.');
  }

  function reflect(r: string) {
    say(r, 'me');
    log('reflect');
    say(r === 'Em đã hiểu' ? 'Tuyệt! Em thử làm một câu luyện tập để kiểm tra lại nhé.' : 'Không sao cả. Em ghi điều còn vướng vào nhật ký tự học, hoặc gửi câu hỏi cho giáo viên.');
  }

  return (
    <div className="tutor-panel" role="dialog" aria-modal="false" aria-labelledby="tutor-title">
      <header className="tutor-head">
        <RobotTHead size={52} alt="Robot T" />
        <div style={{ flex: 1 }}>
          <h2 id="tutor-title">Gia sư Robot T</h2>
          <span className="tag tag-warn">Hướng dẫn theo kịch bản – chưa kết nối AI</span>
          {!user && <span className="small muted" style={{ display: 'block', marginTop: 4 }}>Học thử: còn {left}/{TUTOR_DAILY_LIMIT} lượt hỏi hôm nay</span>}
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Đóng Gia sư">Đóng</button>
      </header>
      {ctx.locked ? (
        <div className="tutor-body">
          <p>Em đang làm bài kiểm tra nên Gia sư tạm nghỉ để em tự làm bài. Sau khi nộp bài, em có thể hỏi lại từng câu trong trang kết quả.</p>
        </div>
      ) : (
        <>
          <div className="tutor-body" ref={listRef} aria-live="polite">
            <p className="small muted">Gia sư trả lời theo kịch bản và tra cứu học liệu của giáo viên, chưa phải trí tuệ nhân tạo thật.</p>
            {msgs.map((m, i) => <div key={i} className={`tutor-msg ${m.from}`}>{m.body}</div>)}
            {pendingTeacher && (
              <div className="btn-row">
                <button className="btn btn-secondary btn-sm" onClick={() => void sendTeacher('cau-hoi', pendingTeacher)}>Gửi câu hỏi cho giáo viên</button>
              </div>
            )}
          </div>
          <div className="tutor-actions">
            {q && <button className="btn btn-secondary btn-sm" onClick={hint}>Gợi ý {Math.min(hintLevel + 1, 3)}</button>}
            {(lesson || q) && <button className="btn btn-secondary btn-sm" onClick={explainAny}>Giải thích</button>}
            <button className="btn btn-secondary btn-sm" onClick={retry}>Thử lại</button>
            <button className="btn btn-secondary btn-sm" onClick={() => reflect('Em đã hiểu')}>Em đã hiểu</button>
            {lesson && <button className="btn btn-ghost btn-sm" onClick={example}>Cho em ví dụ</button>}
            <button className="btn btn-ghost btn-sm" onClick={() => reflect('Em vẫn còn vướng')}>Em vẫn còn vướng</button>
          </div>
          <form className="tutor-input" onSubmit={(e) => { e.preventDefault(); ask(); }}>
            <label className="sr-only" htmlFor="tutor-text">Câu hỏi cho Gia sư</label>
            <input id="tutor-text" type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Em chưa hiểu điều gì?" maxLength={300} />
            <button className="btn btn-sm" type="submit" disabled={!text.trim()}>Hỏi</button>
          </form>
          <button className="tutor-report" onClick={() => void sendTeacher('bao-loi', `Báo nội dung chưa đúng (${q ? 'câu ' + q.id : 'bài ' + (lesson?.title ?? '')})`)}>
            Báo nội dung chưa đúng
          </button>
        </>
      )}
    </div>
  );
}
