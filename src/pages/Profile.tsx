import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../data';
import { chestStats, computeBadges, lessonAccuracy, localDate, recommend, selfLearningIndicators, weekStart, type StudentData } from '../domain/insights';
import { CONFIDENCE_LABELS, GRADES, ROLE_LABELS, type Confidence, type Curriculum, type Goal, type Journal, type Question, type User } from '../domain/types';
import { ErrorState, Loading } from '../components/States';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../lib/hooks';
import { STATUS_LABEL } from './LearnIndex';
import { ConfirmButton } from '../components/ConfirmButton';
import { Star3D } from '../components/Illustrations';
import { CopyCodeButton, StudentIdCard } from '../components/StudentIdCard';
import { AvatarPicker } from '../components/Avatars';
import { RecoveryBox } from './Auth';
import { IconLock, IconStar } from '../components/Icons';
import { RobotTAssistant } from '../components/RobotT';
import { LearningPathCard, StudyStreakCard } from '../components/LearningJourney';
import { StudentAssignments } from '../components/StudentAssignments';
import { gameInfo } from '../games/catalog';
import { accuracy } from '../games/engine/rules';
import { GAME_LEVEL_LABELS, OUTCOME_LABELS, type GameRun } from '../games/engine/types';

/** Robot T thông báo thành tích và tiến bộ (số liệu thật từ hồ sơ). */
function ProfileRobot({ d, total }: { d: StudentData; total: number }) {
  const earned = computeBadges(d).filter((b) => b.earned);
  const done = d.progress.filter((p) => p.status === 'completed' || p.status === 'needs_review').length;
  const has = earned.length > 0 || done > 0;
  return (
    <RobotTAssistant className="profile-robot" mood={has ? 'chuc-mung' : 'chao'} still title={has ? 'Em đang tiến bộ!' : 'Bắt đầu hành trình nào!'}>
      {has
        ? `Em đã hoàn thành ${done}/${total} bài và đạt ${earned.length} huy hiệu${earned.length ? ` (mới nhất: ${earned[earned.length - 1].title})` : ''}. Tiếp tục nhé!`
        : 'Hồ sơ của em sẽ tự cập nhật sau mỗi bài học, lượt luyện tập, bài kiểm tra và trò chơi.'}
    </RobotTAssistant>
  );
}

const TABS = [
  ['tong-quan', 'Tổng quan'],
  ['tien-do', 'Tiến độ học tập'],
  ['ket-qua', 'Kết quả học tập'],
  ['nhat-ky', 'Nhật ký tự học'],
  ['muc-tieu', 'Mục tiêu của em'],
  ['thanh-tich', 'Thành tích'],
  ['thong-tin', 'Thông tin cá nhân'],
] as const;
type Tab = (typeof TABS)[number][0];

export function Profile() {
  useTitle('Hồ sơ cá nhân');
  const { user } = useAuth();
  const data = useAsync(async () => {
    const [d, cur, qs, notices, assessments] = await Promise.all([api.getStudentData(), api.getCurriculum(), api.listQuestions(), api.listMyNotices(), api.listAssessments()]);
    return { d, cur, qs, notices, assessments };
  }, [user?.id]);
  if (data.loading) return <Loading label="Đang mở hồ sơ…" />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  return (
    <div className="page">
      <StudentIdCard user={data.data.d.user} actions={data.data.d.user.role === 'student' ? (
        <>
          {data.data.d.user.studentCode && <CopyCodeButton code={data.data.d.user.studentCode} />}
          <Link className="btn btn-sm" to="/tham-gia-lop">{data.data.d.user.classId ? 'Chuyển lớp' : 'Tham gia lớp học'}</Link>
        </>
      ) : undefined} />
      {data.data.d.user.role === 'student' && <ProfileRobot d={data.data.d} total={data.data.cur.lessons.filter((l) => l.status === 'published').length} />}
      <ProfileView {...data.data} onChange={data.reload} readOnly={false} />
      {data.data.d.user.role === 'student' && <StudentAssignments notices={data.data.notices} assessments={data.data.assessments} data={data.data.d} cur={data.data.cur} />}
    </div>
  );
}

interface ViewProps {
  d: StudentData & { user: User };
  cur: Curriculum;
  qs: Question[];
  onChange: () => void;
  readOnly: boolean;
}

