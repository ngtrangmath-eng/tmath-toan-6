// Trang chơi chung của TMath Game World: chọn phạm vi → chơi (máy chủ chấm) → kết quả, xem lại, chơi lại.
import { Sprite } from '../games/ui/GameArt';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../data';
import { gameInfo } from '../games/catalog';
import { GAME_LEVEL_LABELS, OUTCOME_LABELS, type EngineGameId, type GameLevel, type GameMission, type GameRun, type PublicGameRun } from '../games/engine/types';
import { BADGES, accuracy } from '../games/engine/rules';
import { GameArt } from '../games/ui/GameArt';
import { ItemPrompt, OfflineBanner, PrefToggles, ShellBar, useRunApi, type RunApi } from '../games/ui/kit';
import { MathText } from '../components/MathText';
import { RobotTAssistant } from '../components/RobotT';
import { ErrorState, Loading } from '../components/States';
import { GRADES, type Curriculum } from '../domain/types';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../lib/hooks';
import { SpaceGame } from '../games/ui/SpaceGame';
import { MazeGame } from '../games/ui/MazeGame';
import { BuilderGame } from '../games/ui/BuilderGame';
import { RaceGame } from '../games/ui/RaceGame';
import { TowerGame } from '../games/ui/TowerGame';
import { MatchGame } from '../games/ui/MatchGame';
import { DetectiveGame } from '../games/ui/DetectiveGame';
import { play } from '../lib/sound';
import { NotFound } from './NotFound';

export interface GameProps { rapi: RunApi; onDone: () => void }

const COMPONENTS: Record<EngineGameId, (p: GameProps) => JSX.Element> = {
  'du-hanh-vu-tru': SpaceGame, 'me-cung': MazeGame, 'kien-truc-su': BuilderGame, 'duong-dua': RaceGame,
  'thap-thu-thach': TowerGame, 'ghep-doi': MatchGame, 'tham-tu': DetectiveGame,
};

interface ScopeChoice { grade: number; semesterId: string; chapterId: string; lessonId: string; learnedOnly: boolean; level: GameLevel }

/** Mỗi trò chơi một phiên trạng thái riêng (chuyển trò chơi không mang theo lượt của trò trước). */
export function GamePage() {
  const { gameId = '' } = useParams();
  return <GamePageInner key={gameId} gameId={gameId} />;
}

function GamePageInner({ gameId }: { gameId: string }) {
  const info = gameInfo(gameId);
  const { user } = useAuth();
  const toast = useToast();
  useTitle(info?.title ?? 'Trò chơi');
  const [params] = useSearchParams();
  const data = useAsync(async () => {
    const [cur, active, missions, progress, settings] = await Promise.all([
      api.getCurriculum(),
      info && info.id !== 'ruong-bi-mat' ? api.getActiveGameRun(info.id as EngineGameId) : Promise.resolve(null),
      api.listGameMissions(),
      user ? api.getStudentData().then((d) => d.progress).catch(() => []) : Promise.resolve([]),
      api.getGameSettings(),
    ]);
    return { cur, active, missions: missions.filter((m) => m.gameId === gameId), learned: progress.map((p) => p.lessonId), settings };
  }, [user?.id, gameId]);
  const [run, setRun] = useState<PublicGameRun | null>(null);
  const [result, setResult] = useState<GameRun | null>(null);
  const [lastScope, setLastScope] = useState<{ choice: ScopeChoice | null; missionId: string | null } | null>(null);

  useEffect(() => {
    const f = (e: Event) => toast((e as CustomEvent<string>).detail, 'error');
    window.addEventListener('tmath-toast', f);
    return () => window.removeEventListener('tmath-toast', f);
  }, [toast]);

  if (!info || info.id === 'ruong-bi-mat') return <NotFound />;
  if (data.loading) return <Loading label="Đang mở trò chơi…" />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const gid = info.id as EngineGameId;
  const Comp = COMPONENTS[gid];

  async function start(choice: ScopeChoice | null, missionId: string | null) {
    const cur = data.data!.cur;
    try {
      let lessonIds: string[] = [];
      if (choice) {
        const chapter = cur.chapters.find((c) => c.id === choice.chapterId);
        const allowed = (id: string) => !info!.lessons || info!.lessons.includes(id);
        const isLesson = (id: string) => cur.lessons.find((l) => l.id === id)?.kind === 'lesson';
        lessonIds = choice.lessonId ? [choice.lessonId] : (chapter?.lessonIds ?? []).filter((id) => isLesson(id) && allowed(id));
        if (!choice.lessonId && choice.learnedOnly) lessonIds = lessonIds.filter((id) => data.data!.learned.includes(id));
        if (!lessonIds.length) { toast(choice.learnedOnly ? 'Em chưa mở bài nào của chương này. Bỏ chọn “Chỉ bài em đã học” hoặc chọn một bài cụ thể.' : 'Hãy chọn bài học.', 'error'); return; }
      }
      const r = await api.startGameRun({ gameId: gid, grade: choice?.grade ?? 6, semesterId: choice?.semesterId || null, chapterId: choice?.chapterId || null, lessonIds, level: choice?.level ?? 'co-ban', missionId });
      setLastScope({ choice, missionId });
      setResult(null);
      setRun(r);
      play('unlock');
    } catch (e) { toast(errorText(e), 'error'); }
  }

  async function quit(r: PublicGameRun | GameRun) {
    if (!window.confirm('Dừng lượt chơi này? Kết quả đến lúc dừng vẫn được lưu là “Dừng giữa chừng”.')) return;
    try { const full = await api.finishGameRun(r.id, { abandon: true }); setRun(null); setResult(full); data.reload(); } catch (e) { toast(errorText(e), 'error'); }
  }

  if (result) {
    return <ResultView info={info} run={result} onReplay={lastScope ? () => start(lastScope.choice, lastScope.missionId) : null} onSetup={() => { setResult(null); data.reload(); }} />;
  }
  if (run) {
    return <PlayView key={run.id} run={run} title={info.title} Comp={Comp} onQuit={quit} onFinished={(full) => { setRun(null); setResult(full); }} />;
  }
  return (
    <SetupView info={info} cur={data.data.cur} learned={data.data.learned} missions={data.data.missions} active={data.data.active} user={!!user}
      preset={{ bai: params.get('bai'), chuong: params.get('chuong'), nv: params.get('nv') }}
      onResume={(r) => setRun(r)} onStart={start} />
  );
}

