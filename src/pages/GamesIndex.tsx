// Thư viện TMath Game World: 8 trò chơi (mỗi thẻ đều mở trò chơi thật), nhiệm vụ của lớp, tiến độ và huy hiệu của chính em.
import { Sprite } from '../games/ui/GameArt';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../data';
import { GAMES, type GameInfo } from '../games/catalog';
import { BADGES, accuracy } from '../games/engine/rules';
import { GAME_LEVEL_LABELS, type GameRun } from '../games/engine/types';
import { GameArt } from '../games/ui/GameArt';
import { PrefToggles } from '../games/ui/kit';
import { Loading } from '../components/States';
import { PageHero } from '../components/PageHero';
import { IconPlay } from '../components/Icons';
import { GRADES } from '../domain/types';
import { useAsync, useAuth, useTitle } from '../lib/hooks';

export function GamesIndex() {
  useTitle('Trò chơi');
  const { user } = useAuth();
  const data = useAsync(async () => {
    const [cur, runs, chest, missions, keywords] = await Promise.all([
      api.getCurriculum(),
      user ? api.listMyGameRuns().catch(() => [] as GameRun[]) : Promise.resolve([] as GameRun[]),
      user ? api.getStudentData().then((d) => d.games).catch(() => []) : Promise.resolve([]),
      api.listGameMissions(),
      api.listKeywords(),
    ]);
    return { cur, runs, chest, missions, keywords };
  }, [user?.id]);
  const [grade, setGrade] = useState(6);
  const [chapter, setChapter] = useState('');
  const stats = useMemo(() => {
    const m: Record<string, { plays: number; won: number; best: number | null }> = {};
    for (const r of data.data?.runs ?? []) {
      const s = (m[r.gameId] ??= { plays: 0, won: 0, best: null });
      s.plays++; if (r.outcome === 'thang') s.won++;
      if (r.answers.length) s.best = Math.max(s.best ?? 0, accuracy(r));
    }
    const chest = data.data?.chest ?? [];
    if (chest.length) m['ruong-bi-mat'] = { plays: chest.length, won: chest.filter((g) => g.details?.solved).length, best: null };
    return m;
  }, [data.data]);
  if (data.loading || !data.data) return <Loading />;
  const { cur, runs, missions, keywords } = data.data;
  const badgeCount = new Map<string, number>();
  for (const r of runs) for (const b of r.badges) badgeCount.set(b.id, (badgeCount.get(b.id) ?? 0) + 1);
  const chapterLessons = chapter ? cur.chapters.find((c) => c.id === chapter)?.lessonIds ?? [] : null;
  const fits = (g: GameInfo) => !chapterLessons || !g.lessons || g.lessons.some((l) => chapterLessons.includes(l));
  const list = GAMES.filter(fits);

  return (
    <div className="page gw-library">
      <PageHero kicker="TMath Game World" title="Thư viện trò chơi Toán học" tone="violet"
        robot={{ mood: 'chao', title: 'Cùng Robot T chinh phục Toán!', text: 'Mỗi trò chơi một cách chơi riêng – câu hỏi lấy đúng bài em chọn. Sai thì xem lời giải và chơi lại nhé.' }}
        lead="8 trò chơi củng cố kiến thức. Không có bảng xếp hạng công khai, không tính điểm theo tốc độ, không vật phẩm mua bằng tiền. Kết quả trò chơi giúp em tự ôn tập – không thay cho bài kiểm tra.">
        <PrefToggles />
      </PageHero>

      {missions.length > 0 && (
        <section className="panel gw-mission-list" aria-labelledby="nv-lop">
          <h2 className="h3" id="nv-lop">Nhiệm vụ thầy cô giao</h2>
          <ul>
            {missions.map((m) => {
              const g = GAMES.find((x) => x.id === m.gameId);
              const done = runs.some((r) => r.missionId === m.id && r.outcome === 'thang');
              return (
                <li key={m.id}>
                  <div><strong>{m.title}</strong><span className="small muted"> · {g?.title} · {GAME_LEVEL_LABELS[m.level]}{m.timeLimitMin ? ` · ${m.timeLimitMin} phút` : ''}</span></div>
                  {done ? <span className="tag tag-ok">Đã hoàn thành</span> : <span className="tag tag-warn">Chưa hoàn thành</span>}
                  <Link className="btn btn-sm" to={`${g?.route}?nv=${m.id}`}>Làm nhiệm vụ</Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="gw-filters" role="group" aria-label="Lọc trò chơi">
        <div className="field"><label htmlFor="lib-grade">Khối lớp</label>
          <select id="lib-grade" value={grade} onChange={(e) => setGrade(Number(e.target.value))}>{GRADES.map((g) => <option key={g} value={g}>Lớp {g}</option>)}</select></div>
        <div className="field"><label htmlFor="lib-chapter">Chủ đề</label>
          <select id="lib-chapter" value={chapter} onChange={(e) => setChapter(e.target.value)} disabled={grade !== cur.grade}>
            <option value="">Tất cả chương</option>
            {cur.chapters.filter((c) => c.lessonIds.length).map((c) => <option key={c.id} value={c.id}>{c.short}. {c.title}</option>)}
          </select></div>
      </div>
      {grade !== cur.grade && <p className="alert alert-warn">TMath chưa có học liệu Toán lớp {grade}. Các trò chơi đã sẵn sàng cho lớp 6–9 về kĩ thuật; khi giáo viên nhập bài học lớp {grade}, câu hỏi sẽ tự xuất hiện. Hiện em chơi được với nội dung Toán 6.</p>}

      <div className="gw-cards">
        {list.map((g) => {
          const st = stats[g.id];
          return (
            <article key={g.id} className={`gw-card-game tone-${g.tone}`}>
              <div className="gw-card-art" aria-hidden="true"><GameArt id={g.id} size={150} /></div>
              <div className="gw-card-body">
                <h2 className="h3">{g.title}</h2>
                <p className="gw-tagline">{g.tagline}</p>
                <p className="small">{g.mechanic}</p>
                <ul className="gw-chips">
                  <li><span>Chủ đề</span>{g.topics}</li>
                  <li><span>Lớp</span>Toán {cur.grade}{g.grades.length > 1 ? ' (sẵn sàng 6–9)' : ''}</li>
                  <li><span>Độ khó</span>{g.id === 'ruong-bi-mat' ? 'Theo bài' : 'Cơ bản · Vận dụng · Thử thách'}</li>
                  <li><span>Tiến độ</span>{user ? (st ? `${st.plays} lượt · ${st.won} lần hoàn thành${st.best !== null ? ` · đúng tốt nhất ${Math.round(st.best * 100)}%` : ''}` : 'Chưa chơi') : 'Đăng nhập để lưu'}</li>
                </ul>
                {g.id === 'ruong-bi-mat' && <p className="small muted">{keywords.length} từ khóa lịch sử đã kiểm chứng nguồn.</p>}
                <Link className="btn" to={g.route}><IconPlay size={18} />Chơi ngay</Link>
              </div>
            </article>
          );
        })}
      </div>

      <section className="panel gw-my-badges" aria-labelledby="huy-hieu">
        <h2 className="h3" id="huy-hieu">Huy hiệu của em</h2>
        {!user ? <p className="muted">Đăng nhập để nhận và lưu huy hiệu. Huy hiệu chỉ em và thầy cô của lớp em xem được.</p> : (
          <div className="gw-badges">
            {Object.entries(BADGES).map(([id, b]) => (
              <div key={id} className={`gw-badge${badgeCount.has(id) ? '' : ' locked'}`}><span aria-hidden="true"><Sprite kind={badgeCount.has(id) ? 'badge' : 'lock'} size={30} /></span>
                <div><strong>{b.title}{(badgeCount.get(id) ?? 0) > 1 ? ` ×${badgeCount.get(id)}` : ''}</strong><span className="small">{b.description}</span></div></div>
            ))}
          </div>
        )}
        {user && runs.length > 0 && <p className="small">Xem toàn bộ lịch sử chơi, lỗi sai thường gặp trong <Link to="/ho-so?tab=ket-qua">Hồ sơ cá nhân</Link>.</p>}
      </section>
    </div>
  );
}
