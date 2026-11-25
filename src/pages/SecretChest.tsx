// Trò chơi "Cái rương bí mật – Giải mã lịch sử" (nâng cấp từ Kho báu Toán học).
// Giải Toán → mở chữ → đoán từ khóa (bất cứ lúc nào) → mở rương → khám phá lịch sử → câu củng cố → lưu kết quả.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../data';
import { gradeAnswer, seededShuffle } from '../domain/grading';
import {
  GUESS_LIMIT, KEYWORD_CATEGORY_LABELS, computePoints, isGuessCorrect, lettersPerCorrect, toTiles,
  type GameSet, type HistoryKeyword, type KeywordCategory, type SecretChestDetails,
} from '../domain/keywords';
import type { AttemptAnswer, Curriculum, Question } from '../domain/types';
import { Blocks } from '../components/Blocks';
import { MathText } from '../components/MathText';
import { isAnswered, QuestionView } from '../components/QuestionView';
import { Empty, ErrorState, GuestNotice, Loading } from '../components/States';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../lib/hooks';
import { play, setSoundEnabled, soundEnabled } from '../lib/sound';
import { markStep, updateTrial } from '../lib/trial';
import { TrialInvite } from '../components/TrialInvite';
import { IconCalendar, IconLandmark, IconMapPin, IconMute, IconVolume } from '../components/Icons';

const GAME_ID = 'ruong-bi-mat';

interface Setup {
  chapterId: string | null;
  lessonId: string | null;
  category: KeywordCategory | 'all';
  gameSetId: string | null;
  topic: string;
}

interface State {
  v: 1;
  setup: Setup;
  keywordId: string;
  played: string[]; // từ khóa đã chơi trong lần này
  queue: string[]; // thứ tự câu hỏi Toán
  qi: number;
  tries: number; // số lần thử câu hiện tại
  retryQueued: string[]; // câu sai được cho làm lại một lần
  revealed: number[];
  order: number[]; // thứ tự mở chữ
  mathCorrect: number;
  mathWrong: number;
  hints: number[];
  wrongGuesses: string[];
  phase: 'play' | 'won' | 'lost' | 'discover';
  solved: boolean;
  saving: boolean;
  mathLog: { questionId: string; correct: boolean }[];
  hiddenWhenSolved: number;
  startedAt: string;
  sessionId: string | null;
  quizAnswer: number | null;
  remembered: boolean;
  totalPoints: number;
  solvedCount: number;
}

/* ---------------- tải dữ liệu, chọn chủ đề ---------------- */

export function SecretChestPage() {
  useTitle('Cái rương bí mật');
  const { user } = useAuth();
  const [params] = useSearchParams();
  const data = useAsync(async () => {
    const [cur, qs, keywords, sets, draft, prev] = await Promise.all([
      api.getCurriculum(),
      api.listQuestions(),
      api.listKeywords(),
      api.listGameSets(),
      api.getGameDraft<State>(GAME_ID),
      user ? api.getStudentData().then((d) => d.games).catch(() => []) : Promise.resolve([]),
    ]);
    const pool = qs.filter((q) => q.gameEligible && (q.type === 'single' || q.type === 'true-false'));
    const discovered = new Set(prev.filter((g) => g.details?.keywordId).map((g) => g.details!.keywordId));
    return { cur, pool, keywords, sets, draft: draft?.v === 1 ? draft : null, discovered };
  }, [user?.id]);
  const [state, setState] = useState<State | null>(null);

  if (data.loading) return <Loading label="Đang mở rương…" />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { cur, pool, keywords, sets, draft, discovered } = data.data;
  if (!keywords.length)
    return <div className="page page-narrow"><Empty title="Chưa có từ khóa nào" action={<Link className="btn" to="/tro-choi">Về Trò chơi</Link>}>Giáo viên cần thêm từ khóa trong Khu vực giáo viên → Trò chơi.</Empty></div>;

  if (!state)
    return (
      <SetupScreen cur={cur} pool={pool} keywords={keywords} sets={sets} draft={draft} discovered={discovered}
        preset={{ bai: params.get('bai'), chuong: params.get('chuong') }}
        onStart={(s) => setState(s)} />
    );
  return <Game key={state.keywordId + state.startedAt} initial={state} cur={cur} pool={pool} keywords={keywords} sets={sets} discovered={discovered} onExit={() => { setState(null); data.reload(); }} onNext={setState} />;
}

function questionPool(pool: Question[], setup: Pick<Setup, 'chapterId' | 'lessonId'>) {
  if (setup.lessonId) {
    const own = pool.filter((q) => q.lessonId === setup.lessonId);
    if (own.length >= 3) return own;
  }
  if (setup.chapterId) return pool.filter((q) => q.chapter === Number(setup.chapterId!.split('-')[1]));
  return pool;
}

function keywordPool(keywords: HistoryKeyword[], sets: GameSet[], setup: Setup) {
  if (setup.gameSetId) {
    const s = sets.find((x) => x.id === setup.gameSetId);
    return keywords.filter((k) => s?.keywordIds.includes(k.id));
  }
  return keywords.filter((k) => setup.category === 'all' || k.category === setup.category);
}

