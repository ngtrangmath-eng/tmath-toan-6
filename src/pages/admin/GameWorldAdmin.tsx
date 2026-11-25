// Khu vực giáo viên – TMath Game World: nhiệm vụ theo lớp, trò chơi theo bài, dữ liệu trò chơi, mẫu câu hỏi, kết quả và báo cáo.
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../data';
import type { GameRunRow } from '../../data/api';
import { GAMES } from '../../games/catalog';
import { GENERATORS } from '../../games/engine/generators';
import { makeRng } from '../../games/engine/rng';
import { gameBankFilter } from '../../games/engine/compose';
import { GAME_LEVEL_LABELS, OUTCOME_LABELS, type CipherWord, type EngineGameId, type GameId, type GameLevel, type GameMission, type GamePair } from '../../games/engine/types';
import { MathText } from '../../components/MathText';
import { ConfirmButton } from '../../components/ConfirmButton';
import { Empty, ErrorState, Loading } from '../../components/States';
import { downloadText, toCsv } from '../../lib/csv';
import { errorText, useAsync, useToast } from '../../lib/hooks';

const ENGINE_GAMES = GAMES.filter((g) => g.id !== 'ruong-bi-mat');
const gameTitle = (id: string) => GAMES.find((g) => g.id === id)?.title ?? id;

function useBase() {
  return useAsync(async () => {
    const [cur, classes, qs] = await Promise.all([api.getCurriculum(), api.listClasses(), api.listQuestions()]);
    return { cur, classes, lessons: cur.lessons.filter((l) => l.kind === 'lesson'), qs };
  }, []);
}

/* ---------------- Nhiệm vụ theo lớp ---------------- */
const blankMission = (): Omit<GameMission, 'createdBy' | 'createdAt'> => ({ id: '', title: '', gameId: 'me-cung', classId: null, lessonIds: [], level: 'co-ban', questionIds: [], useGenerators: true, timeLimitMin: null, dueDate: null, note: '', status: 'published' });

