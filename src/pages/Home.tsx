import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { api } from '../data';
import { recommend } from '../domain/insights';
import type { Curriculum } from '../domain/types';
import { ErrorState, Loading } from '../components/States';
import {
  IconArrowRight, IconBook, IconCalendar, IconCheck, IconClipboard, IconGamepad, IconPencil, IconPlay, IconQuestion, IconRoute, IconSpark, IconTarget, IconUser,
} from '../components/Icons';
import { RobotTAssistant, RobotTImage } from '../components/RobotT';
import { IntroVideo } from '../components/IntroVideo';
import { StudioSpotlight } from '../components/StudioSpotlight';
import { ClassroomGallery } from '../components/ClassroomGallery';
import { LearningPathCard, StudyStreakCard } from '../components/LearningJourney';
import { learningPath } from '../domain/learning-journey';
import { StudentAssignments } from '../components/StudentAssignments';
import { WEB_ADMIN } from '../lib/runtime';
import heroScene from '../assets/home/hero-scene-932.webp';
import icTuHoc from '../assets/home/icon-tu-hoc.webp';
import icLuyenTap from '../assets/home/icon-luyen-tap.webp';
import icKiemTra from '../assets/home/icon-kiem-tra.webp';
import icTroChoi from '../assets/home/icon-tro-choi.webp';
import icGiaSu from '../assets/home/icon-gia-su.webp';
import icHoSo from '../assets/home/icon-ho-so.webp';
import { GAMES } from '../games/catalog';
import { GameArt } from '../games/ui/GameArt';
import { isStaff, useAsync, useAuth, useTitle, useTrial } from '../lib/hooks';
import { TRIAL_LESSON_ID, TRIAL_PRACTICE_SET } from '../lib/trial';

const CYCLE = [
  { t: 'Đặt mục tiêu', d: 'Chọn bài và điều muốn làm được', icon: <IconTarget /> },
  { t: 'Tự học', d: 'Trọng tâm, ví dụ, mở rộng', icon: <IconBook /> },
  { t: 'Luyện tập', d: 'Gợi ý từng bước, lời giải', icon: <IconPencil /> },
  { t: 'Tự đánh giá', d: 'Đã hiểu, cần luyện hay cần hỗ trợ', icon: <IconCheck /> },
  { t: 'Điều chỉnh', d: 'Làm lại câu sai, đặt mục tiêu mới', icon: <IconRoute /> },
];