function newRound(setup: Setup, keywords: HistoryKeyword[], sets: GameSet[], pool: Question[], discovered: Set<string>, played: string[], carry?: Pick<State, 'totalPoints' | 'solvedCount'>): State | null {
  const ks = keywordPool(keywords, sets, setup).filter((k) => !played.includes(k.id));
  if (!ks.length) return null;
  const seed = String(Date.now()) + Math.random();
  const fresh = ks.filter((k) => !discovered.has(k.id));
  const k = seededShuffle(fresh.length ? fresh : ks, seed)[0];
  const tiles = toTiles(k.keyword);
  const hideable = tiles.map((t, i) => (t.hideable ? i : -1)).filter((i) => i >= 0);
  return {
    v: 1, setup, keywordId: k.id, played: [...played, k.id],
    queue: seededShuffle(questionPool(pool, setup), seed).map((q) => q.id), qi: 0, tries: 0, retryQueued: [],
    revealed: [], order: seededShuffle(hideable, seed + 'o'),
    mathCorrect: 0, mathWrong: 0, hints: [], wrongGuesses: [], phase: 'play', solved: false, saving: false, mathLog: [], hiddenWhenSolved: 0,
    startedAt: new Date().toISOString(), sessionId: null, quizAnswer: null, remembered: false,
    totalPoints: carry?.totalPoints ?? 0, solvedCount: carry?.solvedCount ?? 0,
  };
}