function PlayView({ run, title, Comp, onQuit, onFinished }: { run: PublicGameRun; title: string; Comp: (p: GameProps) => JSX.Element; onQuit: (r: PublicGameRun | GameRun) => void; onFinished: (r: GameRun) => void }) {
  const rapi = useRunApi(run, onFinished);
  return (
    <div className={`page gw-page gw-game-${run.gameId}`}>
      <ShellBar title={title} scope={run.scope.label} run={rapi.run} onQuit={() => onQuit(rapi.run)} />
      <OfflineBanner offline={rapi.offline} pending={rapi.pending} />
      {!run.userId && <p className="alert alert-info small">Em đang chơi thử khi chưa đăng nhập: kết quả không được lưu vào hồ sơ. <Link to="/dang-nhap">Đăng nhập</Link> để lưu tiến độ, huy hiệu.</p>}
      <Comp rapi={rapi} onDone={() => rapi.finished && onFinished(rapi.finished)} />
    </div>
  );
}

/* ---------------- Chọn phạm vi ---------------- */
function SetupView({ info, cur, learned, missions, active, user, preset, onResume, onStart }: {
  info: NonNullable<ReturnType<typeof gameInfo>>; cur: Curriculum; learned: string[]; missions: GameMission[]; active: PublicGameRun | null; user: boolean;
  preset: { bai: string | null; chuong: string | null; nv: string | null }; onResume: (r: PublicGameRun) => void; onStart: (c: ScopeChoice | null, missionId: string | null) => Promise<void>;
}) {
  const usable = (id: string) => !info.lessons || info.lessons.includes(id);
  const lessonOf = (id: string) => cur.lessons.find((l) => l.id === id);
  const firstChapter = cur.chapters.find((c) => c.lessonIds.some((id) => usable(id) && lessonOf(id)?.kind === 'lesson'));
  const presetLesson = preset.bai ? lessonOf(preset.bai) : null;
  const [c, setC] = useState<ScopeChoice>(() => {
    const chapterId = presetLesson?.chapterId ?? preset.chuong ?? firstChapter?.id ?? '';
    const sem = cur.semesters.find((s) => s.chapterIds.includes(chapterId)) ?? cur.semesters[0];
    return { grade: cur.grade, semesterId: sem?.id ?? '', chapterId, lessonId: presetLesson && usable(presetLesson.id) ? presetLesson.id : '', learnedOnly: learned.length > 0, level: 'co-ban' };
  });
  const [busy, setBusy] = useState(false);
  const semester = cur.semesters.find((s) => s.id === c.semesterId);
  const chapters = cur.chapters.filter((ch) => semester?.chapterIds.includes(ch.id) && ch.lessonIds.some((id) => lessonOf(id)?.kind === 'lesson'));
  const chapter = cur.chapters.find((ch) => ch.id === c.chapterId);
  const lessons = (chapter?.lessonIds ?? []).map(lessonOf).filter((l): l is NonNullable<typeof l> => !!l && l.kind === 'lesson');
  const wrongGrade = c.grade !== cur.grade;
  const go = async (m: string | null) => { setBusy(true); await onStart(m ? null : c, m); setBusy(false); };
  const presetMission = preset.nv ? missions.find((m) => m.id === preset.nv) : null;

  return (
    <div className="page gw-page">
      <div className="gw-setup">
        <section className="gw-setup-intro panel">
          <div className="gw-setup-art" aria-hidden="true"><GameArt id={info.id} size={180} /></div>
          <div>
            <p className="kicker"><Link to="/tro-choi">Trò chơi</Link> / {info.title}</p>
            <h1>{info.title}</h1>
            <p className="lead">{info.mechanic}</p>
            <h2 className="h4">Cách chơi</h2>
            <ol className="gw-howto">{info.howTo.map((h) => <li key={h}>{h}</li>)}</ol>
            <p className="small muted">Điều khiển: {info.controls}</p>
          </div>
        </section>
        <section className="panel gw-setup-form" aria-labelledby="pham-vi">
          <RobotTAssistant mood="huong-dan" title="Chọn phạm vi nhé!" size="sm" still>Trò chơi chỉ dùng câu hỏi của bài em chọn – không có câu vượt quá bài em đang học.</RobotTAssistant>
          {active && (
            <div className="alert alert-info">
              Em đang chơi dở một lượt ({active.scope.label}, {active.answers.length} lần trả lời).
              <div className="btn-row" style={{ marginTop: 8 }}><button className="btn btn-sm" onClick={() => onResume(active)}>Tiếp tục lượt đang chơi</button></div>
            </div>
          )}
          {missions.length > 0 && (
            <div className="gw-missions">
              <h2 className="h4">Nhiệm vụ thầy cô giao</h2>
              {(presetMission ? [presetMission, ...missions.filter((m) => m !== presetMission)] : missions).map((m) => (
                <div key={m.id} className="gw-mission">
                  <div><strong>{m.title}</strong><span className="small muted"> · {GAME_LEVEL_LABELS[m.level]}{m.timeLimitMin ? ` · ${m.timeLimitMin} phút` : ''}{m.dueDate ? ` · hạn ${new Date(m.dueDate).toLocaleDateString('vi-VN')}` : ''}</span>{m.note && <p className="small">{m.note}</p>}</div>
                  <button className="btn btn-sm" disabled={busy} onClick={() => go(m.id)}>Làm nhiệm vụ</button>
                </div>
              ))}
            </div>
          )}
          <h2 className="h4" id="pham-vi">Tự chọn phạm vi</h2>
          <div className="gw-form-grid">
            <div className="field"><label htmlFor="gw-grade">Khối lớp</label>
              <select id="gw-grade" value={c.grade} onChange={(e) => setC({ ...c, grade: Number(e.target.value) })}>
                {GRADES.map((g) => <option key={g} value={g}>Lớp {g}{g !== cur.grade ? ' – chưa có học liệu' : ''}</option>)}
              </select></div>
            <div className="field"><label htmlFor="gw-sem">Học kì</label>
              <select id="gw-sem" value={c.semesterId} disabled={wrongGrade} onChange={(e) => { const s = cur.semesters.find((x) => x.id === e.target.value); const ch = cur.chapters.find((x) => s?.chapterIds.includes(x.id) && x.lessonIds.length); setC({ ...c, semesterId: e.target.value, chapterId: ch?.id ?? '', lessonId: '' }); }}>
                {cur.semesters.map((s) => <option key={s.id} value={s.id} disabled={!s.chapterIds.length}>{s.title}{!s.chapterIds.length ? ' (chưa có bài)' : ''}</option>)}
              </select></div>
            <div className="field"><label htmlFor="gw-chapter">Chương</label>
              <select id="gw-chapter" value={c.chapterId} disabled={wrongGrade} onChange={(e) => setC({ ...c, chapterId: e.target.value, lessonId: '' })}>
                {chapters.map((ch) => <option key={ch.id} value={ch.id} disabled={!ch.lessonIds.some(usable)}>{ch.short}. {ch.title}{!ch.lessonIds.some(usable) ? ' – không dùng cho trò này' : ''}</option>)}
              </select></div>
            <div className="field"><label htmlFor="gw-lesson">Bài học</label>
              <select id="gw-lesson" value={c.lessonId} disabled={wrongGrade} onChange={(e) => setC({ ...c, lessonId: e.target.value })}>
                <option value="">Cả chương</option>
                {lessons.map((l) => <option key={l.id} value={l.id} disabled={!usable(l.id)}>Bài {l.number}. {l.title}{learned.includes(l.id) ? ' ✓' : ''}</option>)}
              </select></div>
          </div>
          {wrongGrade && <p className="alert alert-warn">TMath hiện mới có học liệu Toán {cur.grade}. Khi giáo viên nhập bài học lớp {c.grade}, trò chơi sẽ tự lấy câu hỏi của lớp đó. Em chọn lại Lớp {cur.grade} nhé.</p>}
          {user && !c.lessonId && <label className="check"><input type="checkbox" checked={c.learnedOnly} onChange={(e) => setC({ ...c, learnedOnly: e.target.checked })} /> Chỉ dùng những bài em đã mở học (đánh dấu ✓)</label>}
          <fieldset className="gw-levels"><legend>Mức độ</legend>
            {(['co-ban', 'van-dung', 'thu-thach'] as GameLevel[]).map((lv) => (
              <label key={lv} className={`gw-level${c.level === lv ? ' on' : ''}`}><input type="radio" name="gw-level" value={lv} checked={c.level === lv} onChange={() => setC({ ...c, level: lv })} />
                <strong>{GAME_LEVEL_LABELS[lv]}</strong><span className="small">{lv === 'co-ban' ? 'Nhận biết, tính toán trực tiếp' : lv === 'van-dung' ? 'Kết hợp nhiều bước' : 'Bài toán suy luận, phân hóa'}</span></label>
            ))}
          </fieldset>
          <div className="btn-row">
            <button className="btn" disabled={busy || wrongGrade} onClick={() => go(null)}>{busy ? 'Đang tạo màn chơi…' : 'Bắt đầu chơi'}</button>
            <PrefToggles />
          </div>
          {!user && <p className="small muted">Chưa đăng nhập: em vẫn chơi được, nhưng kết quả không lưu vào hồ sơ.</p>}
        </section>
      </div>
    </div>
  );
}