export function Home() {
  useTitle('');
  const { user, ready } = useAuth();
  const stats = useAsync(async () => {
    const [cur, qs, as, kws] = await Promise.all([api.getCurriculum(), api.listQuestions(), api.listAssessments(), api.listKeywords()]);
    return { cur, assessments: as, lessons: cur.lessons.filter((l) => l.kind === 'lesson').length, questions: qs.length, tests: as.filter((a) => a.type !== 'kiem-tra-ngan').length, keywords: kws.length };
  }, [user?.id]);
  const student = useAsync(async () => {
    if (!user || user.role !== 'student') return null;
    const [d, qs, notices] = await Promise.all([api.getStudentData(), api.listQuestions(), api.listMyNotices()]);
    return { d, qs, notices };
  }, [user?.id]);

  if (!ready) return <Loading />;
  const s = stats.data;
  const sd = student.data;
  const journey = sd && s ? learningPath(s.cur, sd.d.progress) : null;
  const recs = sd && s ? recommend(sd.d, s.cur, (id) => sd.qs.find((q) => q.id === id)?.lessonId ?? null) : [];
  const total = s ? s.cur.lessons.filter((l) => l.status === 'published').length : 0;
  const done = sd ? sd.d.progress.filter((p) => p.status === 'completed' || p.status === 'needs_review').length : 0;

  return (
    <div className="home">
      {/* ---------- Video giới thiệu ---------- */}
      <section className="h-section hp-intro hp-intro-top" aria-labelledby="video-gioi-thieu">
        <div className="hp-intro-copy">
          <p className="kicker">Làm quen với TMath</p>
          <h2 id="video-gioi-thieu">Robot T giới thiệu TMath</h2>
          <p>Video ngắn chào mừng em đến với TMath – nơi em tự học Toán lớp 6 theo từng bài, luyện tập, kiểm tra và chơi trò chơi Toán học.</p>
          <Link className="btn btn-outline" to="/gioi-thieu"><IconBook size={20} /> Đọc hướng dẫn chi tiết</Link>
        </div>
        <IntroVideo />
      </section>

      {/* ---------- Hero: đúng theo ảnh mẫu của cô Trang ---------- */}
      <section className="hero3 hp-hero" aria-labelledby="hero-title">
        <div className="hp-hero-inner">
          <div className="hp-copy">
            <div className="hp-headline">
              <h1 id="hero-title" className="hp-title">Học Toán<svg className="hp-burst" viewBox="0 0 40 44" aria-hidden="true"><path d="M8 18 L20 4 M11 26 L33 17 M12 34 L33 38" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" /></svg></h1>
              <p className="hp-brush">
                <span>Hiệu quả – Chủ động – Vững kiến thức</span>
              </p>
            </div>
            <p className="hp-hello">Chào {user ? user.displayName : 'em'}!</p>
            <p className="hero3-lead hp-lead">Cùng TMath khám phá kiến thức, rèn luyện kỹ năng,<br className="hp-br" /> kiểm tra đánh giá và chinh phục môn Toán mỗi ngày!</p>
            <div className="hero2-actions">
              {/* Khu vực giáo viên chỉ có ở bản chạy trên máy; bản máy chủ Google: giáo viên dùng ứng dụng TMath Giáo viên. */}
              <Link className="btn btn-cta btn-lg" to={isStaff(user) ? (WEB_ADMIN ? '/quan-tri' : '/tu-hoc') : user ? journey?.nextTo ?? '/tu-hoc' : '/hoc-thu'}><IconPlay size={26} /> {isStaff(user) ? (WEB_ADMIN ? 'Khu vực giáo viên' : 'Xem học liệu') : user ? 'Tiếp tục lộ trình' : 'Bắt đầu học ngay'}</Link>
              <Link className="btn btn-outline btn-lg" to="/gioi-thieu"><IconBook size={24} /> Xem hướng dẫn</Link>
            </div>
          </div>
          <div className="hp-scene hero-robot" aria-hidden="true">
            <img src={heroScene} width={932} height={446} alt="" fetchPriority="high" />
          </div>
        </div>
        {s && (
          <ul className="hero2-stats hp-stats" aria-label="Học liệu hiện có">
            <li><span className="hp-stat-ico"><IconBook size={40} /></span><span><strong>{s.lessons}+</strong><span>Bài học</span></span></li>
            <li><span className="hp-stat-ico"><IconQuestion size={40} /></span><span><strong>{s.questions}+</strong><span>Câu hỏi</span></span></li>
            <li><span className="hp-stat-ico"><IconClipboard size={40} /></span><span><strong>{s.tests}</strong><span>Đề ôn luyện</span></span></li>
            <li title="Tư liệu lịch sử có kiểm chứng nguồn trong trò chơi Cái rương bí mật"><span className="hp-stat-ico"><IconCalendar size={40} /></span><span><strong>{s.keywords}</strong><span>Tư liệu học tập</span></span></li>
          </ul>
        )}
      </section>

      <StudioSpotlight />

      {/* ---------- 6 thẻ chức năng ---------- */}
      <nav className="feature-dock hp-features" aria-labelledby="kham-pha">
        <h2 id="kham-pha" className="sr-only">Khám phá TMath</h2>
        <Feature to="/tu-hoc" art={<img src={icTuHoc} alt="" width={180} height={114} />} tone="blue" title="Tự học" tagline="Khám phá và nắm vững kiến thức" />
        <Feature to="/luyen-tap" art={<img src={icLuyenTap} alt="" width={180} height={114} />} tone="orange" title="Luyện tập" tagline="Rèn luyện và củng cố kỹ năng" />
        <Feature to="/kiem-tra" art={<img src={icKiemTra} alt="" width={180} height={114} />} tone="violet" title="Kiểm tra" tagline="Đánh giá kết quả học tập" />
        <Feature to="/tro-choi" art={<img src={icTroChoi} alt="" width={180} height={114} />} tone="indigo" title="Trò chơi" tagline="Học Toán qua trò chơi thú vị" />
        <Feature to="/gia-su" art={<img src={icGiaSu} alt="" width={180} height={114} />} tone="cyan" title="Gia sư AI" tagline="Hiểu từng bước – Học theo cách của em" />
        <Feature to="/ho-so" art={<img src={icHoSo} alt="" width={180} height={114} />} tone="green" title="Hồ sơ cá nhân" tagline="Theo dõi tiến độ và kết quả học tập" />
      </nav>

      <div className="home-sections">
        {stats.error && <ErrorState error={stats.error} onRetry={stats.reload} />}
        {user?.role === 'student' && student.loading && <Loading label="Đang tải tiến độ học tập của em…" />}
        {student.error && <ErrorState error={student.error} onRetry={student.reload} />}
        {sd && s && <StudentAssignments notices={sd.notices} data={sd.d} cur={s.cur} assessments={s.assessments} />}
        {sd && s && <div className="learning-dashboard"><LearningPathCard cur={s.cur} progress={sd.d.progress} /><StudyStreakCard data={sd.d} /></div>}
        {sd && s && <StudentPanel cur={s.cur} recs={recs} notices={sd.notices.filter(n => !n.assignment)} done={done} total={total} noClass={sd.d.user.role === 'student' && !sd.d.user.classId} doneIds={new Set(sd.d.progress.filter((p) => p.status === 'completed' || p.status === 'needs_review').map((p) => p.lessonId))} />}

        {/* ---------- Học thử ---------- */}
        {!user && <TrialBand />}

        {/* ---------- Hành trình học tập ---------- */}
        <section className="h-section" aria-labelledby="hanh-trinh">
          <SectionHead id="hanh-trinh" kicker="Hành trình học tập" title="Mỗi bài học là một vòng 5 bước" />
          <ol className="timeline">
            {CYCLE.map((c, i) => (
              <li key={c.t}>
                <span className="tl-dot">{c.icon}</span>
                <span className="tl-n">Bước {i + 1}</span>
                <strong>{c.t}</strong>
                <span className="tl-d">{c.d}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Trò chơi ---------- */}
        <section className="h-section" aria-labelledby="tro-choi-noi-bat">
          <SectionHead id="tro-choi-noi-bat" kicker="Trò chơi" title="Vừa chơi vừa củng cố kiến thức" />
          <ul className="hp-games">
            {GAMES.map((g) => (
              <li key={g.id}><Link to={g.route}><span className="hp-game-art" aria-hidden="true"><GameArt id={g.id} size={96} /></span><strong>{g.title}</strong><span className="small">{g.tagline}</span></Link></li>
            ))}
          </ul>
        </section>

        <ClassroomGallery />

        {!user && (
          <section className="cta-band">
            <div className="cta-art" aria-hidden="true"><RobotTImage pose="gioi-thieu" width={130} /></div>
            <div>
              <h2>Sẵn sàng bắt đầu?</h2>
              <p>Học thử ngay không cần tài khoản. Khi có mã lớp của giáo viên, em đăng ký để lưu kết quả và nhận nhiệm vụ.</p>
            </div>
            <div className="btn-row">
              <Link className="btn btn-lg btn-light" to="/hoc-thu">Học thử miễn phí</Link>
              <Link className="btn btn-lg btn-outline-light" to="/dang-ky?co-ma-lop=1">Tham gia bằng mã lớp</Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function SectionHead({ id, kicker, title }: { id: string; kicker: string; title: string }) {
  return (
    <div className="section-head">
      <p className="kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function Feature({ to, art, title, tagline, tone, badge }: { to: string; art: ReactNode; title: string; tagline: string; tone: string; badge?: string }) {
  return (
    <Link to={to} className={`feature-card tone-${tone}`}>
      <span className="fc-art">{art}</span>
      <span className="fc-text"><strong className="fc-title">{title}</strong><span className="fc-tagline">{tagline}</span></span>
      {badge && <span className="fc-badge">{badge}</span>}
      <span className="fc-go" aria-hidden="true"><IconArrowRight size={18} /></span>
    </Link>
  );
}

const TRIAL = [
  { t: 'Một bài học mẫu', d: 'Bài 1. Tập hợp – đủ 5 mục', to: `/tu-hoc/${TRIAL_LESSON_ID}?muc=muc-tieu`, icon: <IconBook />, key: 'bai-hoc' },
  { t: 'Một bộ luyện tập', d: '9 câu, chấm ngay, có gợi ý', to: `/luyen-tap/lam?bo=${TRIAL_PRACTICE_SET}`, icon: <IconPencil />, key: 'luyen-tap' },
  { t: 'Một bài kiểm tra ngắn', d: '6 câu, biết phần cần ôn', to: '/hoc-thu/kiem-tra', icon: <IconClipboard />, key: 'kiem-tra' },
  { t: 'Một trò chơi Toán học', d: 'Cái rương bí mật', to: '/tro-choi/ruong-bi-mat?chuong=chuong-1', icon: <IconGamepad />, key: 'tro-choi' },
  { t: 'Hướng dẫn học tập', d: 'Hỏi Gia sư Robot T trong bài học', to: `/tu-hoc/${TRIAL_LESSON_ID}?muc=trong-tam`, icon: <IconSpark />, key: 'gia-su' },
];

function TrialBand() {
  const t = useTrial();
  return (
    <section className="trial-band" aria-labelledby="hoc-thu-home">
      <div className="tb-copy">
        <p className="kicker light">Học thử miễn phí</p>
        <h2 id="hoc-thu-home">Trải nghiệm một buổi học thật – không cần đăng ký</h2>
        <p>Không cần đăng nhập, không cần mã lớp, không hỏi thông tin cá nhân. Tiến độ học thử lưu tạm trên thiết bị của em.</p>
        <div className="tb-cta-row">
          <Link className="btn btn-lg btn-cta" to="/hoc-thu">{t.done.length ? `Học thử tiếp (${t.done.length}/4)` : 'Bắt đầu học thử'} <IconArrowRight size={18} /></Link>
          <div className="tb-robot" aria-hidden="true"><RobotTImage pose="gioi-thieu" width={150} /></div>
        </div>
      </div>
      <ol className="tb-steps">
        {TRIAL.map((x) => (
          <li key={x.t} className={t.done.includes(x.key as never) ? 'done' : ''}>
            <Link to={x.to}>
              <span className="tb-dot">{t.done.includes(x.key as never) ? <IconCheck /> : x.icon}</span>
              <span><strong>{x.t}</strong><span>{x.d}</span></span>
              <IconArrowRight size={18} />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

function StudentPanel({ cur, recs, notices, done, total, doneIds, noClass }: { noClass: boolean; cur: Curriculum; recs: ReturnType<typeof recommend>; notices: { id: string; title: string; body: string; createdAt: string }[]; done: number; total: number; doneIds: Set<string> }) {
  return (
    <section className="student-panel" aria-label="Việc của em hôm nay">
      <div className="panel sp-tasks">
        <h2>Nhiệm vụ hôm nay</h2>
        <RobotTAssistant size="sm" mood={done > 0 ? 'chuc-mung' : 'chao'} still>
          {recs.length ? `Hôm nay mình gợi ý ${Math.min(recs.length, 4)} việc cho em. Làm lần lượt từ trên xuống nhé!` : 'Em đã làm hết việc được gợi ý – giỏi lắm!'}
        </RobotTAssistant>
        {recs.length ? (
          <ul className="task-list2">
            {recs.slice(0, 4).map((r) => (
              <li key={r.id}><Link to={r.to}><span className="tl-ico"><IconTarget size={18} /></span><span><strong>{r.title}</strong><small>{r.reason}</small></span><IconArrowRight size={18} /></Link></li>
            ))}
          </ul>
        ) : <p className="muted">Em đã làm hết việc được gợi ý. Chọn bài tiếp theo trong <Link to="/tu-hoc">Tự học</Link>.</p>}
        {noClass && (
          <div className="sp-join">
            <span className="tl-ico"><IconUser size={18} /></span>
            <p className="small"><strong>Em đang tự học.</strong> Có mã lớp của thầy cô? Tham gia lớp để nhận nhiệm vụ và được giáo viên theo dõi tiến bộ.</p>
            <Link className="btn btn-secondary btn-sm" to="/tham-gia-lop">Tham gia lớp học</Link>
          </div>
        )}
      </div>
      <div className="panel sp-progress">
        <h2>Tiến độ</h2>
        <p className="sp-big"><strong>{done}</strong>/{total} bài đã hoàn thành</p>
        {cur.chapters.filter((c) => c.lessonIds.length).map((c) => (
          <div key={c.id} className="chapter-progress">
            <div className="row"><span>{c.short}. {c.title}</span><span className="small muted">{c.lessonIds.filter((id) => doneIds.has(id)).length}/{c.lessonIds.length}</span></div>
            <div className="bar"><span style={{ width: `${(c.lessonIds.filter((id) => doneIds.has(id)).length / c.lessonIds.length) * 100}%` }} /></div>
          </div>
        ))}
        <Link to="/ho-so?tab=tien-do" className="small">Xem chi tiết trong Hồ sơ</Link>
        {notices.length > 0 && (
          <div className="sp-notice"><strong>{notices[0].title}</strong><p className="small">{notices[0].body}</p></div>
        )}
      </div>
    </section>
  );
}