export function ProfileView({ d, cur, qs, onChange, readOnly }: ViewProps) {
  const [params, setParams] = useSearchParams();
  const tab = (TABS.find(([k]) => k === params.get('tab'))?.[0] ?? 'tong-quan') as Tab;
  const visible = readOnly ? TABS.filter(([k]) => k !== 'thong-tin') : TABS;
  const select = (k: Tab) => { const p = new URLSearchParams(params); p.set('tab', k); p.delete('bai'); setParams(p, { replace: true }); };
  const qLesson = (id: string) => qs.find((q) => q.id === id)?.lessonId ?? null;
  const title = (id: string | null) => (id ? cur.lessons.find((l) => l.id === id)?.title ?? id : '');

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Mục trong hồ sơ">
        {visible.map(([k, label]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => select(k)}>{label}</button>)}
      </div>
      <div role="tabpanel">
        {tab === 'tong-quan' && <><div className="learning-dashboard"><LearningPathCard cur={cur} progress={d.progress} /><StudyStreakCard data={d} /></div><Overview d={d} cur={cur} qLesson={qLesson} readOnly={readOnly} /></>}
        {tab === 'tien-do' && <ProgressTab d={d} cur={cur} />}
        {tab === 'ket-qua' && <Results d={d} qLesson={qLesson} title={title} />}
        {tab === 'nhat-ky' && <Journals d={d} cur={cur} onChange={onChange} readOnly={readOnly} preset={params.get('bai')} title={title} />}
        {tab === 'muc-tieu' && <Goals d={d} cur={cur} onChange={onChange} readOnly={readOnly} title={title} />}
        {tab === 'thanh-tich' && <Badges d={d} />}
        {tab === 'thong-tin' && !readOnly && <Account user={d.user} onSaved={onChange} />}
      </div>
    </>
  );
}

