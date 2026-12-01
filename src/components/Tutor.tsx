import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../data';
import type { Lesson, Question } from '../domain/types';
import { gradeAnswer, isShortAnswerCorrect } from '../domain/grading';
import { errorText, useAuth } from '../lib/hooks';
import { Blocks } from './Blocks';
import { RobotTHead } from './RobotT';
import { TutorText } from './TutorText';
import { buildTutorKnowledge, lessonForContext, plainBlocks, retrieveKnowledge, studioForLesson, TUTOR_MODES, type TutorKnowledge, type TutorMode } from '../tutor/knowledge';
import { askTutor, loadTutorKnowledge, readTutorHistory, saveTutorHistory, tutorStatus, type TutorMessage } from '../tutor/client';
import { GENERATORS } from '../games/engine/generators';
import { makeRng } from '../games/engine/rng';
import { Figure as GameFigure } from '../games/ui/Figure';
import { calculate } from '../tutor/calculator';

export interface TutorContextValue { lesson?: Lesson | null; question?: Question | null; answered?: boolean; locked?: boolean; studentWork?: string; }
const Ctx = createContext<{ value: TutorContextValue | null; set: (v: TutorContextValue | null) => void }>({ value: null, set: () => {} });
export function TutorProvider({ children }: { children: ReactNode }) {
  const [value, set] = useState<TutorContextValue | null>(null);
  return <Ctx.Provider value={{ value, set }}>{children}</Ctx.Provider>;
}
export function useTutorContext(value: TutorContextValue | null) {
  const { set } = useContext(Ctx);
  const key = JSON.stringify([value?.lesson?.id, value?.question?.id, value?.answered, value?.locked, value?.studentWork]);
  const ref = useRef(value); ref.current = value;
  useEffect(() => { set(ref.current); return () => set(null); }, [key, set]);
}
export function TutorLauncher() {
  const { value } = useContext(Ctx);
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location.pathname, user?.id]);
  if (location.pathname === '/gia-su') return null;
  return <>{!open ? <button className="tutor-fab" onClick={() => setOpen(true)} aria-haspopup="dialog"><RobotTHead size={40} /> Hỏi Robot T</button>
    : <TutorPanel key={`${user?.id ?? 'guest'}:${value?.lesson?.id ?? ''}:${value?.question?.id ?? ''}`} ctx={value ?? {}} onClose={() => setOpen(false)} />}</>;
}