export function Missions() {
  const toast = useToast();
  const base = useBase();
  const list = useAsync(() => api.listGameMissions(), []);
  const [edit, setEdit] = useState<Omit<GameMission, 'createdBy' | 'createdAt'> | null>(null);
  if (base.loading || list.loading) return <Loading />;
  if (base.error || !base.data) return <ErrorState error={base.error} onRetry={base.reload} />;
  const { classes, lessons, qs } = base.data;
  if (edit) {
    const info = GAMES.find((g) => g.id === edit.gameId)!;
    const usable = lessons.filter((l) => !info.lessons || info.lessons.includes(l.id));
    const bank = qs.filter((q) => gameBankFilter(q, edit.lessonIds));
    const save = async () => {
      try { await api.saveGameMission(edit); toast('Đã lưu nhiệm vụ'); setEdit(null); list.reload(); } catch (e) { toast(errorText(e), 'error'); }
    };
    return (
      <section className="panel stack" aria-label="Soạn nhiệm vụ">
        <h2 className="h3">{edit.id ? 'Sửa nhiệm vụ' : 'Tạo nhiệm vụ / thử thách cho lớp'}</h2>
        <div className="gw-form-grid">
          <div className="field"><label htmlFor="nv-title">Tên nhiệm vụ</label><input id="nv-title" value={edit.title} maxLength={120} onChange={(e) => setEdit({ ...edit, title: e.target.value })} placeholder="Ví dụ: Thoát mê cung ƯCLN" /></div>
          <div className="field"><label htmlFor="nv-game">Trò chơi</label>
            <select id="nv-game" value={edit.gameId} onChange={(e) => setEdit({ ...edit, gameId: e.target.value as EngineGameId, lessonIds: [] })}>{ENGINE_GAMES.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}</select></div>
          <div className="field"><label htmlFor="nv-class">Lớp</label>
            <select id="nv-class" value={edit.classId ?? ''} onChange={(e) => setEdit({ ...edit, classId: e.target.value || null })}>
              <option value="">Tất cả lớp của tôi</option>{classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div className="field"><label htmlFor="nv-level">Độ khó</label>
            <select id="nv-level" value={edit.level} onChange={(e) => setEdit({ ...edit, level: e.target.value as GameLevel })}>{(['co-ban', 'van-dung', 'thu-thach'] as GameLevel[]).map((l) => <option key={l} value={l}>{GAME_LEVEL_LABELS[l]}</option>)}</select></div>
          <div className="field"><label htmlFor="nv-time">Thời gian (phút, để trống: không giới hạn)</label><input id="nv-time" type="number" min={1} max={120} value={edit.timeLimitMin ?? ''} onChange={(e) => setEdit({ ...edit, timeLimitMin: e.target.value ? Number(e.target.value) : null })} /></div>
          <div className="field"><label htmlFor="nv-due">Hạn hoàn thành (tùy chọn)</label><input id="nv-due" type="date" value={edit.dueDate?.slice(0, 10) ?? ''} onChange={(e) => setEdit({ ...edit, dueDate: e.target.value || null })} /></div>
        </div>
        <fieldset className="field"><legend className="label">Bài học</legend>
          <div className="gw-check-grid">{usable.map((l) => (
            <label key={l.id} className="check"><input type="checkbox" checked={edit.lessonIds.includes(l.id)} onChange={(e) => setEdit({ ...edit, lessonIds: e.target.checked ? [...edit.lessonIds, l.id] : edit.lessonIds.filter((x) => x !== l.id), questionIds: [] })} /> Bài {l.number}. {l.title}</label>
          ))}</div></fieldset>
        <label className="check"><input type="checkbox" checked={edit.useGenerators} onChange={(e) => setEdit({ ...edit, useGenerators: e.target.checked })} /> Dùng thêm câu sinh tự động theo bài (đáp án do máy tính, xem ở tab “Mẫu sinh câu hỏi”)</label>
        {edit.lessonIds.length > 0 && (
          <fieldset className="field"><legend className="label">Chọn câu có sẵn trong ngân hàng (để trống: dùng tất cả câu phù hợp – {bank.length} câu)</legend>
            {bank.length ? <div className="gw-bank-list">{bank.map((q) => (
              <label key={q.id} className="check"><input type="checkbox" checked={edit.questionIds.includes(q.id)} onChange={(e) => setEdit({ ...edit, questionIds: e.target.checked ? [...edit.questionIds, q.id] : edit.questionIds.filter((x) => x !== q.id) })} />
                <span className="small"><MathText text={q.stem.map((b) => ('text' in b ? b.text : '')).join(' ').slice(0, 160)} /></span></label>
            ))}</div> : <p className="small muted">Các bài này chưa có câu trắc nghiệm/ trả lời ngắn được đánh dấu “dùng cho trò chơi”. Có thể đánh dấu trong Ngân hàng câu hỏi.</p>}
          </fieldset>
        )}
        <div className="field"><label htmlFor="nv-note">Lời nhắn cho học sinh</label><textarea id="nv-note" rows={2} maxLength={500} value={edit.note} onChange={(e) => setEdit({ ...edit, note: e.target.value })} /></div>
        <div className="btn-row"><button className="btn" onClick={save}>Lưu và giao nhiệm vụ</button><button className="btn btn-secondary" onClick={() => setEdit(null)}>Hủy</button></div>
      </section>
    );
  }
  const missions = list.data ?? [];
  return (
    <div className="stack">
      <div className="btn-row" style={{ justifyContent: 'space-between' }}>
        <p className="muted" style={{ margin: 0 }}>Nhiệm vụ cố định phạm vi bài, độ khó, bộ câu hỏi và thời gian. Học sinh trong lớp thấy nhiệm vụ ở thư viện trò chơi.</p>
        <button className="btn" onClick={() => setEdit(blankMission())}>Tạo nhiệm vụ</button>
      </div>
      {!missions.length ? <Empty title="Chưa có nhiệm vụ nào">Tạo nhiệm vụ để giao trò chơi cho lớp.</Empty> : (
        <div className="table-wrap"><table className="data">
          <thead><tr><th>Nhiệm vụ</th><th>Trò chơi</th><th>Lớp</th><th>Độ khó</th><th>Thời gian</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
          <tbody>{missions.map((m) => (
            <tr key={m.id}><td><strong>{m.title}</strong><div className="small muted">{m.lessonIds.length} bài · {m.questionIds.length ? `${m.questionIds.length} câu chọn sẵn` : 'tất cả câu phù hợp'}{m.useGenerators ? ' + câu sinh tự động' : ''}</div></td>
              <td>{gameTitle(m.gameId)}</td><td>{classes.find((c) => c.id === m.classId)?.name ?? 'Tất cả lớp'}</td><td>{GAME_LEVEL_LABELS[m.level]}</td><td>{m.timeLimitMin ? `${m.timeLimitMin} phút` : '—'}</td>
              <td>{m.status === 'published' ? <span className="tag tag-ok">Đang giao</span> : <span className="tag tag-warn">Đang ẩn</span>}</td>
              <td><div className="btn-row">
                <button className="btn btn-ghost btn-sm" onClick={() => setEdit(m)}>Sửa</button>
                <button className="btn btn-ghost btn-sm" onClick={async () => { try { await api.saveGameMission({ ...m, status: m.status === 'published' ? 'hidden' : 'published' }); list.reload(); } catch (e) { toast(errorText(e), 'error'); } }}>{m.status === 'published' ? 'Ẩn' : 'Giao lại'}</button>
                <ConfirmButton confirmText="Bấm lần nữa để xóa" onConfirm={async () => { await api.deleteGameMission(m.id); toast('Đã xóa nhiệm vụ (kết quả học sinh vẫn giữ)'); list.reload(); }}>Xóa</ConfirmButton>
              </div></td></tr>
          ))}</tbody></table></div>
      )}
    </div>
  );
}

/* ---------------- Trò chơi theo bài ---------------- */
export function LessonGames() {
  const toast = useToast();
  const base = useBase();
  const settings = useAsync(() => api.getGameSettings(), []);
  if (base.loading || settings.loading) return <Loading />;
  if (!base.data || !settings.data) return <ErrorState error={base.error ?? settings.error} />;
  const { lessons } = base.data;
  const lg = settings.data.lessonGames;
  return (
    <div className="stack">
      <p className="muted">Chọn trò chơi gợi ý ở cuối mỗi bài học (mục “Tiếp theo em nên…”) và trong thư viện. Trò chơi chỉ lấy câu hỏi của bài đó.</p>
      <div className="table-wrap"><table className="data">
        <thead><tr><th>Bài học</th>{GAMES.map((g) => <th key={g.id} className="small">{g.title}</th>)}</tr></thead>
        <tbody>{lessons.map((l) => (
          <tr key={l.id}><td>Bài {l.number}. {l.title}</td>
            {GAMES.map((g) => {
              const can = !g.lessons || g.lessons.includes(l.id);
              const on = (lg[l.id] ?? []).includes(g.id);
              return <td key={g.id} style={{ textAlign: 'center' }}><input type="checkbox" aria-label={`${g.title} cho Bài ${l.number}`} disabled={!can} checked={on && can}
                onChange={async (e) => { try { await api.saveLessonGames(l.id, (e.target.checked ? [...(lg[l.id] ?? []), g.id] : (lg[l.id] ?? []).filter((x) => x !== g.id)) as GameId[]); settings.reload(); } catch (er) { toast(errorText(er), 'error'); } }} /></td>;
            })}</tr>
        ))}</tbody></table></div>
    </div>
  );
}

/* ---------------- Dữ liệu trò chơi ---------------- */
export function GameData() {
  const toast = useToast();
  const base = useBase();
  const pairs = useAsync(() => api.listGamePairs({ includeAll: true }), []);
  const words = useAsync(() => api.listCipherWords({ includeAll: true }), []);
  const [pe, setPe] = useState<GamePair | null>(null);
  const [we, setWe] = useState<CipherWord | null>(null);
  if (base.loading || pairs.loading || words.loading) return <Loading />;
  if (!base.data) return <ErrorState error={base.error} />;
  const { lessons } = base.data;
  const lessonName = (id: string) => { const l = lessons.find((x) => x.id === id); return l ? `Bài ${l.number}` : id; };
  const statusTag = (s: string) => (s === 'published' ? <span className="tag tag-ok">Đang dùng</span> : s === 'draft' ? <span className="tag tag-warn">Nháp – chờ duyệt</span> : <span className="tag tag-grey">Đang ẩn</span>);
  const drafts = (pairs.data ?? []).filter((p) => p.status === 'draft');
  return (
    <div className="stack">
      <section className="panel stack" aria-labelledby="cap-ghep">
        <div className="btn-row" style={{ justifyContent: 'space-between' }}>
          <h2 className="h3" id="cap-ghep" style={{ margin: 0 }}>Cặp khái niệm – Ghép đôi thần tốc</h2>
          <div className="btn-row">
            {drafts.length > 0 && <button className="btn btn-secondary btn-sm" onClick={async () => { for (const p of drafts) await api.saveGamePair({ ...p, status: 'published' }); toast(`Đã duyệt ${drafts.length} cặp`); pairs.reload(); }}>Duyệt tất cả {drafts.length} cặp nháp</button>}
            <button className="btn btn-sm" onClick={() => setPe({ id: '', left: '', right: '', lessonId: lessons[0]?.id ?? '', level: 'co-ban', explanation: '', status: 'published', origin: 'giao-vien' })}>Thêm cặp</button>
          </div>
        </div>
        <p className="small muted">Cặp do trợ lý soạn ở trạng thái <strong>nháp</strong>: học sinh chỉ gặp sau khi thầy cô duyệt. Ngoài các cặp này, Ghép đôi còn dùng dạng rút gọn của câu sinh tự động (phép tính ↔ kết quả). Viết công thức trong dấu $…$.</p>
        {pe && (
          <div className="panel stack">
            <div className="gw-form-grid">
              <div className="field"><label htmlFor="pe-l">Thẻ trái</label><input id="pe-l" value={pe.left} onChange={(e) => setPe({ ...pe, left: e.target.value })} /></div>
              <div className="field"><label htmlFor="pe-r">Thẻ phải</label><input id="pe-r" value={pe.right} onChange={(e) => setPe({ ...pe, right: e.target.value })} /></div>
              <div className="field"><label htmlFor="pe-b">Bài</label><select id="pe-b" value={pe.lessonId} onChange={(e) => setPe({ ...pe, lessonId: e.target.value })}>{lessons.map((l) => <option key={l.id} value={l.id}>Bài {l.number}. {l.title}</option>)}</select></div>
              <div className="field"><label htmlFor="pe-s">Trạng thái</label><select id="pe-s" value={pe.status} onChange={(e) => setPe({ ...pe, status: e.target.value as GamePair['status'] })}><option value="published">Đang dùng</option><option value="draft">Nháp</option><option value="hidden">Ẩn</option></select></div>
            </div>
            <div className="field"><label htmlFor="pe-e">Giải thích</label><input id="pe-e" value={pe.explanation} onChange={(e) => setPe({ ...pe, explanation: e.target.value })} /></div>
            <p className="small">Xem trước: <MathText text={pe.left || '…'} /> ↔ <MathText text={pe.right || '…'} /></p>
            <div className="btn-row"><button className="btn btn-sm" onClick={async () => { try { await api.saveGamePair(pe); toast('Đã lưu cặp'); setPe(null); pairs.reload(); } catch (e) { toast(errorText(e), 'error'); } }}>Lưu cặp</button><button className="btn btn-secondary btn-sm" onClick={() => setPe(null)}>Hủy</button></div>
          </div>
        )}
        <div className="table-wrap"><table className="data">
          <thead><tr><th>Thẻ trái</th><th>Thẻ phải</th><th>Bài</th><th>Nguồn</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
          <tbody>{(pairs.data ?? []).map((p) => (
            <tr key={p.id}><td><MathText text={p.left} /></td><td><MathText text={p.right} /></td><td className="small">{lessonName(p.lessonId)}</td>
              <td className="small">{p.status === 'published' ? 'Đã duyệt' : p.origin === 'tro-ly' ? 'Trợ lý soạn' : 'Giáo viên'}</td><td>{statusTag(p.status)}</td>
              <td><div className="btn-row"><button className="btn btn-ghost btn-sm" onClick={() => setPe(p)}>Sửa</button>
                {p.status !== 'published' && <button className="btn btn-ghost btn-sm" onClick={async () => { await api.saveGamePair({ ...p, status: 'published' }); pairs.reload(); }}>Duyệt</button>}
                <ConfirmButton confirmText="Bấm lần nữa để xóa" onConfirm={async () => { await api.deleteGamePair(p.id); pairs.reload(); }}>Xóa</ConfirmButton></div></td></tr>
          ))}</tbody></table></div>
      </section>

      <section className="panel stack" aria-labelledby="tu-mat-ma">
        <div className="btn-row" style={{ justifyContent: 'space-between' }}>
          <h2 className="h3" id="tu-mat-ma" style={{ margin: 0 }}>Từ khóa – Thám tử mật mã</h2>
          <button className="btn btn-sm" onClick={() => setWe({ id: '', word: '', lessonId: lessons[0]?.id ?? '', meaning: '', status: 'published', origin: 'giao-vien' })}>Thêm từ khóa</button>
        </div>
        <p className="small muted">Từ khóa 2–12 chữ cái (có dấu). Mỗi chữ cái được mở bằng một câu hỏi Toán của bài; học sinh trả lời sai hoặc bỏ qua sẽ mất chữ đó.</p>
        {we && (
          <div className="panel stack">
            <div className="gw-form-grid">
              <div className="field"><label htmlFor="we-w">Từ khóa</label><input id="we-w" value={we.word} onChange={(e) => setWe({ ...we, word: e.target.value })} /></div>
              <div className="field"><label htmlFor="we-b">Bài</label><select id="we-b" value={we.lessonId} onChange={(e) => setWe({ ...we, lessonId: e.target.value })}>{lessons.map((l) => <option key={l.id} value={l.id}>Bài {l.number}. {l.title}</option>)}</select></div>
            </div>
            <div className="field"><label htmlFor="we-m">Ý nghĩa (hiện khi phá án)</label><input id="we-m" value={we.meaning} onChange={(e) => setWe({ ...we, meaning: e.target.value })} /></div>
            <div className="btn-row"><button className="btn btn-sm" onClick={async () => { try { await api.saveCipherWord(we); toast('Đã lưu từ khóa'); setWe(null); words.reload(); } catch (e) { toast(errorText(e), 'error'); } }}>Lưu</button><button className="btn btn-secondary btn-sm" onClick={() => setWe(null)}>Hủy</button></div>
          </div>
        )}
        <div className="table-wrap"><table className="data">
          <thead><tr><th>Từ khóa</th><th>Bài</th><th>Ý nghĩa</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
          <tbody>{(words.data ?? []).map((w) => (
            <tr key={w.id}><td><strong>{w.word}</strong></td><td className="small">{lessonName(w.lessonId)}</td><td className="small">{w.meaning}</td><td>{statusTag(w.status)}</td>
              <td><div className="btn-row"><button className="btn btn-ghost btn-sm" onClick={() => setWe(w)}>Sửa</button>
                <button className="btn btn-ghost btn-sm" onClick={async () => { await api.saveCipherWord({ ...w, status: w.status === 'published' ? 'hidden' : 'published' }); words.reload(); }}>{w.status === 'published' ? 'Ẩn' : 'Dùng'}</button>
                <ConfirmButton confirmText="Bấm lần nữa để xóa" onConfirm={async () => { await api.deleteCipherWord(w.id); words.reload(); }}>Xóa</ConfirmButton></div></td></tr>
          ))}</tbody></table></div>
      </section>
    </div>
  );
}

/* ---------------- Mẫu sinh câu hỏi ---------------- */
export function Generators() {
  const toast = useToast();
  const base = useBase();
  const settings = useAsync(() => api.getGameSettings(), []);
  const [seed, setSeed] = useState(1);
  if (base.loading || settings.loading) return <Loading />;
  if (!base.data || !settings.data) return <ErrorState error={base.error ?? settings.error} />;
  const off = new Set(settings.data.disabledGenerators);
  const { lessons } = base.data;
  return (
    <div className="stack">
      <p className="muted">Mỗi mẫu tạo câu hỏi mới theo đúng bài, đáp số do máy tính và đã được kiểm thử tự động (tính lại đáp án độc lập trên hàng nghìn câu). Thầy cô xem ví dụ và tắt mẫu không muốn dùng.</p>
      <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => setSeed((s) => s + 1)}>Xem ví dụ khác</button>
      {lessons.map((l) => {
        const gs = GENERATORS.filter((g) => g.lessonId === l.id);
        if (!gs.length) return null;
        return (
          <section key={l.id} className="panel">
            <h3 className="h4">Bài {l.number}. {l.title}</h3>
            <ul className="gw-gen-list">{gs.map((g) => {
              const q = g.make(makeRng(`${g.id}-${seed}`));
              return (
                <li key={g.id}>
                  <label className="check"><input type="checkbox" checked={!off.has(g.id)} onChange={async (e) => { try { await api.setGeneratorEnabled(g.id, e.target.checked); settings.reload(); } catch (er) { toast(errorText(er), 'error'); } }} />
                    <strong>{g.title}</strong> <span className="tag tag-grey">{GAME_LEVEL_LABELS[g.level]}</span></label>
                  <p className="small">Ví dụ: <MathText text={q.prompt} /> → <strong><MathText text={q.display ?? `$${q.value}$`} /></strong></p>
                </li>
              );
            })}</ul>
          </section>
        );
      })}
    </div>
  );
}