/* ---------------- Kết quả ---------------- */
function fmtTime(sec: number | null) {
  if (sec === null) return '—';
  const m = Math.floor(sec / 60), s = sec % 60;
  return m ? `${m} phút ${s} giây` : `${s} giây`;
}

function ResultView({ info, run, onReplay, onSetup }: { info: NonNullable<ReturnType<typeof gameInfo>>; run: GameRun; onReplay: (() => void) | null; onSetup: () => void }) {
  const { user } = useAuth();
  const nav = useNavigate();
  const history = useAsync(() => (user ? api.listMyGameRuns() : Promise.resolve([] as GameRun[])), [user?.id, run.id]);
  const won = run.outcome === 'thang';
  const prev = useMemo(() => (history.data ?? []).filter((h) => h.id !== run.id && h.gameId === run.gameId && h.scope.lessonIds.join() === run.scope.lessonIds.join() && h.startedAt < run.startedAt), [history.data, run]);
  const best = prev.length ? Math.max(...prev.map(accuracy)) : null;
  const acc = accuracy(run);
  useEffect(() => { play(won ? 'complete' : 'hint'); }, [won]);
  const answered = run.items.filter((it) => run.answers.some((a) => a.itemId === it.id));
  const skills = [...new Set(run.mistakes.map((m) => m.skill))];
  const lessonsToReview = [...new Set(run.mistakes.map((m) => m.lessonId).filter(Boolean))] as string[];
  const respText = (it: GameRun['items'][number], r: GameRun['answers'][number]['response']) =>
    it.kind === 'choice' ? (it.choices?.[r as number] ?? '') : it.kind === 'cells' ? `hình ${(r as number[]).length} ô` : String(r);
  return (
    <div className="page page-narrow gw-page">
      <section className={`panel gw-result ${won ? 'won' : 'lost'}`}>
        <RobotTAssistant mood={won ? 'chuc-mung' : 'dong-vien'} title={won ? 'Tuyệt vời!' : run.outcome === 'chua-hoan-thanh' ? 'Mình dừng ở đây nhé' : 'Chưa sao cả!'} size="sm">
          {won ? 'Em đã hoàn thành trò chơi. ' : run.outcome === 'het-gio' ? 'Hết thời gian của nhiệm vụ. ' : run.outcome === 'thua' ? 'Lần này chưa vượt qua. Xem lại lời giải rồi chơi lại – mỗi lần chơi em sẽ chắc kiến thức hơn. ' : 'Kết quả đến lúc dừng đã được lưu. '}
          {best !== null && (acc > best ? `Tỉ lệ đúng của em tăng từ ${Math.round(best * 100)}% lên ${Math.round(acc * 100)}% – tiến bộ rõ rệt!` : `Lần tốt nhất trước của em: ${Math.round(best * 100)}% câu đúng.`)}
        </RobotTAssistant>
        <h1 className="h2">{info.title}: {OUTCOME_LABELS[run.outcome]}</h1>
        <p className="muted">{run.scope.label}</p>
        <div className="gw-result-stats">
          <div><strong>{run.correct}</strong><span>lần trả lời đúng</span></div>
          <div><strong>{run.wrong}</strong><span>lần chưa đúng</span></div>
          <div><strong>{run.slotsDone}/{run.rules.slots}</strong><span>{run.rules.finalWord ? 'câu đã làm' : 'chặng hoàn thành'}</span></div>
          <div><strong>{fmtTime(run.durationSec)}</strong><span>thời gian</span></div>
          <div><strong>{run.points}</strong><span>điểm thưởng</span></div>
        </div>
        {run.rules.finalWord && (
          <p className={`gw-result-word ${won ? 'ok' : ''}`}>
            {won && run.solved ? <>Từ khóa bí mật: <strong>{run.solved.word}</strong>{run.solved.meaning ? ` – ${run.solved.meaning}` : ''}</>
              : <>Em chưa giải được mật mã lần này{(run.guesses ?? []).length ? <> (đã đoán: {(run.guesses ?? []).map((g) => g.text).join(', ')})</> : ''}. Từ khóa được giữ bí mật – chơi lại để thử sức nhé!</>}
          </p>
        )}
        {run.badges.length > 0 && (
          <div className="gw-badges" aria-label="Huy hiệu mới">
            {run.badges.map((b) => <div key={b.id} className="gw-badge"><span aria-hidden="true"><Sprite kind="badge" size={30} /></span><div><strong>{b.title}</strong><span className="small">{b.description}</span></div></div>)}
          </div>
        )}
        {!user && <p className="alert alert-info">Kết quả chơi thử không được lưu. <Link to="/dang-ky">Tạo tài khoản</Link> để lưu tiến độ và nhận huy hiệu.</p>}
        <div className="btn-row">
          {onReplay && <button className="btn" onClick={onReplay}>Chơi lại (câu hỏi mới)</button>}
          <button className="btn btn-secondary" onClick={onSetup}>Chọn phạm vi khác</button>
          <button className="btn btn-ghost" onClick={() => nav('/tro-choi')}>Về thư viện trò chơi</button>
        </div>
      </section>
      {(skills.length > 0 || lessonsToReview.length > 0) && (
        <section className="panel">
          <h2 className="h4">Nội dung cần luyện thêm</h2>
          <ul>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="btn-row">{lessonsToReview.map((l) => <Link key={l} className="btn btn-secondary btn-sm" to={`/tu-hoc/${l}`}>Ôn lại bài</Link>)}<Link className="btn btn-ghost btn-sm" to="/luyen-tap">Luyện tập thêm</Link></div>
        </section>
      )}
      <section className="panel">
        <h2 className="h4">Xem lại câu trả lời</h2>
        <ol className="gw-review">
          {answered.map((it) => {
            const tries = run.answers.filter((a) => a.itemId === it.id);
            const ok = tries.some((a) => a.correct);
            return (
              <li key={it.id} className={ok ? 'ok' : 'bad'}>
                <ItemPrompt item={it} compact />
                <p className="small">Em trả lời: {tries.map((t, i) => <span key={i} className={`tag ${t.correct ? 'tag-ok' : 'tag-bad'}`}>{t.skipped ? 'Bỏ qua' : <MathText text={respText(it, t.response) || '—'} />}</span>)}</p>
                {it.kind !== 'cells' && <p className="small">Đáp án đúng: <strong><MathText text={it.kind === 'choice' ? it.choices![it.answer as number] : String(it.answer)} /></strong></p>}
                <p className="small"><MathText text={it.explanation} /></p>
              </li>
            );
          })}
        </ol>
        {!answered.length && <p className="muted">Lượt này chưa có câu trả lời nào.</p>}
        <p className="small muted">Huy hiệu ghi nhận sự tiến bộ, kiên trì và độ chính xác của chính em ({Object.values(BADGES).map((b) => b.title).join(', ')}). Không có bảng xếp hạng, không tính điểm theo tốc độ.</p>
      </section>
    </div>
  );
}