function SetupScreen({ cur, pool, keywords, sets, draft, discovered, preset, onStart }: {
  cur: Curriculum; pool: Question[]; keywords: HistoryKeyword[]; sets: GameSet[]; draft: State | null; discovered: Set<string>;
  preset: { bai: string | null; chuong: string | null }; onStart: (s: State) => void;
}) {
  const { user } = useAuth();
  const toast = useToast();
  const presetLesson = preset.bai ? cur.lessons.find((l) => l.id === preset.bai) : null;
  const [grade, setGrade] = useState(6);
  const [chapterId, setChapterId] = useState<string>(presetLesson?.chapterId ?? preset.chuong ?? '');
  const [lessonId, setLessonId] = useState<string>(presetLesson?.id ?? '');
  const [category, setCategory] = useState<KeywordCategory | 'all'>('all');
  const chapters = cur.chapters.filter((c) => pool.some((q) => q.chapter === Number(c.id.split('-')[1])));
  const lessons = chapterId ? cur.lessons.filter((l) => l.chapterId === chapterId && pool.some((q) => q.lessonId === l.id)) : [];
  const nQ = questionPool(pool, { chapterId: chapterId || null, lessonId: lessonId || null }).length;

  function start(setup: Setup) {
    const s = newRound(setup, keywords, sets, pool, discovered, []);
    if (!s) return toast('Bộ này chưa có từ khóa để chơi.', 'error');
    if (s.queue.length < 3) return toast('Chủ đề này có ít hơn 3 câu hỏi Toán. Em chọn chủ đề rộng hơn nhé.', 'error');
    onStart(s);
  }
  const topicLabel = () => {
    const l = cur.lessons.find((x) => x.id === lessonId);
    const c = cur.chapters.find((x) => x.id === chapterId);
    return l ? l.title : c ? `${c.short}. ${c.title}` : 'Toán 6 – tất cả chương';
  };

  return (
    <div className="page page-narrow chest-setup">
      <Link to="/tro-choi" className="small">← Trò chơi</Link>
      <h1>Cái rương bí mật</h1>
      <p className="lead-muted">Giải Toán để mở từng ô chữ, đoán từ khóa lịch sử bị khóa trong rương rồi khám phá câu chuyện phía sau.</p>
      {!user && <GuestNotice what="kết quả trò chơi" />}
      {draft && (
        <div className="panel resume">
          <div>
            <h2>Em đang chơi dở</h2>
            <p className="small muted">Chủ đề: {draft.setup.topic} · đã mở {draft.revealed.length} chữ · còn {GUESS_LIMIT - draft.wrongGuesses.length} lượt đoán</p>
          </div>
          <div className="btn-row">
            <button className="btn" onClick={() => onStart(draft)}>Chơi tiếp</button>
            <button className="btn btn-ghost" onClick={async () => { await api.clearGameDraft(GAME_ID); location.reload(); }}>Bỏ lượt dở</button>
          </div>
        </div>
      )}
      {sets.length > 0 && (
        <div className="panel">
          <h2>Bộ chơi giáo viên giao</h2>
          <ul className="set-list">
            {sets.map((s) => (
              <li key={s.id}>
                <div><strong>{s.title}</strong><span className="small muted"> · {s.keywordIds.length} từ khóa</span></div>
                <button className="btn btn-secondary btn-sm" onClick={() => {
                  const l = s.lessonId ? cur.lessons.find((x) => x.id === s.lessonId) : null;
                  const c = s.chapter ? cur.chapters.find((x) => x.id === `chuong-${s.chapter}`) : null;
                  start({ chapterId: c?.id ?? null, lessonId: s.lessonId, category: 'all', gameSetId: s.id, topic: l?.title ?? (c ? `${c.short}. ${c.title}` : 'Toán 6 – tất cả chương') });
                }}>Chơi bộ này</button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <form className="panel" onSubmit={(e) => { e.preventDefault(); start({ chapterId: chapterId || null, lessonId: lessonId || null, category, gameSetId: null, topic: topicLabel() }); }}>
        <h2>Tự chọn thử thách</h2>
        <div className="inline-fields">
          <div className="field">
            <label htmlFor="g-grade">Lớp</label>
            <select id="g-grade" value={grade} onChange={(e) => setGrade(Number(e.target.value))}>
              <option value={6}>Lớp 6</option>
              <option value={7} disabled>Lớp 7 (chưa có câu hỏi)</option>
              <option value={8} disabled>Lớp 8 (chưa có câu hỏi)</option>
              <option value={9} disabled>Lớp 9 (chưa có câu hỏi)</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="g-ch">Chủ đề Toán</label>
            <select id="g-ch" value={chapterId} onChange={(e) => { setChapterId(e.target.value); setLessonId(''); }}>
              <option value="">Tất cả chương đã có</option>
              {chapters.map((c) => <option key={c.id} value={c.id}>{c.short}. {c.title}</option>)}
            </select>
          </div>
          {lessons.length > 0 && (
            <div className="field">
              <label htmlFor="g-lesson">Bài</label>
              <select id="g-lesson" value={lessonId} onChange={(e) => setLessonId(e.target.value)}>
                <option value="">Cả chương</option>
                {lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
              </select>
            </div>
          )}
          <div className="field">
            <label htmlFor="g-cat">Nhóm từ khóa</label>
            <select id="g-cat" value={category} onChange={(e) => setCategory(e.target.value as KeywordCategory | 'all')}>
              <option value="all">Tất cả ({keywords.length})</option>
              {(Object.keys(KEYWORD_CATEGORY_LABELS) as KeywordCategory[]).map((c) => (
                <option key={c} value={c}>{KEYWORD_CATEGORY_LABELS[c]} ({keywords.filter((k) => k.category === c).length})</option>
              ))}
            </select>
          </div>
        </div>
        <p className="small muted">{nQ} câu hỏi Toán trong chủ đề này. Chỉ dùng câu hỏi của các bài đã có trên TMath.</p>
        <button className="btn">Mở rương</button>
      </form>
      <details className="panel rules">
        <summary>Luật chơi và cách tính điểm</summary>
        <ul>
          <li>Mỗi câu Toán đúng mở thêm chữ trong ô bí mật. Sai lần đầu, em được gợi ý và thử lại một lần.</li>
          <li>Em có thể <strong>đoán từ khóa bất cứ lúc nào</strong>, kể cả khi mới mở vài chữ. Gõ có dấu hay không dấu đều được; ngày tháng gõ 2/9/1945 hay 02/09/1945 đều đúng.</li>
          <li>Mỗi rương có {GUESS_LIMIT} lượt đoán và 3 gợi ý: mô tả, dấu mốc, hình ảnh.</li>
          <li>Điểm: 10 điểm mỗi câu Toán đúng; đoán đúng được 50 điểm và thêm 5 điểm cho mỗi chữ còn che; mỗi gợi ý trừ 5 điểm. Không tính giờ, không có bảng xếp hạng.</li>
        </ul>
      </details>
    </div>
  );
}

/* ---------------- màn chơi ---------------- */

function Game({ initial, cur, pool, keywords, sets, discovered, onExit, onNext }: {
  initial: State; cur: Curriculum; pool: Question[]; keywords: HistoryKeyword[]; sets: GameSet[]; discovered: Set<string>;
  onExit: () => void; onNext: (s: State) => void;
}) {
  const { user } = useAuth();
  const toast = useToast();
  const [s, setS] = useState<State>(initial);
  const [resp, setResp] = useState<AttemptAnswer['response']>(null);
  const [feedback, setFeedback] = useState<null | { ok: boolean; final: boolean; opened: number }>(null);
  const [guessOpen, setGuessOpen] = useState(false);
  const [guess, setGuess] = useState('');
  const [guessMsg, setGuessMsg] = useState<string | null>(null);
  const [sound, setSound] = useState(soundEnabled());
  const [flash, setFlash] = useState(false);
  const [online, setOnline] = useState(typeof navigator === 'undefined' ? true : navigator.onLine);
  const [checking, setChecking] = useState(false);
  const guessRef = useRef<HTMLInputElement>(null);
  const k = keywords.find((x) => x.id === s.keywordId);
  const tiles = useMemo(() => (k ? toTiles(k.keyword) : []), [k]);
  const hideableCount = tiles.filter((t) => t.hideable).length;
  const qMap = useMemo(() => new Map(pool.map((q) => [q.id, q])), [pool]);
  const allQueue = [...s.queue, ...s.retryQueued];
  const q = allQueue[s.qi] ? qMap.get(allQueue[s.qi]) ?? null : null;
  const guessesLeft = GUESS_LIMIT - s.wrongGuesses.length;
  const allOpen = s.phase !== 'play' || s.revealed.length >= hideableCount;
  const livePoints = computePoints({ mathCorrect: s.mathCorrect, hintsUsed: s.hints.length, solved: s.solved, hiddenWhenSolved: s.hiddenWhenSolved });

  // Lưu lượt dở (khi đã đăng nhập) để tải lại trang không mất tiến độ.
  useEffect(() => {
    if (!user) return;
    const t = setTimeout(() => {
      if (s.phase === 'play') void api.saveGameDraft(GAME_ID, s).catch(() => {});
    }, 300);
    return () => clearTimeout(t);
  }, [s, user]);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);

  if (!k) return <div className="page page-narrow"><Empty title="Từ khóa không còn trong ngân hàng" action={<button className="btn" onClick={onExit}>Chọn lại</button>} /></div>;

  function reveal(n: number) {
    const next = s.order.filter((i) => !s.revealed.includes(i)).slice(0, n);
    return next;
  }

  async function answer() {
    if (!q || !isAnswered(q, resp) || checking) return;
    // Máy chủ chấm câu Toán; khi lưu lượt chơi, máy chủ chỉ ghi nhận các câu chính nó đã chấm đúng.
    let ok: boolean;
    setChecking(true);
    try { ok = (await api.checkGameAnswer(q.id, resp)).correct; }
    catch { ok = gradeAnswer(q, resp).correct === true; toast('Chưa kết nối được để chấm, kết quả câu này tạm tính trên máy.', 'info'); }
    finally { setChecking(false); }
    if (ok) {
      const opened = reveal(lettersPerCorrect(hideableCount, q.difficulty));
      setS({ ...s, revealed: [...s.revealed, ...opened], mathCorrect: s.mathCorrect + 1, tries: s.tries + 1, mathLog: [...s.mathLog, { questionId: q.id, correct: true }] });
      setFeedback({ ok: true, final: true, opened: opened.length });
      if (opened.length) { play('reveal'); setFlash(true); setTimeout(() => setFlash(false), 900); }
    } else {
      play('wrong');
      const final = s.tries >= 1;
      setS({ ...s, tries: s.tries + 1, mathWrong: final ? s.mathWrong + 1 : s.mathWrong, mathLog: final ? [...s.mathLog, { questionId: q.id, correct: false }] : s.mathLog, retryQueued: final && !s.retryQueued.includes(q.id) && s.qi < s.queue.length ? [...s.retryQueued, q.id] : s.retryQueued });
      setFeedback({ ok: false, final, opened: 0 });
    }
  }

  function nextQuestion() {
    setS({ ...s, qi: s.qi + 1, tries: 0 });
    setResp(null);
    setFeedback(null);
  }

  function retry() {
    setResp(null);
    setFeedback(null);
  }

  function openHint(n: number) {
    if (s.hints.includes(n)) return;
    play('hint');
    // Chưa có ảnh: Gợi ý 3 mở chữ cái đầu của mỗi từ.
    const firsts = n === 3 && !k!.image ? tiles.map((t, i) => (t.hideable && (i === 0 || !tiles[i - 1].hideable) ? i : -1)).filter((i) => i >= 0 && !s.revealed.includes(i)) : [];
    setS({ ...s, hints: [...s.hints, n].sort(), revealed: [...s.revealed, ...firsts] });
    if (firsts.length) { setFlash(true); setTimeout(() => setFlash(false), 900); }
  }

  /** Kết thúc rương: cập nhật màn hình ngay, rồi lưu kết quả (nếu đã đăng nhập) và xóa lượt dở. */
  async function finish(next: State, solved: boolean, guessText?: string) {
    const points = computePoints({ mathCorrect: next.mathCorrect, hintsUsed: next.hints.length, solved, hiddenWhenSolved: next.hiddenWhenSolved });
    const done: State = { ...next, solved, saving: !!user, totalPoints: next.totalPoints + points, solvedCount: next.solvedCount + (solved ? 1 : 0) };
    setS(done);
    const details: SecretChestDetails = {
      keywordId: k!.id, keyword: k!.keyword, category: k!.category, solved, guesses: next.wrongGuesses.length + (solved ? 1 : 0),
      hintsUsed: next.hints.length, mathCorrect: next.mathCorrect, mathWrong: next.mathWrong, hiddenWhenSolved: next.hiddenWhenSolved,
      points, topic: next.setup.topic, gameSetId: next.setup.gameSetId, quizCorrect: null, remembered: false,
    };
    if (!user) {
      // Học thử: lưu tạm trên thiết bị.
      updateTrial((d) => ({ ...d, games: [...d.games, { scopeLabel: `${next.setup.topic} – ${k!.keyword}`, chapterId: next.setup.chapterId, startedAt: next.startedAt, finishedAt: new Date().toISOString(), answers: next.mathLog.map((x) => ({ ...x, usedHint: false })), details }].slice(-10) }));
      markStep('tro-choi');
      return;
    }
    let sessionId: string | null = null;
    try {
      const g = await api.saveGameSession({
        gameId: GAME_ID, scopeLabel: `${next.setup.topic} – ${k!.keyword}`, lessonId: next.setup.lessonId, chapterId: next.setup.chapterId,
        score: next.mathCorrect, maxScore: next.mathLog.length, answers: next.mathLog.map((x) => ({ ...x, usedHint: false })),
        startedAt: next.startedAt, finishedAt: new Date().toISOString(), details, guess: guessText,
      });
      sessionId = g.id;
      await api.clearGameDraft(GAME_ID);
    } catch (e) {
      toast(errorText(e) + ' Kết quả chưa được lưu.', 'error');
    }
    setS((x) => ({ ...x, sessionId, saving: false }));
  }

  function submitGuess(e: React.FormEvent) {
    e.preventDefault();
    const g = guess.trim();
    if (!g) return;
    if (isGuessCorrect(k!, g)) {
      play('win');
      const hidden = hideableCount - s.revealed.length;
      const next: State = { ...s, phase: 'won', hiddenWhenSolved: hidden, revealed: s.order.slice() };
      setGuessOpen(false);
      setGuessMsg(null);
      void finish(next, true, g);
    } else {
      play('wrong');
      const wrongGuesses = [...s.wrongGuesses, g];
      const left = GUESS_LIMIT - wrongGuesses.length;
      setS({ ...s, wrongGuesses, phase: left <= 0 ? 'lost' : 'play' });
      setGuessMsg(left > 0 ? `“${g}” chưa đúng. Em còn ${left} lượt đoán – thử giải thêm câu Toán để mở chữ hoặc mở gợi ý nhé.` : null);
      setGuess('');
      if (left <= 0) setGuessOpen(false);
    }
  }

  async function giveUpToDiscover() {
    const next: State = { ...s, phase: 'discover', revealed: s.order.slice(), hiddenWhenSolved: 0 };
    await finish(next, false);
  }

  function goDiscover() {
    setS((x) => ({ ...x, phase: 'discover' }));
  }

  function nextKeyword() {
    const n = newRound(s.setup, keywords, sets, pool, discovered, s.played, { totalPoints: s.totalPoints, solvedCount: s.solvedCount });
    if (!n) { toast('Em đã khám phá hết từ khóa của bộ này!'); onExit(); return; }
    onNext(n);
  }

  const lessonOf = q?.lessonId ? cur.lessons.find((l) => l.id === q.lessonId) : null;
  if (s.phase === 'discover') return <Discovery s={s} setS={setS} k={k} onNext={nextKeyword} onExit={onExit} />;

  return (
    <div className="page chest-page">
      <div className="chest-top">
        <button className="link-btn small" onClick={onExit}>← Đổi chủ đề</button>
        <span className="small muted">{s.setup.topic}</span>
        <button className="btn btn-ghost btn-sm" aria-pressed={sound} onClick={() => { setSoundEnabled(!sound); setSound(!sound); }}>{sound ? <><IconVolume size={18} />Âm thanh: bật</> : <><IconMute size={18} />Âm thanh: tắt</>}</button>
      </div>
      {!online && <div className="alert alert-warn small">Mất kết nối mạng: ảnh gợi ý có thể không tải được. Tiến độ vẫn được lưu trên thiết bị.</div>}
      {!user && <GuestNotice what="kết quả trò chơi" />}

      <div className="chest-stage">
        <div className="chest-stats" role="group" aria-label="Tình hình lượt chơi">
          <div><span className="stat-n">{livePoints}</span><span className="stat-l">điểm rương này</span></div>
          <div><span className="stat-n">{guessesLeft}</span><span className="stat-l">lượt đoán còn lại</span></div>
          <div><span className="stat-n">{s.mathCorrect}</span><span className="stat-l">câu Toán đúng</span></div>
          {s.totalPoints > 0 && <div><span className="stat-n">{s.totalPoints}</span><span className="stat-l">tổng điểm hôm nay</span></div>}
        </div>

        <ChestArt state={s.phase === 'won' ? 'open' : flash ? 'glow' : 'closed'} category={k.category} />

        <div className="word-tiles" aria-label={`Từ khóa gồm ${hideableCount} chữ, đã mở ${s.phase === 'won' ? hideableCount : s.revealed.length}`}>
          {tiles.map((t, i) => {
            if (!t.hideable) return t.ch === ' ' ? <span key={i} className="tile-gap" aria-hidden="true" /> : <span key={i} className="tile sep" aria-hidden="true">{t.ch}</span>;
            const open = s.revealed.includes(i);
            return <span key={i} className={`tile ${open ? 'open' : ''}`} aria-hidden="true">{open ? t.ch : ''}</span>;
          })}
        </div>
        <span className="sr-only" aria-live="polite">Các chữ đã mở: {tiles.map((t, i) => (!t.hideable ? (t.ch === ' ' ? ' ' : t.ch) : s.revealed.includes(i) ? t.ch : '_')).join('')}</span>
        <div className="reveal-bar">
          <div className="bar violet" role="progressbar" aria-valuemin={0} aria-valuemax={hideableCount} aria-valuenow={s.revealed.length} aria-label="Tiến độ mở chữ">
            <span style={{ width: `${(s.revealed.length / Math.max(1, hideableCount)) * 100}%` }} />
          </div>
          <span className="small muted">Đã mở {Math.min(s.revealed.length, hideableCount)}/{hideableCount} chữ · {KEYWORD_CATEGORY_LABELS[k.category]}</span>
        </div>

        {s.phase === 'play' && (
          <div className="guess-zone">
            {!guessOpen ? (
              <button className="btn btn-guess" onClick={() => { setGuessOpen(true); setTimeout(() => guessRef.current?.focus(), 0); }}>Đoán từ khóa</button>
            ) : (
              <form className="guess-form" onSubmit={submitGuess}>
                <label htmlFor="guess-input" className="sr-only">Từ khóa em đoán</label>
                <input ref={guessRef} id="guess-input" type="text" autoComplete="off" value={guess} onChange={(e) => setGuess(e.target.value)} placeholder={k.category === 'moc-thoi-gian' ? 'Ví dụ: 2/9/1945' : 'Gõ có dấu hoặc không dấu'} maxLength={60} />
                <button className="btn" disabled={!guess.trim()}>Đoán</button>
                <button type="button" className="btn btn-ghost" onClick={() => setGuessOpen(false)}>Đóng</button>
              </form>
            )}
            {guessMsg && <p className="guess-msg" role="status">{guessMsg}</p>}
            {s.wrongGuesses.length > 0 && <p className="small muted">Đã đoán: {s.wrongGuesses.join(' · ')}</p>}
          </div>
        )}
      </div>

      {(s.phase === 'won' || s.phase === 'lost') && (
        <div className={`panel chest-result ${s.phase}`} role="status">
          {s.phase === 'won' ? (
            <>
              <Confetti />
              <h2>Rương đã mở! Từ khóa là “{k.keyword}”</h2>
              <p>Em đoán đúng khi còn <strong>{s.hiddenWhenSolved}</strong> chữ bị che, giải đúng {s.mathCorrect} câu Toán và dùng {s.hints.length} gợi ý.</p>
            </>
          ) : (
            <>
              <h2>Em đã dùng hết {GUESS_LIMIT} lượt đoán</h2>
              <p>Không sao cả! Em xem đáp án và đọc câu chuyện lịch sử để lần sau giải mã nhanh hơn. Lượt này không tính là đoán đúng.</p>
            </>
          )}
          {s.phase === 'lost' ? (
            <button className="btn" onClick={() => void giveUpToDiscover()}>Xem đáp án và khám phá</button>
          ) : (
            <button className="btn" onClick={goDiscover} disabled={s.saving}>{s.saving ? 'Đang lưu kết quả…' : 'Khám phá lịch sử'}</button>
          )}
        </div>
      )}

      {s.phase === 'play' && (
        <div className="chest-grid">
          <section className="chest-math" aria-labelledby="math-title">
            <h2 id="math-title">Giải Toán mở chữ</h2>
            {q ? (
              <>
                <p className="small muted">Câu {s.qi + 1}/{allQueue.length} · trả lời đúng mở {lettersPerCorrect(hideableCount, q.difficulty)} chữ</p>
                <QuestionView q={q} value={resp} onChange={feedback ? undefined : setResp} reveal={feedback?.ok || feedback?.final ? q : null} showMeta={false} />
                {!feedback && <button className="btn" style={{ marginTop: 12 }} disabled={!isAnswered(q, resp)} onClick={answer}>Trả lời</button>}
                {feedback?.ok && (
                  <div className="feedback ok" role="status">
                    <h4>✓ Chính xác! {feedback.opened ? `Mở thêm ${feedback.opened} chữ.` : 'Các chữ đã mở hết – hãy đoán từ khóa!'}</h4>
                    <button className="btn btn-sm" onClick={nextQuestion}>Câu tiếp theo</button>
                  </div>
                )}
                {feedback && !feedback.ok && !feedback.final && (
                  <div className="feedback bad" role="status">
                    <h4>Chưa đúng – em thử lại một lần nhé</h4>
                    {q.hints[0] ? <p><MathText text={q.hints[0]} /></p> : <p>Em đọc lại đề: đề cho gì, hỏi gì?{lessonOf && <> Có thể xem lại phần Tổng kết của <Link to={`/tu-hoc/${lessonOf.id}?muc=tong-ket`} target="_blank">{lessonOf.title}</Link> (mở thẻ mới).</>}</p>}
                    <button className="btn btn-sm" onClick={retry}>Thử lại</button>
                  </div>
                )}
                {feedback && !feedback.ok && feedback.final && (
                  <div className="feedback bad" role="status">
                    <h4>Chưa đúng. Cùng xem lời giải:</h4>
                    <div className="content"><Blocks blocks={q.solution} /></div>
                    <p className="small">Câu này sẽ quay lại một lần nữa ở cuối lượt để em luyện thêm.</p>
                    <button className="btn btn-sm" onClick={nextQuestion}>Câu tiếp theo</button>
                  </div>
                )}
              </>
            ) : (
              <p className="muted">Em đã làm hết câu hỏi của chủ đề này. Hãy mở gợi ý và đoán từ khóa nhé!</p>
            )}
          </section>
          <aside className="chest-hints" aria-labelledby="hint-title">
            <h2 id="hint-title">Gợi ý</h2>
            <p className="small muted">Mỗi gợi ý trừ 5 điểm. Em chủ động chọn khi cần.</p>
            <HintCard n={1} title="Gợi ý 1 – Mô tả" open={s.hints.includes(1)} onOpen={() => openHint(1)}><p>{k.hint1}</p></HintCard>
            <HintCard n={2} title="Gợi ý 2 – Dấu mốc" open={s.hints.includes(2)} onOpen={() => openHint(2)}><p>{k.hint2}</p></HintCard>
            {k.image ? (
              <HintCard n={3} title="Gợi ý 3 – Hình ảnh" open={s.hints.includes(3)} onOpen={() => openHint(3)}>
                <KeywordPicture k={k} blur={k.difficulty === 'kho' ? 12 : k.difficulty === 'trung-binh' ? 7 : 3} cover={k.difficulty === 'kho'} />
              </HintCard>
            ) : (
              <HintCard n={3} title="Gợi ý 3 – Chữ cái đầu" open={s.hints.includes(3)} onOpen={() => openHint(3)}>
                <p>Đã mở chữ cái đầu của mỗi từ. (Từ khóa này chưa có ảnh gợi ý.)</p>
              </HintCard>
            )}
            {allOpen && <p className="small"><strong>Đã mở hết chữ!</strong> Bấm “Đoán từ khóa” và gõ lại để mở rương.</p>}
          </aside>
        </div>
      )}
    </div>
  );
}

function HintCard({ title, open, onOpen, disabled, children }: { n: number; title: string; open: boolean; onOpen: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <div className={`hint-card ${open ? 'open' : ''}`}>
      <div className="hint-head">
        <strong>{title}</strong>
        {!open && <button className="btn btn-secondary btn-sm" onClick={onOpen} disabled={disabled}>Mở gợi ý</button>}
      </div>
      {open && <div className="hint-body">{children}</div>}
    </div>
  );
}

/** Ảnh có xử lý lỗi tải (mất mạng, đường dẫn hỏng). */
function KeywordPicture({ k, blur = 0, cover = false, showCredit = false }: { k: HistoryKeyword; blur?: number; cover?: boolean; showCredit?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!k.image || failed)
    return (
      <div className="pic-fallback" role="img" aria-label="Ảnh minh họa chưa tải được">
        <span className="pic-icon" aria-hidden="true">{k.category === 'moc-thoi-gian' ? <IconCalendar size={48} /> : k.category === 'su-kien' ? <IconLandmark size={48} /> : <IconMapPin size={48} />}</span>
        <span className="small">{k.image ? 'Ảnh chưa tải được (có thể do mất kết nối mạng).' : 'Chưa có ảnh minh họa.'}</span>
      </div>
    );
  return (
    <figure className="kw-pic">
      <div className="kw-pic-frame">
        <img src={k.image.url} alt={blur ? 'Ảnh gợi ý (đã làm mờ)' : k.image.alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} style={blur ? { filter: `blur(${blur}px)`, transform: 'scale(1.08)' } : undefined} />
        {cover && <span className="kw-pic-cover" aria-hidden="true" />}
      </div>
      {showCredit && (k.image.credit || k.image.pageUrl) && (
        <figcaption className="small muted">
          {k.image.alt}{k.image.credit && <> · Ảnh: {k.image.credit}</>}{k.image.pageUrl && <> · <a href={k.image.pageUrl} target="_blank" rel="noreferrer">nguồn ảnh</a></>}
        </figcaption>
      )}
    </figure>
  );
}

function ChestArt({ state, category }: { state: 'closed' | 'glow' | 'open'; category: KeywordCategory }) {
  return (
    <div className={`chest-art-big ${state}`} role="img" aria-label={state === 'open' ? 'Rương đã mở' : 'Rương đang khóa'}>
      <svg viewBox="0 0 200 150" aria-hidden="true">
        <defs>
          <linearGradient id="wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b45309" /><stop offset="1" stopColor="#7c2d12" /></linearGradient>
          <radialGradient id="light" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fde68a" stopOpacity="0.95" /><stop offset="1" stopColor="#fde68a" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse className="chest-light" cx="100" cy="70" rx="95" ry="60" fill="url(#light)" />
        <rect x="30" y="68" width="140" height="70" rx="8" fill="url(#wood)" stroke="#451a03" strokeWidth="3" />
        <rect x="30" y="92" width="140" height="10" fill="#92400e" />
        <rect x="52" y="68" width="10" height="70" fill="#f59e0b" opacity="0.85" />
        <rect x="138" y="68" width="10" height="70" fill="#f59e0b" opacity="0.85" />
        <g className="chest-lid">
          <path d="M30 70 Q30 26 100 26 Q170 26 170 70 Z" fill="url(#wood)" stroke="#451a03" strokeWidth="3" />
          <path d="M52 66 Q54 34 62 30 L62 66 Z M138 30 Q146 34 148 66 L138 66 Z" fill="#f59e0b" opacity="0.85" />
        </g>
        <g className="chest-lock">
          <rect x="88" y="78" width="24" height="26" rx="4" fill="#facc15" stroke="#854d0e" strokeWidth="2.5" />
          <path className="shackle" d="M93 80 V72 Q100 63 107 72 V80" fill="none" stroke="#854d0e" strokeWidth="4" />
          <circle cx="100" cy="90" r="3.5" fill="#854d0e" />
        </g>
        <text className="chest-emblem" x="100" y="128" textAnchor="middle" fontSize="11" fill="#fde68a" fontFamily="inherit" fontWeight="700">
          {category === 'moc-thoi-gian' ? 'MỐC SON' : category === 'su-kien' ? 'SỰ KIỆN' : 'ĐỊA DANH'}
        </text>
      </svg>
    </div>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((i) => <span key={i} style={{ ['--x' as string]: `${(i * 37) % 100}%`, ['--d' as string]: `${(i % 6) * 0.08}s`, ['--c' as string]: ['#b01e5c', '#d6246e', '#facc15', '#15803d', '#ea580c'][i % 5] }} />)}
    </div>
  );
}

/* ---------------- Vòng 3: khám phá lịch sử ---------------- */

function Discovery({ s, setS, k, onNext, onExit }: { s: State; setS: (f: (x: State) => State) => void; k: HistoryKeyword; onNext: () => void; onExit: () => void }) {
  const { user } = useAuth();
  const toast = useToast();
  const [choice, setChoice] = useState<number | null>(s.quizAnswer);
  const checked = s.quizAnswer !== null;
  const solved = s.solved;

  async function checkQuiz() {
    if (choice === null) return;
    const ok = choice === k.quiz.answer;
    play(ok ? 'reveal' : 'wrong');
    setS((x) => ({ ...x, quizAnswer: choice }));
    if (!user) updateTrial((d) => ({ ...d, games: d.games.map((g) => (g.details.keywordId === k.id && g.details.quizCorrect === null ? { ...g, details: { ...g.details, quizCorrect: ok } } : g)) }));
    if (s.sessionId) await api.updateMyGameSession(s.sessionId, { quizCorrect: ok }).catch(() => {});
  }

  async function remember() {
    if (!user) {
      updateTrial((d) => ({ ...d, games: d.games.map((g) => (g.details.keywordId === k.id ? { ...g, details: { ...g.details, remembered: true } } : g)) }));
      setS((x) => ({ ...x, remembered: true }));
      return toast('Đã ghi nhớ trên thiết bị này. Đăng ký lớp để lưu vào Sổ từ khóa.');
    }
    if (s.saving) return toast('Đang lưu kết quả, em bấm lại sau giây lát.', 'error');
    if (!s.sessionId) return toast('Lượt chơi chưa được lưu nên chưa ghi nhớ được.', 'error');
    try {
      await api.updateMyGameSession(s.sessionId, { remembered: true });
      setS((x) => ({ ...x, remembered: true }));
      toast('Đã thêm vào Sổ từ khóa trong Hồ sơ cá nhân');
    } catch (e) { toast(errorText(e), 'error'); }
  }

  return (
    <div className="page page-narrow discovery">
      <p className="small muted">Khám phá lịch sử · {KEYWORD_CATEGORY_LABELS[k.category]}</p>
      <h1 className="discovery-title">{k.keyword}</h1>
      <p className={`tag ${solved ? 'tag-ok' : 'tag-grey'}`}>{solved ? `Em đã giải mã thành công · +${computePoints({ mathCorrect: s.mathCorrect, hintsUsed: s.hints.length, solved: true, hiddenWhenSolved: s.hiddenWhenSolved })} điểm` : 'Lượt này chưa đoán đúng – hãy đọc kĩ để lần sau giải mã nhé'}</p>
      <div className="discovery-card panel">
        <KeywordPicture k={k} showCredit />
        <h2>Ý nghĩa lịch sử</h2>
        <p className="discovery-text">{k.explanation}</p>
        {k.keyFacts.length > 0 && (
          <>
            <h3>Điều cần ghi nhớ</h3>
            <ul className="key-facts">{k.keyFacts.map((f, i) => <li key={i}>{f}</li>)}</ul>
          </>
        )}
      </div>
      <div className="panel quiz-card">
        <h2>Câu hỏi củng cố</h2>
        <p>{k.quiz.question}</p>
        <div className="q-options" role="radiogroup" aria-label="Chọn đáp án">
          {k.quiz.options.map((o, i) => {
            const cls = ['q-option', choice === i && 'selected', checked && i === k.quiz.answer && 'is-correct', checked && choice === i && i !== k.quiz.answer && 'is-wrong'].filter(Boolean).join(' ');
            return (
              <label key={i} className={cls}>
                <input type="radio" name="kw-quiz" checked={choice === i} disabled={checked} onChange={() => setChoice(i)} />
                <span className="letter" aria-hidden="true">{'ABCD'[i]}</span>
                <span>{o}</span>
                {checked && i === k.quiz.answer && <span className="verdict" style={{ color: 'var(--ok)' }}>✓ Đáp án đúng</span>}
              </label>
            );
          })}
        </div>
        {!checked ? (
          <button className="btn" style={{ marginTop: 12 }} disabled={choice === null} onClick={checkQuiz}>Kiểm tra</button>
        ) : (
          <div className={`feedback ${s.quizAnswer === k.quiz.answer ? 'ok' : 'bad'}`} role="status">
            <h4>{s.quizAnswer === k.quiz.answer ? '✓ Chính xác!' : 'Chưa đúng'}</h4>
            <p>{k.quiz.explanation}</p>
          </div>
        )}
      </div>
      <div className="btn-row discovery-actions">
        <button className="btn" onClick={onNext}>Khám phá tiếp</button>
        <button className="btn btn-secondary" onClick={remember} disabled={s.remembered}>{s.remembered ? '✓ Đã ghi nhớ' : 'Ghi nhớ từ khóa'}</button>
        <button className="btn btn-ghost" onClick={onExit}>Đổi chủ đề</button>
      </div>
      {!user && <p className="small muted" style={{ marginTop: 10 }}>Kết quả học thử được lưu tạm trên thiết bị này.</p>}
      {!user && <TrialInvite />}
      {k.sources.length > 0 && (
        <details className="small sources">
          <summary>Nguồn tham khảo</summary>
          <ul>{k.sources.map((u) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{u.replace(/^https?:\/\//, '').slice(0, 80)}</a></li>)}</ul>
        </details>
      )}
    </div>
  );
}