/* ---------------- Kết quả và báo cáo ---------------- */
export function RunResults() {
  const base = useBase();
  const [classId, setClassId] = useState('');
  const [gameId, setGameId] = useState<EngineGameId | ''>('');
  const [missionId, setMissionId] = useState('');
  const [anon, setAnon] = useState(false);
  const missions = useAsync(() => api.listGameMissions(), []);
  const cls = classId || base.data?.classes[0]?.id || '';
  const rows = useAsync<GameRunRow[]>(() => (cls ? api.gameRunReport({ classId: cls, gameId, missionId }) : Promise.resolve([])), [cls, gameId, missionId]);
  const summary = useMemo(() => {
    const m = new Map<string, { name: string; code: string; plays: number; won: number; correct: number; wrong: number; points: number; skills: Map<string, number> }>();
    for (const r of rows.data ?? []) {
      const s = m.get(r.student.id) ?? { name: r.student.displayName, code: r.student.studentCode ?? '', plays: 0, won: 0, correct: 0, wrong: 0, points: 0, skills: new Map() };
      s.plays++; if (r.outcome === 'thang') s.won++; s.correct += r.correct; s.wrong += r.wrong; s.points += r.points;
      for (const k of r.skillsToReview) s.skills.set(k, (s.skills.get(k) ?? 0) + 1);
      m.set(r.student.id, s);
    }
    return [...m.values()];
  }, [rows.data]);
  if (base.loading) return <Loading />;
  if (!base.data) return <ErrorState error={base.error} />;
  const { classes } = base.data;
  if (!classes.length) return <Empty title="Chưa có lớp">Tạo lớp trong mục Lớp học để xem kết quả.</Empty>;
  const name = (i: number, r: { name: string; code: string }) => (anon ? `Học sinh ${i + 1}` : `${r.name}${r.code ? ` (${r.code})` : ''}`);
  const exportCsv = () => {
    const ids = new Map<string, number>();
    const head = ['Học sinh', 'Trò chơi', 'Phạm vi', 'Mức độ', 'Nhiệm vụ', 'Kết quả', 'Đúng', 'Sai', 'Điểm thưởng', 'Thời gian (giây)', 'Bắt đầu', 'Huy hiệu', 'Cần luyện thêm'];
    const body = (rows.data ?? []).map((r) => {
      if (!ids.has(r.student.id)) ids.set(r.student.id, ids.size);
      return [anon ? `Học sinh ${ids.get(r.student.id)! + 1}` : `${r.student.displayName} (${r.student.studentCode ?? ''})`, gameTitle(r.gameId), r.scopeLabel, GAME_LEVEL_LABELS[r.level], r.missionTitle ?? '', OUTCOME_LABELS[r.outcome], r.correct, r.wrong, r.points, r.durationSec, new Date(r.startedAt).toLocaleString('vi-VN'), r.badges.join('; '), r.skillsToReview.join('; ')];
    });
    downloadText(`TMath_tro-choi_${classes.find((c) => c.id === cls)?.name ?? ''}${anon ? '_an-danh' : ''}.csv`, toCsv([head, ...body]));
  };
  return (
    <div className="stack">
      <div className="gw-filters">
        <div className="field"><label htmlFor="rr-class">Lớp</label><select id="rr-class" value={cls} onChange={(e) => setClassId(e.target.value)}>{classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="field"><label htmlFor="rr-game">Trò chơi</label><select id="rr-game" value={gameId} onChange={(e) => setGameId(e.target.value as EngineGameId | '')}><option value="">Tất cả</option>{ENGINE_GAMES.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}</select></div>
        <div className="field"><label htmlFor="rr-mission">Nhiệm vụ</label><select id="rr-mission" value={missionId} onChange={(e) => setMissionId(e.target.value)}><option value="">Tất cả lượt chơi</option>{(missions.data ?? []).map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}</select></div>
        <label className="check" style={{ alignSelf: 'end' }}><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Ẩn tên học sinh</label>
      </div>
      <p className="small muted">Kết quả do máy chủ chấm. Đây là minh chứng tự học, không phải điểm kiểm tra chính thức. Kết quả Cái rương bí mật xem ở tab riêng.</p>
      {rows.loading ? <Loading /> : !summary.length ? <Empty title="Chưa có lượt chơi">Học sinh lớp này chưa chơi trò chơi nào phù hợp bộ lọc.</Empty> : (
        <>
          <div className="table-wrap"><table className="data">
            <thead><tr><th>Học sinh</th><th>Lượt chơi</th><th>Hoàn thành</th><th>Đúng / sai</th><th>Điểm thưởng</th><th>Cần luyện thêm</th></tr></thead>
            <tbody>{summary.map((s, i) => (
              <tr key={i}><td>{name(i, s)}</td><td>{s.plays}</td><td>{s.won}</td><td>{s.correct} / {s.wrong}</td><td>{s.points}</td>
                <td className="small">{[...s.skills.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${k} (${v})`).join('; ') || '—'}</td></tr>
            ))}</tbody></table></div>
          <button className="btn btn-secondary" style={{ alignSelf: 'flex-start' }} onClick={exportCsv}>Xuất CSV báo cáo trò chơi</button>
          <details><summary>Chi tiết từng lượt ({rows.data?.length})</summary>
            <div className="table-wrap"><table className="data">
              <thead><tr><th>Học sinh</th><th>Trò chơi</th><th>Phạm vi</th><th>Kết quả</th><th>Đúng/sai</th><th>Thời gian</th><th>Lúc</th></tr></thead>
              <tbody>{(rows.data ?? []).map((r) => {
                const idx = summary.findIndex((s) => s.name === r.student.displayName && s.code === (r.student.studentCode ?? ''));
                return <tr key={r.runId}><td>{anon ? `Học sinh ${idx + 1}` : r.student.displayName}</td><td>{gameTitle(r.gameId)}{r.missionTitle ? <div className="small muted">{r.missionTitle}</div> : null}</td><td className="small">{r.scopeLabel}</td>
                  <td>{OUTCOME_LABELS[r.outcome]}</td><td>{r.correct}/{r.wrong}</td><td>{r.durationSec ?? '—'} giây</td><td className="small">{new Date(r.startedAt).toLocaleString('vi-VN')}</td></tr>;
              })}</tbody></table></div>
          </details>
        </>
      )}
      <p className="small">Xem hồ sơ từng học sinh trong <Link to="/quan-tri/lop-hoc">Lớp học</Link>.</p>
    </div>
  );
}