export function TutorPanel({ ctx, onClose, workspace = false }: { ctx: TutorContextValue; onClose?: () => void; workspace?: boolean }) {
  const { user } = useAuth();
  const [kb, setKb] = useState<TutorKnowledge | null>(null);
  const [loadError, setLoadError] = useState('');
  const [lessonId, setLessonId] = useState(ctx.lesson?.id ?? ctx.question?.lessonId ?? '');
  const contextId = ctx.question?.id ?? ctx.lesson?.id ?? '';
  const scope = `${user?.id ?? 'guest'}:${lessonId}:${contextId}`;
  const [messages, setMessages] = useState<TutorMessage[]>(() => readTutorHistory(scope));
  const [hydratedScope, setHydratedScope] = useState(scope);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [expanded, setExpanded] = useState(workspace);
  const [mode, setMode] = useState<TutorMode>('ask');
  const [connection, setConnection] = useState<'knowledge' | 'ready' | 'connected'>('knowledge');
  const [notice, setNotice] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [speaking, setSpeaking] = useState<number | null>(null);
  const [copied, setCopied] = useState<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const generation = useRef(0);
  const lesson = kb ? lessonForContext(kb, kb.curriculum.lessons.find(l => l.id === lessonId), ctx.question) : ctx.lesson ?? null;
  const question = ctx.question?.lessonId === lessonId ? ctx.question : null;
  const chapter = kb?.curriculum.chapters.find(c => c.id === lesson?.chapterId);
  const lab = studioForLesson(lesson);
  const log = (event: 'explain' | 'hint' | 'check' | 'reflect' | 'ask-teacher') => {
    if (user) void api.logTutorEvent({ lessonId: lesson?.id ?? null, questionId: question?.id ?? null, mode: event, hintLevel }).catch(() => {});
  };
  async function load() {
    setLoadError('');
    try { setKb(await loadTutorKnowledge()); }
    catch (error) {
      setLoadError(errorText(error));
      if (ctx.lesson) setKb(buildTutorKnowledge({ subject: 'Toán', grade: 6, book: 'Kết nối tri thức', semesters: [], chapters: [], lessons: [ctx.lesson] }, question ? [question] : []));
    }
  }
  useEffect(() => {
    if (ctx.locked) return;
    void load();
    const controller = new AbortController();
    void tutorStatus(controller.signal).then(status => { if (!controller.signal.aborted) setConnection(status.configured ? 'ready' : 'knowledge'); });
    return () => { controller.abort(); requestRef.current?.abort(); generation.current++; };
    // Only a new lesson/question creates a new context, not a checked answer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contextId, ctx.locked]);
  useEffect(() => {
    generation.current++; requestRef.current?.abort(); setBusy(false); setMessages(readTutorHistory(scope)); setHydratedScope(scope); setHintLevel(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope]);
  useEffect(() => { if (hydratedScope === scope) saveTutorHistory(scope, messages); bottomRef.current?.scrollIntoView?.({ block: 'nearest' }); }, [messages, scope, hydratedScope]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', close);
    return () => { document.removeEventListener('keydown', close); window.speechSynthesis?.cancel(); };
  }, [onClose]);

  function newConversation() {
    generation.current++; requestRef.current?.abort(); setBusy(false); setMessages([]); saveTutorHistory(scope, []); setText(''); setHintLevel(0); setNotice('Đã bắt đầu hội thoại mới.'); inputRef.current?.focus();
  }
  function knowledgeReply(prompt: string, selected: TutorMode): TutorMessage {
    if (!kb) return { role: 'assistant', origin: 'knowledge', text: 'Chưa tải được học liệu. Em thử tải lại kho học liệu trước khi hỏi nhé.' };
    const fullSolution = selected === 'solution' || /(?:lời giải|đáp án|loi giai|dap an)/i.test(prompt);
    const hits = retrieveKnowledge(kb, `${lesson?.title ?? ''} ${prompt}`, lesson?.id, selected, fullSolution);
    const practice = [...messages].reverse().find(m => m.practice)?.practice;
    if (selected === 'check' && practice) {
      let correct = isShortAnswerCorrect(practice.answer, prompt);
      try { correct ||= Math.abs(calculate(practice.answer) - calculate(prompt)) < 1e-9; } catch { /* nonnumeric answers use the existing text grader */ }
      return { role: 'assistant', origin: 'knowledge', text: correct ? `Đáp số của em khớp bài thực hành TMath.\n${practice.explanation}` : 'Đáp số chưa khớp bài thực hành vừa tạo. Em thử lại từ gợi ý trong đề, hoặc yêu cầu xem lời giải đầy đủ.', sources: hits.filter(x => x.kind === 'core').slice(0, 1) };
    }
    if (selected === 'hint' && question) {
      const hint = question.hints[Math.min(hintLevel, Math.max(0, question.hints.length - 1))];
      setHintLevel(level => level + 1);
      return { role: 'assistant', origin: 'knowledge', text: hint ? `Gợi ý từ học liệu giáo viên:\n${hint}` : 'Câu này chưa có gợi ý riêng. Em đối chiếu quy tắc trong bài học liên quan và thử trình bày bước đầu của em.', sources: hits.filter(x => x.kind === 'core').slice(0, 2) };
    }
    if (selected === 'check' && question?.type === 'short') {
      const result = gradeAnswer(question, prompt);
      return { role: 'assistant', origin: 'knowledge', text: result.correct ? 'Đáp số em nhập khớp đáp án của giáo viên. Em hãy trình bày thêm cách làm để kiểm tra từng bước.' : 'Đáp số em nhập chưa khớp đáp án của giáo viên. Nếu em gửi cả lời giải nhiều bước, phần tra cứu chưa thể tự chấm các bước đó. Em xem lại gợi ý và quy tắc dưới đây.', sources: hits.filter(x => x.kind === 'core').slice(0, 2) };
    }
    if (selected === 'similar' || selected === 'quiz') {
      const generator = GENERATORS.find(g => g.lessonId === lesson?.id && g.level === 'co-ban');
      if (generator) {
        const task = generator.make(makeRng(`${lesson?.id}:${Date.now()}:${messages.length}`));
        return { role: 'assistant', origin: 'knowledge', text: `Bài thực hành từ bộ sinh TMath – ${generator.title}\n${task.prompt}\n\nEm thử làm trước. Gợi ý: ${task.hint}`, figure: task.figure, practice: { answer: String(task.value), explanation: task.explanation }, sources: lesson ? hits.filter(x => x.lessonId === lesson.id && x.kind === 'core').slice(0, 1) : [] };
      }
      const related = kb.questions.find(q => q.lessonId === lesson?.id && q.id !== question?.id);
      if (related) return { role: 'assistant', origin: 'knowledge', text: `Bài luyện tương tự từ ngân hàng của giáo viên:\n${plainBlocks(related.stem)}${related.options?.length ? '\n' + related.options.map((x, i) => `${String.fromCharCode(65 + i)}. ${x}`).join('\n') : ''}\n\nEm thử giải trước rồi mở Luyện tập để kiểm tra.`, sources: kb.items.filter(x => x.id === `question:${related.id}`) };
    }
    if (fullSolution && practice) return { role: 'assistant', origin: 'knowledge', text: practice.explanation, sources: hits.filter(x => x.kind === 'core').slice(0, 1) };
    if (fullSolution && question) return { role: 'assistant', origin: 'knowledge', text: plainBlocks(question.solution) || 'Câu này chưa có lời giải chi tiết trong học liệu.', sources: kb.items.filter(x => x.id === `solution:${question.id}`) };
    const preferred = hits.filter(x => selected === 'studio' ? x.kind === 'studio' : selected === 'summary' ? x.kind === 'summary' : selected === 'example' ? x.kind === 'example' : x.kind !== 'assessment' && x.kind !== 'studio' && x.kind !== 'solution');
    return { role: 'assistant', origin: 'knowledge', text: preferred.length ? (selected === 'check' ? 'Phần tra cứu chưa đánh giá được từng bước bài làm tự do. Em đối chiếu với các quy tắc và ví dụ của giáo viên dưới đây.' : selected === 'simpler' || selected === 'review' ? 'Mình cùng xem lại học liệu liên quan. Em chỉ giúp Robot T dòng hoặc bước nào còn vướng để tìm đúng phần cần ôn.' : 'Đây là học liệu liên quan do giáo viên biên soạn. Em có thể mở nguồn để xem đủ ví dụ, bảng và hình vẽ.') : 'Chưa tìm thấy học liệu đủ phù hợp để trả lời câu hỏi này. Em thử chọn bài học hoặc nêu rõ khái niệm Toán 6 cần tìm; Robot T sẽ không đoán nội dung khi thiếu nguồn.', sources: preferred.slice(0, 3) };
  }
  async function send(prompt = text, selected: TutorMode = mode) {
    prompt = prompt.trim();
    if (!prompt || busy || ctx.locked || !kb) return;
    const previous = messages;
    const message: TutorMessage = { role: 'user', text: prompt };
    setMessages(old => [...old, message]); setText(''); setMode('ask'); setNotice('');
    log(selected === 'hint' ? 'hint' : selected === 'check' ? 'check' : selected === 'review' || selected === 'simpler' ? 'reflect' : 'explain');
    const id = ++generation.current;
    setBusy(true);
    const controller = new AbortController(); requestRef.current = controller;
    const timer = setTimeout(() => controller.abort('timeout'), 35_000);
    let reply: TutorMessage;
    try {
      if (connection === 'knowledge' || selected === 'studio') reply = knowledgeReply(prompt, selected);
      else {
        reply = await askTutor({ message: prompt, mode: selected, lessonId: lesson?.id, questionId: question?.id, history: previous, locked: ctx.locked }, controller.signal);
        setConnection('connected');
      }
    } catch (error) {
      if (id !== generation.current) return;
      setConnection('knowledge'); setNotice(controller.signal.aborted ? 'AI chưa phản hồi kịp. Robot T chuyển sang học liệu.' : errorText(error));
      reply = knowledgeReply(prompt, selected);
    } finally { clearTimeout(timer); if (id === generation.current) setBusy(false); }
    if (id === generation.current) setMessages(old => [...old, reply]);
  }
  function shortcut(selected: TutorMode, label: string) {
    if (selected === 'check') { setMode(selected); setText(ctx.studentWork ?? ''); setNotice('Em nhập bài làm hoặc đáp số cần kiểm tra.'); inputRef.current?.focus(); return; }
    void send(label, selected);
  }
  async function report(message: TutorMessage) {
    if (!user) { setNotice('Em cần đăng nhập để gửi báo cáo cho giáo viên.'); return; }
    try { await api.sendTeacherMessage({ kind: 'bao-loi', text: `TMATH AI TUTOR: ${message.text.slice(0, 1600)}`, lessonId: lesson?.id ?? null, questionId: question?.id ?? null }); setNotice('Đã gửi nội dung cần xem lại cho giáo viên.'); log('ask-teacher'); }
    catch (error) { setNotice(errorText(error)); }
  }
  async function copy(message: TutorMessage, i: number) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error();
      await navigator.clipboard.writeText(message.text); setCopied(i); setNotice('Đã sao chép câu trả lời.');
    } catch { setNotice('Trình duyệt chưa cho phép sao chép. Em có thể chọn văn bản để sao chép.'); }
  }
  function speak(message: TutorMessage, i: number) {
    window.speechSynthesis.cancel();
    if (speaking === i) { setSpeaking(null); return; }
    const utterance = new SpeechSynthesisUtterance(message.text); utterance.lang = 'vi-VN'; utterance.onend = () => setSpeaking(null); utterance.onerror = () => setSpeaking(null); setSpeaking(i); window.speechSynthesis.speak(utterance);
  }
  return (
    <section className={`tutor-panel ai-tutor-panel${expanded ? ' tutor-expanded' : ''}${workspace ? ' tutor-workspace' : ''}`} role={workspace ? 'region' : 'dialog'} aria-modal={workspace ? undefined : false} aria-labelledby="tutor-title">
      <header className="tutor-head ai-tutor-head"><RobotTHead size={54} alt="Robot T" /><div className="tutor-brand"><h2 id="tutor-title">TMATH AI TUTOR</h2><p>Gia sư Toán học cá nhân</p><small>Hiểu từng bước – Học theo cách của em.</small></div><div className="tutor-window-actions">{!workspace && <button type="button" onClick={() => setExpanded(v => !v)} aria-label={expanded ? 'Thu nhỏ Gia sư' : 'Mở rộng Gia sư'}>{expanded ? 'Thu nhỏ' : 'Mở rộng'}</button>}{onClose && <button type="button" onClick={onClose} aria-label="Đóng Gia sư">Đóng</button>}</div></header>
      {ctx.locked ? <div className="tutor-body"><p>Em đang làm bài kiểm tra. Gia sư tạm nghỉ để em tự làm; sau khi nộp bài, em có thể hỏi lại trong trang kết quả.</p></div> : <>
        <div className="tutor-context"><span className={`tutor-connection tutor-connection-${connection}`}>{connection === 'connected' ? 'AI đang trực tuyến' : connection === 'ready' ? 'AI sẵn sàng kết nối' : 'Tra cứu học liệu'}</span><span>{chapter ? `${chapter.short} · ` : ''}{lesson ? `Bài ${lesson.number ?? ''}. ${lesson.title}` : 'Khám phá Toán 6'}</span></div>
        {!ctx.lesson && !ctx.question && kb && <div className="tutor-lesson-picker"><label htmlFor="tutor-lesson">Bài học muốn hỏi</label><select id="tutor-lesson" value={lessonId} onChange={e => setLessonId(e.target.value)}><option value="">Tra cứu toàn bộ học liệu</option>{kb.curriculum.chapters.map(ch => <optgroup label={`${ch.short}. ${ch.title}`} key={ch.id}>{kb.curriculum.lessons.filter(l => l.chapterId === ch.id && l.status === 'published').map(l => <option key={l.id} value={l.id}>{l.number ? `Bài ${l.number}. ` : ''}{l.title}</option>)}</optgroup>)}</select></div>}
        <div className="tutor-toolbar"><button type="button" onClick={newConversation}>Hội thoại mới</button><span>Chỉ nhớ trong phiên trình duyệt này.</span><button type="button" onClick={() => { void tutorStatus().then(s => { setConnection(s.configured ? 'ready' : 'knowledge'); setNotice(s.configured ? 'Sẵn sàng thử kết nối khi em gửi câu hỏi.' : 'Tra cứu học liệu đang sẵn sàng.'); }); }}>Kiểm tra kết nối</button></div>
        <div className="tutor-body ai-tutor-body" role="log" aria-label="Hội thoại với Robot T" aria-live="polite" aria-relevant="additions">
          {!messages.length && <div className="tutor-welcome"><RobotTHead size={64} /><h3>Hôm nay em muốn hiểu điều gì?</h3><p>Robot T đồng hành cùng em khám phá kiến thức và phát triển năng lực tự học Toán.</p><p className="small">Em có thể hỏi về bài đang học, gửi cách làm hoặc chọn một chế độ hỗ trợ.</p></div>}
          {loadError && <div className="tutor-notice"><p>Chưa tải đủ học liệu: {loadError}</p><button type="button" onClick={() => void load()}>Tải lại học liệu</button></div>}
          {messages.map((message, i) => <article className={`tutor-msg ${message.role === 'user' ? 'me' : 'tutor'}`} key={i}><span className="sr-only">{message.role === 'user' ? 'Em' : 'Robot T'}: </span><TutorText text={message.text} />{message.figure && <GameFigure spec={message.figure} />}
            {message.role === 'assistant' && <>
              {message.supplemental && <p className="tutor-origin">Giải thích hoặc ví dụ bổ sung do AI tạo.</p>}
              {message.sources?.map(source => kb?.items.find(item => item.id === source.id)).filter(Boolean).map(source => source && <details className="tutor-source" key={source.id} open={message.origin === 'knowledge'}><summary>{source.title}</summary><div className="tutor-source-content">{message.origin === 'knowledge' && (source.blocks ? <Blocks blocks={source.blocks} opts={{ hideSolutions: source.kind === 'example' }} /> : <TutorText text={source.text} />)}<a href={source.href.startsWith('/tu-hoc') || source.href.startsWith('/luyen-tap') || source.href.startsWith('/kiem-tra') ? `${import.meta.env.BASE_URL}#${source.href}` : `${import.meta.env.BASE_URL}${source.href.replace(/^\//, '')}`}>Nguồn học liệu: {source.title}</a></div></details>)}
              <div className="tutor-message-tools"><span>{message.origin === 'ai' ? 'AI · có tham chiếu học liệu' : 'Tra cứu học liệu TMath'}</span><button type="button" onClick={() => void copy(message, i)}>{copied === i ? 'Đã sao chép' : 'Sao chép'}</button>{typeof window.speechSynthesis !== 'undefined' && <button type="button" onClick={() => speak(message, i)}>{speaking === i ? 'Dừng đọc' : 'Đọc'}</button>}<button type="button" onClick={() => void report(message)}>Báo chưa chính xác</button></div>
            </>}
          </article>)}
          {busy && <p className="tutor-thinking" role="status"><RobotTHead size={28} /> Robot T đang xử lý câu hỏi…</p>}
          <div ref={bottomRef} />
        </div>
        {lab && <div className="tutor-lab-link"><span>{lab.name} · {lab.title}</span><a href={`${import.meta.env.BASE_URL}${lab.href.slice(1)}`}>Mở phòng thực nghiệm</a></div>}
        <div className="tutor-actions ai-tutor-actions">{TUTOR_MODES.filter(([id]) => ['explain', 'hint', 'studio'].includes(id)).map(([id, label]) => <button type="button" disabled={busy || !kb} key={id} onClick={() => shortcut(id, label)}>{label}</button>)}<details><summary>Thêm chế độ</summary><div>{TUTOR_MODES.filter(([id]) => !['explain', 'hint', 'studio'].includes(id)).map(([id, label]) => <button type="button" disabled={busy || !kb} key={id} onClick={e => { e.currentTarget.closest('details')?.removeAttribute('open'); shortcut(id, label); }}>{label}</button>)}<button type="button" disabled={busy || !kb} onClick={() => void send('Em muốn xem lời giải đầy đủ', 'solution')}>Xem lời giải đầy đủ</button></div></details></div>
        {notice && <p className="tutor-notice" role="status">{notice}</p>}
        <form className="tutor-input ai-tutor-input" onSubmit={e => { e.preventDefault(); void send(); }}><label className="sr-only" htmlFor="tutor-text">Câu hỏi cho Gia sư</label><textarea id="tutor-text" ref={inputRef} value={text} onChange={e => setText(e.target.value)} placeholder={mode === 'check' ? 'Em nhập bài làm hoặc đáp số cần kiểm tra…' : 'Em đang vướng ở bước nào?'} maxLength={2400} rows={2} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(); } }} /><button className="btn" type="submit" disabled={busy || !text.trim() || !kb}>Gửi</button>{busy && <button type="button" onClick={() => { generation.current++; requestRef.current?.abort(); setBusy(false); }}>Dừng</button>}</form>
      </>}
    </section>
  );
}