function Overview({ d, cur, qLesson, readOnly }: { d: StudentData & { user: User }; cur: Curriculum; qLesson: (id: string) => string | null; readOnly: boolean }) {
  const ind = selfLearningIndicators(d);
  const recs = recommend(d, cur, qLesson);
  const total = cur.lessons.filter((l) => l.status === 'published').length;
  const done = d.progress.filter((p) => p.status === 'completed' || p.status === 'needs_review').length;
  const activity = [
    ...d.progress.map((p) => ({ at: p.lastOpenedAt, t: `Mở bài “${cur.lessons.find((l) => l.id === p.lessonId)?.title ?? p.lessonId}”` })),
    ...d.attempts.filter((a) => a.submittedAt).map((a) => ({ at: a.submittedAt!, t: `${a.title}: ${a.score}/${a.maxScore}` })),
    ...d.journals.map((j) => ({ at: j.createdAt, t: 'Viết nhật ký tự học' })),
    ...d.games.map((g) => ({ at: g.finishedAt, t: g.details ? `Cái rương bí mật: ${g.details.solved ? 'giải mã' : 'khám phá'} “${g.details.keyword}” (+${g.details.points} điểm)` : `Kho báu Toán học: mở ${g.score}/${g.maxScore} rương` })),
    ...(d.gameRuns ?? []).map((r) => ({ at: r.finishedAt ?? r.startedAt, t: `${gameInfo(r.gameId)?.title ?? 'Trò chơi'}: ${OUTCOME_LABELS[r.outcome].toLowerCase()} (${r.correct} đúng, +${r.points} điểm)` })),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);
  const INDS: [keyof typeof ind, string, string][] = [
    ['mucTieu', 'Xác định mục tiêu', 'mục tiêu tuần và mục tiêu bài đã đặt'],
    ['keHoach', 'Lập kế hoạch', 'mục tiêu có chọn bài cụ thể'],
    ['thucHien', 'Thực hiện tự học', 'bài hoàn thành và lượt làm bài'],
    ['tuDanhGia', 'Tự đánh giá', 'lần tự đánh giá và nhật ký'],
    ['dieuChinh', 'Tự điều chỉnh', 'câu sai đã sửa, mục tiêu điều chỉnh, lần ôn lại bài'],
  ];
  return (
    <div className="cols-2">
      <div className="stack">
        <div className="panel">
          <h2>{d.user.displayName}</h2>
          <p className="muted small">@{d.user.username}{d.user.isDemo && <> · <span className="tag tag-warn">Dữ liệu minh họa</span></>}</p>
          <p>Đã hoàn thành <strong>{done}</strong>/{total} bài học · {d.attempts.filter((a) => a.status === 'submitted').length} lượt luyện tập và kiểm tra · {d.journals.length} trang nhật ký.</p>
          <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label="Bài đã hoàn thành"><span style={{ width: `${total ? (done / total) * 100 : 0}%` }} /></div>
        </div>
        <div className="panel">
          <h3>{readOnly ? 'Gợi ý cho học sinh' : 'Gợi ý học tiếp'}</h3>
          {recs.length ? (
            <ul className="task-list">{recs.map((r) => <li key={r.id}>{readOnly ? <strong>{r.title}</strong> : <Link to={r.to}>{r.title}</Link>}<span className="small muted">{r.reason}</span></li>)}</ul>
          ) : <p className="muted">Chưa có gợi ý mới.</p>}
        </div>
      </div>
      <div className="stack">
        <div className="panel">
          <h3>Minh chứng tự học</h3>
          <p className="small muted">Số lần có hành động thể hiện từng thành tố của năng lực tự học. Đây là số đếm minh chứng, không phải điểm năng lực.</p>
          <table className="data">
            <tbody>
              {INDS.map(([k, t, desc]) => <tr key={k}><td><strong>{t}</strong><br /><span className="small muted">{desc}</span></td><td style={{ textAlign: 'right', fontSize: '1.2rem', fontWeight: 700 }}>{ind[k]}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="panel">
          <h3>Hoạt động gần đây</h3>
          {activity.length ? <ul className="activity">{activity.map((a, i) => <li key={i}><span>{a.t}</span><span className="small muted">{new Date(a.at).toLocaleString('vi-VN')}</span></li>)}</ul> : <p className="muted">Chưa có hoạt động.</p>}
        </div>
      </div>
    </div>
  );
}

function ProgressTab({ d, cur }: { d: StudentData; cur: Curriculum }) {
  return (
    <div className="stack">
      {cur.chapters.filter((c) => c.lessonIds.length).map((c) => (
        <div key={c.id} className="panel">
          <h3>{c.short}. {c.title}</h3>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Bài</th><th>Trạng thái</th><th>Mục đã xem</th><th>Tự đánh giá</th><th>Lần ôn lại</th><th>Lần mở gần nhất</th></tr></thead>
              <tbody>
                {c.lessonIds.map((id) => {
                  const l = cur.lessons.find((x) => x.id === id)!;
                  const p = d.progress.find((x) => x.lessonId === id);
                  const st = STATUS_LABEL[p?.status ?? 'not_started'];
                  const main = (p?.viewedSections ?? []).filter((s) => s !== 'mo-rong' && s !== 'tu-danh-gia').length;
                  return (
                    <tr key={id}>
                      <td>{l.title}</td>
                      <td><span className={`tag ${st.cls}`}>{st.t}</span></td>
                      <td>{main}/4{p?.viewedSections.includes('mo-rong') && <span className="tag tag-violet" style={{ marginLeft: 6 }}>+ Mở rộng</span>}</td>
                      <td>{p?.selfRating ? CONFIDENCE_LABELS[p.selfRating] : '–'}</td>
                      <td>{p?.reviewCount ?? 0}</td>
                      <td className="small">{p ? new Date(p.lastOpenedAt).toLocaleDateString('vi-VN') : '–'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Kiểm tra nhanh theo bài: các lần làm, điểm (khi đã chấm xong) và sự tiến bộ – không ghi đè kết quả cũ. */
function QuickByLesson({ done, title }: { done: StudentData['attempts']; title: (id: string | null) => string }) {
  const quick = done.filter((a) => a.activityId.startsWith('kn-'));
  if (!quick.length) return null;
  const byLesson = new Map<string, typeof quick>();
  for (const a of [...quick].sort((x, y) => (x.submittedAt ?? '').localeCompare(y.submittedAt ?? ''))) byLesson.set(a.lessonId ?? '', [...(byLesson.get(a.lessonId ?? '') ?? []), a]);
  const total = (a: (typeof quick)[number]) => (a.pendingSelfGrade ? null : a.score);
  return (
    <div className="panel">
      <h3>Kiểm tra nhanh theo bài</h3>
      <ul className="acc-list">
        {[...byLesson.entries()].map(([lessonId, list]) => {
          const scores = list.map(total);
          const graded = scores.filter((x): x is number => x !== null);
          const last = list[list.length - 1];
          return (
            <li key={lessonId}>
              <span>{title(lessonId)}</span>
              <span className="small">{list.length} lần · {scores.map((x) => (x === null ? 'chờ chấm' : String(x).replace('.', ','))).join(' → ')}
                {graded.length >= 2 && graded[graded.length - 1] > graded[0] ? ' · tiến bộ' : ''}</span>
              <Link className="small" to={`/kiem-tra-nhanh/ket-qua/${last.id}`}>Lần gần nhất</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Results({ d, qLesson, title }: { d: StudentData; qLesson: (id: string) => string | null; title: (id: string | null) => string }) {
  const done = d.attempts.filter((a) => a.status === 'submitted').sort((a, b) => (b.submittedAt ?? '').localeCompare(a.submittedAt ?? ''));
  const acc = [...lessonAccuracy(done, qLesson).entries()].map(([lessonId, m]) => ({ lessonId, ...m, pct: m.right / m.total })).sort((a, b) => a.pct - b.pct);
  const trend = done.slice(0, 12).reverse().filter((a) => a.maxScore > 0);
  return (
    <div className="stack">
      <p className="alert alert-info small">Tất cả kết quả trên TMath là kết quả <strong>tự luyện</strong>, không phải điểm đánh giá chính thức.</p>
      {trend.length >= 2 && (
        <div className="panel">
          <h3>Tỉ lệ điểm qua các lượt gần đây</h3>
          <div className="trend" role="img" aria-label={`Tỉ lệ điểm ${trend.length} lượt gần nhất: ${trend.map((a) => Math.round((a.score / a.maxScore) * 100) + '%').join(', ')}`}>
            {trend.map((a) => (
              <div key={a.id} className="trend-col" title={`${a.title}: ${a.score}/${a.maxScore}`}>
                <span className="trend-bar" style={{ height: `${Math.max(4, (a.score / a.maxScore) * 100)}%` }} />
                <span className="trend-label">{Math.round((a.score / a.maxScore) * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <QuickByLesson done={done} title={title} />
      <GameWorldPanel runs={d.gameRuns ?? []} title={title} />
      {acc.length > 0 && (
        <div className="panel">
          <h3>Kiến thức theo bài</h3>
          <ul className="acc-list">
            {acc.map((a) => (
              <li key={a.lessonId}>
                <span>{title(a.lessonId)}</span>
                <span className="small">{a.right}/{a.total} câu đúng</span>
                {a.pct < 0.6 && <Link className="small" to={`/tu-hoc/${a.lessonId}?muc=trong-tam`}>Cần củng cố – ôn lại</Link>}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="panel">
        <h3>Lịch sử các lượt làm</h3>
        {done.length === 0 && d.games.length === 0 ? <p className="muted">Chưa có lượt làm bài nào.</p> : (
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Hoạt động</th><th>Loại</th><th>Kết quả</th><th>Thời gian</th><th></th></tr></thead>
              <tbody>
                {done.map((a) => (
                  <tr key={a.id}>
                    <td>{a.title}</td>
                    <td>{a.activityId.startsWith('kn-') ? 'Kiểm tra nhanh' : a.activityType === 'assessment' ? 'Kiểm tra tự luyện' : 'Luyện tập'}</td>
                    <td>{a.score}/{a.maxScore}{a.pendingSelfGrade ? <span className="tag tag-warn" style={{ marginLeft: 6 }}>{a.activityId.startsWith('kn-') ? 'tự luận chờ chấm' : 'chờ tự chấm'}</span> : null}</td>
                    <td className="small">{new Date(a.submittedAt!).toLocaleString('vi-VN')}</td>
                    <td>{a.activityType === 'assessment' && <Link to={a.activityId.startsWith('kn-') ? `/kiem-tra-nhanh/ket-qua/${a.id}` : `/kiem-tra/ket-qua/${a.id}`}>Xem lại</Link>}</td>
                  </tr>
                ))}
                {d.games.map((g) => g.details ? (
                  <tr key={g.id}>
                    <td>Cái rương bí mật – {g.details.keyword}<br /><span className="small muted">Chủ đề Toán: {g.details.topic}</span></td>
                    <td>Trò chơi</td>
                    <td className="small">{g.details.solved ? '✓ Giải mã đúng' : 'Chưa đoán đúng'} · {g.details.mathCorrect} câu đúng, {g.details.mathWrong} câu sai · {g.details.hintsUsed} gợi ý · {g.details.guesses} lần đoán · <strong>{g.details.points} điểm</strong></td>
                    <td className="small">{new Date(g.finishedAt).toLocaleString('vi-VN')}</td><td />
                  </tr>
                ) : (
                  <tr key={g.id}><td>Kho báu Toán học – {g.scopeLabel}</td><td>Trò chơi</td><td>{g.score}/{g.maxScore} rương</td><td className="small">{new Date(g.finishedAt).toLocaleString('vi-VN')}</td><td /></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function Journals({ d, cur, onChange, readOnly, preset, title }: { d: StudentData; cur: Curriculum; onChange: () => void; readOnly: boolean; preset: string | null; title: (id: string | null) => string }) {
  const toast = useToast();
  const blank = { id: undefined as string | undefined, date: localDate(), lessonId: preset ?? '', learned: '', difficulty: '', confidence: 'da-hieu' as Confidence, nextAction: '' };
  const [f, setF] = useState(blank);
  const [busy, setBusy] = useState(false);
  const list = d.journals.slice().sort((a, b) => (b.date + b.createdAt).localeCompare(a.date + a.createdAt));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api.saveJournal({ ...f, lessonId: f.lessonId || null });
      toast(f.id ? 'Đã cập nhật nhật ký' : 'Đã lưu nhật ký');
      setF({ ...blank, lessonId: '' });
      onChange();
    } catch (err) { toast(errorText(err), 'error'); }
    finally { setBusy(false); }
  }
  const edit = (j: Journal) => setF({ id: j.id, date: j.date, lessonId: j.lessonId ?? '', learned: j.learned, difficulty: j.difficulty, confidence: j.confidence, nextAction: j.nextAction });

  return (
    <div className="cols-2">
      {!readOnly && (
        <form className="panel" onSubmit={save}>
          <h3>{f.id ? 'Sửa trang nhật ký' : 'Viết nhật ký hôm nay'}</h3>
          <div className="inline-fields">
            <div className="field"><label htmlFor="j-date">Ngày học</label><input id="j-date" type="date" value={f.date} max={localDate()} onChange={(e) => setF({ ...f, date: e.target.value })} required /></div>
            <div className="field">
              <label htmlFor="j-lesson">Bài học</label>
              <select id="j-lesson" value={f.lessonId} onChange={(e) => setF({ ...f, lessonId: e.target.value })}>
                <option value="">Không gắn bài</option>
                {cur.lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
              </select>
            </div>
          </div>
          <div className="field"><label htmlFor="j-learned">Hôm nay em học được điều gì?</label><textarea id="j-learned" value={f.learned} onChange={(e) => setF({ ...f, learned: e.target.value })} required maxLength={1000} /></div>
          <div className="field"><label htmlFor="j-diff">Em gặp khó khăn gì? Em đã xử lý thế nào?</label><textarea id="j-diff" value={f.difficulty} onChange={(e) => setF({ ...f, difficulty: e.target.value })} maxLength={1000} /></div>
          <fieldset className="field">
            <legend className="label">Mức độ tự tin</legend>
            <div className="btn-row">
              {(Object.keys(CONFIDENCE_LABELS) as Confidence[]).map((c) => (
                <label key={c} className="check"><input type="radio" name="conf" checked={f.confidence === c} onChange={() => setF({ ...f, confidence: c })} />{CONFIDENCE_LABELS[c]}</label>
              ))}
            </div>
          </fieldset>
          <div className="field"><label htmlFor="j-next">Việc em dự định làm tiếp</label><input id="j-next" type="text" value={f.nextAction} onChange={(e) => setF({ ...f, nextAction: e.target.value })} maxLength={500} placeholder="Ví dụ: làm lại 3 câu sai bài 9" /></div>
          <div className="btn-row">
            <button className="btn" disabled={busy || !f.learned.trim()}>{busy ? 'Đang lưu…' : f.id ? 'Lưu thay đổi' : 'Lưu nhật ký'}</button>
            {f.id && <button type="button" className="btn btn-ghost" onClick={() => setF(blank)}>Hủy sửa</button>}
          </div>
        </form>
      )}
      <div className="stack">
        {list.length === 0 && <div className="panel"><p className="muted">Chưa có trang nhật ký nào.{!readOnly && ' Viết vài dòng sau mỗi buổi học giúp em nhớ lâu hơn và biết mình cần làm gì tiếp.'}</p></div>}
        {list.map((j) => (
          <article key={j.id} className="panel journal">
            <header>
              <strong>{new Date(j.date + 'T00:00').toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' })}</strong>
              <span className={`tag ${j.confidence === 'da-hieu' ? 'tag-ok' : j.confidence === 'can-luyen' ? 'tag-warn' : 'tag-bad'}`}>{CONFIDENCE_LABELS[j.confidence]}</span>
            </header>
            {j.lessonId && <p className="small muted">{title(j.lessonId)}</p>}
            <p><strong>Học được:</strong> {j.learned}</p>
            {j.difficulty && <p><strong>Khó khăn:</strong> {j.difficulty}</p>}
            {j.nextAction && <p><strong>Dự định:</strong> {j.nextAction}</p>}
            {!readOnly && (
              <div className="btn-row">
                <button className="btn btn-ghost btn-sm" onClick={() => edit(j)}>Sửa</button>
                <ConfirmButton confirmText="Bấm lần nữa để xóa" onConfirm={async () => { await api.deleteJournal(j.id); onChange(); }}>Xóa</ConfirmButton>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

const GOAL_STATUS: Record<Goal['status'], { t: string; cls: string }> = {
  'dang-thuc-hien': { t: 'Đang thực hiện', cls: 'tag' },
  'hoan-thanh': { t: 'Hoàn thành', cls: 'tag-ok' },
  'dieu-chinh': { t: 'Đã điều chỉnh', cls: 'tag-warn' },
};

function Goals({ d, cur, onChange, readOnly, title }: { d: StudentData; cur: Curriculum; onChange: () => void; readOnly: boolean; title: (id: string | null) => string }) {
  const toast = useToast();
  const end = new Date(weekStart() + 'T00:00');
  end.setDate(end.getDate() + 6);
  const [text, setText] = useState('');
  const [due, setDue] = useState(localDate(end));
  const [lessons, setLessons] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [reflectFor, setReflectFor] = useState<{ g: Goal; status: Goal['status'] } | null>(null);
  const [reflection, setReflection] = useState('');
  const goals = d.goals.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api.saveGoal({ text, dueDate: due, lessonIds: lessons, weekStart: weekStart() });
      toast('Đã lưu mục tiêu');
      setText('');
      setLessons([]);
      onChange();
    } catch (err) { toast(errorText(err), 'error'); }
    finally { setBusy(false); }
  }

  async function finish() {
    if (!reflectFor) return;
    try {
      await api.saveGoal({ ...reflectFor.g, status: reflectFor.status, reflection });
      toast(reflectFor.status === 'hoan-thanh' ? 'Chúc mừng em đã hoàn thành mục tiêu!' : 'Đã ghi lại điều chỉnh');
      setReflectFor(null);
      setReflection('');
      onChange();
    } catch (err) { toast(errorText(err), 'error'); }
  }

  return (
    <div className="cols-2">
      {!readOnly && (
        <form className="panel" onSubmit={create}>
          <h3>Đặt mục tiêu tuần</h3>
          <p className="small muted">Mục tiêu tốt thì cụ thể và kiểm tra được. Ví dụ: “Học xong Bài 9 và làm đúng ít nhất 4/5 câu luyện tập”.</p>
          <div className="field"><label htmlFor="g-text">Mục tiêu của em</label><textarea id="g-text" value={text} onChange={(e) => setText(e.target.value)} maxLength={300} required /></div>
          <div className="field"><label htmlFor="g-due">Hạn hoàn thành</label><input id="g-due" type="date" value={due} min={localDate()} onChange={(e) => setDue(e.target.value)} required /></div>
          <fieldset className="field">
            <legend className="label">Bài em dự định học (kế hoạch)</legend>
            <div className="lesson-picks">
              {cur.lessons.filter((l) => l.kind === 'lesson').map((l) => (
                <label key={l.id} className="check small">
                  <input type="checkbox" checked={lessons.includes(l.id)} onChange={(e) => setLessons(e.target.checked ? [...lessons, l.id] : lessons.filter((x) => x !== l.id))} />
                  {l.number ? `Bài ${l.number}. ` : ''}{l.title}
                </label>
              ))}
            </div>
          </fieldset>
          <button className="btn" disabled={busy || !text.trim()}>{busy ? 'Đang lưu…' : 'Lưu mục tiêu'}</button>
        </form>
      )}
      <div className="stack">
        {goals.length === 0 && <div className="panel"><p className="muted">Chưa có mục tiêu nào.</p></div>}
        {goals.map((g) => {
          const st = GOAL_STATUS[g.status];
          const done = g.lessonIds.filter((id) => d.progress.some((p) => p.lessonId === id && (p.status === 'completed' || p.status === 'needs_review'))).length;
          return (
            <article key={g.id} className="panel goal">
              <header><span className={`tag ${st.cls}`}>{st.t}</span><span className="small muted">Hạn {new Date(g.dueDate + 'T00:00').toLocaleDateString('vi-VN')}</span></header>
              <p><strong>{g.text}</strong></p>
              {g.lessonIds.length > 0 && (
                <>
                  <p className="small">Kế hoạch: {g.lessonIds.map((id) => title(id)).join('; ')}</p>
                  <div className="bar violet" aria-label={`Đã hoàn thành ${done}/${g.lessonIds.length} bài trong kế hoạch`}><span style={{ width: `${(done / g.lessonIds.length) * 100}%` }} /></div>
                  <p className="small muted">{done}/{g.lessonIds.length} bài trong kế hoạch đã hoàn thành</p>
                </>
              )}
              {g.reflection && <p className="small"><strong>Em nhìn lại:</strong> {g.reflection}</p>}
              {!readOnly && g.status === 'dang-thuc-hien' && reflectFor?.g.id !== g.id && (
                <div className="btn-row">
                  <button className="btn btn-secondary btn-sm" onClick={() => setReflectFor({ g, status: 'hoan-thanh' })}>Em đã hoàn thành</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setReflectFor({ g, status: 'dieu-chinh' })}>Cần điều chỉnh</button>
                  <ConfirmButton confirmText="Bấm lần nữa để xóa" onConfirm={async () => { await api.deleteGoal(g.id); onChange(); }}>Xóa</ConfirmButton>
                </div>
              )}
              {reflectFor?.g.id === g.id && (
                <div className="field" style={{ marginTop: 10 }}>
                  <label htmlFor={'r-' + g.id}>{reflectFor.status === 'hoan-thanh' ? 'Điều gì giúp em hoàn thành mục tiêu?' : 'Vì sao cần điều chỉnh? Em sẽ thay đổi gì?'}</label>
                  <textarea id={'r-' + g.id} value={reflection} onChange={(e) => setReflection(e.target.value)} maxLength={500} />
                  <div className="btn-row"><button className="btn btn-sm" onClick={finish} disabled={!reflection.trim()}>Lưu</button><button className="btn btn-ghost btn-sm" onClick={() => setReflectFor(null)}>Hủy</button></div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

/** Hồ sơ trò chơi TMath Game World: mỗi lượt một bản ghi (không ghi đè), lỗi sai thường gặp, nội dung cần luyện thêm. */
function GameWorldPanel({ runs, title }: { runs: GameRun[]; title: (id: string | null) => string }) {
  if (!runs.length) return null;
  const byGame = new Map<string, GameRun[]>();
  for (const r of runs) byGame.set(r.gameId, [...(byGame.get(r.gameId) ?? []), r]);
  const skills = new Map<string, number>();
  const lessons = new Map<string, number>();
  for (const r of runs) for (const m of r.mistakes) { skills.set(m.skill, (skills.get(m.skill) ?? 0) + 1); if (m.lessonId) lessons.set(m.lessonId, (lessons.get(m.lessonId) ?? 0) + 1); }
  const badges = new Map<string, number>();
  for (const r of runs) for (const b of r.badges) badges.set(b.title, (badges.get(b.title) ?? 0) + 1);
  const sorted = [...runs].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  const fmt = (s: number | null) => (s === null ? '—' : s >= 60 ? `${Math.floor(s / 60)} phút ${s % 60} giây` : `${s} giây`);
  return (
    <div className="panel gw-profile-games">
      <h3>Trò chơi Toán học (TMath Game World)</h3>
      <div className="table-wrap"><table className="data">
        <thead><tr><th>Trò chơi</th><th>Lượt</th><th>Hoàn thành</th><th>Đúng / sai</th><th>Tỉ lệ đúng (lần đầu → gần nhất)</th><th>Tổng thời gian</th></tr></thead>
        <tbody>{[...byGame.entries()].map(([g, rs]) => {
          const asc = [...rs].sort((a, b) => a.startedAt.localeCompare(b.startedAt));
          const first = Math.round(accuracy(asc[0]) * 100), last = Math.round(accuracy(asc[asc.length - 1]) * 100);
          return <tr key={g}><td>{gameInfo(g)?.title ?? g}</td><td>{rs.length}</td><td>{rs.filter((r) => r.outcome === 'thang').length}</td><td>{rs.reduce((a, r) => a + r.correct, 0)} / {rs.reduce((a, r) => a + r.wrong, 0)}</td>
            <td>{rs.length > 1 ? `${first}% → ${last}%${last > first ? ' · tiến bộ' : ''}` : `${last}%`}</td><td>{fmt(rs.reduce((a, r) => a + (r.durationSec ?? 0), 0))}</td></tr>;
        })}</tbody></table></div>
      {skills.size > 0 && <>
        <h4>Lỗi sai thường gặp</h4>
        <ul>{[...skills.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => <li key={k}>{k}: sai {v} lần</li>)}</ul>
        <h4>Nội dung cần luyện thêm</h4>
        <div className="btn-row">{[...lessons.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([l]) => <Link key={l} className="btn btn-secondary btn-sm" to={`/tu-hoc/${l}?muc=trong-tam`}>{title(l)}</Link>)}</div>
      </>}
      {badges.size > 0 && <><h4>Huy hiệu trò chơi</h4><div className="chips">{[...badges.entries()].map(([b, n]) => <span key={b} className="tag tag-violet">{b}{n > 1 ? ` ×${n}` : ''}</span>)}</div></>}
      <details style={{ marginTop: 10 }}>
        <summary>Lịch sử {runs.length} lượt chơi</summary>
        <div className="table-wrap"><table className="data">
          <thead><tr><th>Lúc</th><th>Trò chơi</th><th>Bài – mức độ</th><th>Kết quả</th><th>Đúng / sai</th><th>Thời gian</th><th>Điểm</th></tr></thead>
          <tbody>{sorted.map((r) => <tr key={r.id}><td className="small">{new Date(r.startedAt).toLocaleString('vi-VN')}</td><td>{gameInfo(r.gameId)?.title}{r.missionId ? <div className="small muted">Nhiệm vụ</div> : null}</td>
            <td className="small">{r.scope.label.replace(` · ${GAME_LEVEL_LABELS[r.scope.level]}`, '')} · {GAME_LEVEL_LABELS[r.scope.level]}</td><td>{OUTCOME_LABELS[r.outcome]}</td><td>{r.correct} / {r.wrong}</td><td className="small">{fmt(r.durationSec)}</td><td>{r.points}</td></tr>)}</tbody>
        </table></div>
      </details>
    </div>
  );
}

function Badges({ d }: { d: StudentData }) {
  const badges = computeBadges(d);
  const chest = chestStats(d.games);
  return (
    <>
      {chest.plays > 0 && (
        <div className="panel" style={{ marginBottom: 16 }}>
          <h3>Sổ từ khóa lịch sử</h3>
          <p className="small muted">{chest.plays} lượt chơi Cái rương bí mật · giải mã đúng {chest.solved} từ khóa · {chest.points} điểm thưởng</p>
          {chest.notebook.length ? (
            <div className="chips">{chest.notebook.map((x) => <span key={x.keywordId} className={`tag ${x.remembered ? 'tag-violet' : ''}`}>{x.keyword}{x.remembered && <IconStar size={14} title="Đã ghi nhớ" style={{ marginLeft: 4, verticalAlign: '-2px' }} />}</span>)}</div>
          ) : <p className="muted small">Chưa có từ khóa nào.</p>}
          <p className="small muted" style={{ marginTop: 8 }}><IconStar size={14} style={{ verticalAlign: '-2px' }} /> là từ khóa em chọn “Ghi nhớ”.</p>
        </div>
      )}
      <p className="muted">Huy hiệu ghi nhận sự kiên trì, tự đặt mục tiêu và sửa lỗi sai – không phải thành tích thi đua.</p>
      <div className="badges">
        {badges.map((b) => (
          <div key={b.id} className={`badge ${b.earned ? 'earned' : ''}`}>
            <span className="badge-icon" aria-hidden="true">{b.earned ? <Star3D size={40} /> : <IconLock size={22} />}</span>
            <strong>{b.title}</strong>
            <span className="small">{b.description}</span>
            <span className="small muted">{b.earned ? 'Đã đạt' : `Tiến độ ${b.progress}`}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function Account({ user, onSaved }: { user: User; onSaved: () => void }) {
  const { refresh } = useAuth();
  const toast = useToast();
  const [name, setName] = useState(user.displayName);
  const [grade, setGrade] = useState<number | null>(user.grade);
  const [avatar, setAvatar] = useState<string | null>(user.avatar);
  const [pw, setPw] = useState({ old: '', next: '', again: '' });
  const [err, setErr] = useState('');
  const [rcPw, setRcPw] = useState('');
  const [rc, setRc] = useState('');
  const [rcErr, setRcErr] = useState('');
  const dirty = name.trim() !== user.displayName || grade !== user.grade || avatar !== user.avatar;
  return (
    <div className="cols-2">
      <form className="panel" onSubmit={async (e) => { e.preventDefault(); try { await api.updateMyProfile({ displayName: name, grade, avatar }); await refresh(); onSaved(); toast('Đã lưu thông tin'); } catch (x) { toast(errorText(x), 'error'); } }}>
        <h3>Thông tin tài khoản</h3>
        <dl className="info-list">
          {user.studentCode && <><dt>Mã học sinh</dt><dd><strong className="code-word">{user.studentCode}</strong> <span className="small muted">(do hệ thống cấp, không sửa được)</span></dd></>}
          <dt>Tên đăng nhập</dt><dd><strong>@{user.username}</strong></dd>
          <dt>Vai trò</dt><dd>{ROLE_LABELS[user.role]}</dd>
          <dt>Ngày tạo tài khoản</dt><dd>{new Date(user.createdAt).toLocaleDateString('vi-VN')}</dd>
        </dl>
        <div className="field"><label htmlFor="a-name">Tên hiển thị</label><input id="a-name" type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></div>
        {user.role === 'student' && (
          <>
            <div className="field"><label htmlFor="a-grade">Khối lớp hiện tại</label>
              <select id="a-grade" value={grade ?? ''} onChange={(e) => setGrade(e.target.value ? Number(e.target.value) : null)}>
                <option value="">Chưa chọn</option>
                {GRADES.map((g) => <option key={g} value={g}>Lớp {g}</option>)}
              </select>
            </div>
            <div className="field"><span className="label">Ảnh đại diện (chọn hình, không tải ảnh thật)</span><AvatarPicker value={avatar} onChange={setAvatar} /></div>
          </>
        )}
        <button className="btn btn-secondary" disabled={!name.trim() || !dirty}>Lưu thông tin</button>
        <p className="small muted" style={{ marginTop: 16 }}>TMath không thu thập email, số điện thoại, ngày sinh hay địa chỉ của em. Hồ sơ không công khai: chỉ em, giáo viên lớp em đang học và quản trị viên xem được.</p>
      </form>
      <div className="stack">
        {user.role === 'student' && (
          <div className="panel">
            <h3>Lớp học</h3>
            {user.classHistory.length === 0 ? <p className="small">Em đang tự học, chưa tham gia lớp nào.</p> : (
              <ul className="class-history">
                {[...user.classHistory].reverse().map((m) => (
                  <li key={m.classId + m.joinedAt}>
                    <strong>{m.className}</strong>
                    <span className="small muted">từ {new Date(m.joinedAt).toLocaleDateString('vi-VN')}{m.leftAt ? ` đến ${new Date(m.leftAt).toLocaleDateString('vi-VN')}` : ''}</span>
                    {!m.leftAt && <span className="tag tag-ok">Đang học</span>}
                  </li>
                ))}
              </ul>
            )}
            <Link className="btn btn-sm" to="/tham-gia-lop">{user.classId ? 'Chuyển sang lớp khác' : 'Tham gia lớp học'}</Link>
          </div>
        )}
        <form className="panel" onSubmit={async (e) => {
          e.preventDefault();
          setErr('');
          if (pw.next !== pw.again) return setErr('Hai lần nhập mật khẩu mới chưa giống nhau.');
          try { await api.changePassword(pw.old, pw.next); setPw({ old: '', next: '', again: '' }); toast('Đã đổi mật khẩu'); } catch (x) { setErr(errorText(x)); }
        }}>
          <h3>Đổi mật khẩu</h3>
          {err && <div className="alert alert-error" role="alert">{err}</div>}
          <div className="field"><label htmlFor="pw-old">Mật khẩu hiện tại</label><input id="pw-old" type="password" autoComplete="current-password" value={pw.old} onChange={(e) => setPw({ ...pw, old: e.target.value })} required /></div>
          <div className="field"><label htmlFor="pw-new">Mật khẩu mới</label><input id="pw-new" type="password" autoComplete="new-password" minLength={6} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} required /></div>
          <div className="field"><label htmlFor="pw-again">Nhập lại mật khẩu mới</label><input id="pw-again" type="password" autoComplete="new-password" value={pw.again} onChange={(e) => setPw({ ...pw, again: e.target.value })} required /></div>
          <button className="btn btn-secondary">Đổi mật khẩu</button>
        </form>
        <form className="panel" onSubmit={async (e) => {
          e.preventDefault();
          setRcErr('');
          try { const r = await api.regenerateRecoveryCode(rcPw); setRc(r.recoveryCode); setRcPw(''); } catch (x) { setRcErr(errorText(x)); }
        }}>
          <h3>Mã khôi phục</h3>
          <p className="small">Dùng khi quên mật khẩu (trang “Quên mật khẩu”). Tạo mã mới thì mã cũ hết hiệu lực.</p>
          {rc ? <RecoveryBox code={rc} /> : (
            <>
              {rcErr && <div className="alert alert-error" role="alert">{rcErr}</div>}
              <div className="field"><label htmlFor="rc-pw">Nhập mật khẩu để tạo mã mới</label><input id="rc-pw" type="password" autoComplete="current-password" value={rcPw} onChange={(e) => setRcPw(e.target.value)} required /></div>
              <button className="btn btn-secondary">Tạo mã khôi phục mới</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
