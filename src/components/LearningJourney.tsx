import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { StudentData } from '../domain/insights';
import type { Curriculum, LessonProgress } from '../domain/types';
import { learningPath, studyStreak } from '../domain/learning-journey';

export function LearningPathCard({ cur, progress, expanded = false }: { cur: Curriculum; progress: LessonProgress[]; expanded?: boolean }) {
  const path = learningPath(cur, progress);
  if (!path.total) return null;
  return (
    <section className="panel learning-path" aria-label="Lộ trình học tập của em">
      <p className="kicker">Lộ trình của em</p>
      <h2>Học từng bài, vững từng bước</h2>
      <p className="small">Theo thứ tự học kì, chương và bài. Vị trí học và tiến độ được giữ theo tài khoản của em.</p>
      <div className="journey-progress"><strong>{path.done}/{path.total} bài hoàn thành</strong><span>{Math.round(path.done / path.total * 100)}%</span></div>
      <div className="bar" role="progressbar" aria-label="Tiến độ lộ trình" aria-valuemin={0} aria-valuemax={path.total} aria-valuenow={path.done}><span style={{ width: `${path.done / path.total * 100}%` }} /></div>
      {path.next ? (
        <div className="journey-next">
          <p className="small muted">Bước {path.nextIndex + 1} trong lộ trình{path.next.progress?.status === 'needs_review' ? ' · Cần ôn thêm' : ''}</p>
          <h3>{path.next.lesson.number ? `Bài ${path.next.lesson.number}. ` : ''}{path.next.lesson.title}</h3>
          <Link className="btn" to={path.nextTo}>{path.action}</Link>
        </div>
      ) : <div className="journey-next"><p>Em đã hoàn thành lộ trình hiện có. Hãy ôn lại câu sai và tiếp tục luyện tập nhé!</p><Link className="btn" to="/luyen-tap">Luyện tập củng cố</Link></div>}
      {expanded ? (
        <details className="journey-details">
          <summary>Xem toàn bộ lộ trình</summary>
          <p className="small muted">Bài cần ôn vẫn được đánh dấu để em quay lại. Em có thể mở các bài khác khi cần.</p>
          <ol className="journey-steps">
            {path.steps.map((step, i) => (
              <li key={step.lesson.id} className={step.done ? 'done' : path.nextIndex === i ? 'current' : ''}>
                <span className="journey-step-no" aria-hidden="true">{step.done ? '✓' : i + 1}</span>
                <Link to={`/tu-hoc/${step.lesson.id}${step.progress ? `?muc=${step.progress.lastSection}` : ''}`} aria-current={path.nextIndex === i ? 'step' : undefined}>
                  <strong>{step.lesson.number ? `Bài ${step.lesson.number}. ` : ''}{step.lesson.title}</strong>
                  <span className="small">{step.done ? 'Hoàn thành' : step.progress?.status === 'needs_review' ? 'Cần ôn thêm' : step.progress ? 'Đang học' : 'Chưa học'}</span>
                </Link>
              </li>
            ))}
          </ol>
        </details>
      ) : <Link className="small journey-all" to="/tu-hoc">Xem lộ trình và danh sách bài học</Link>}
    </section>
  );
}

export function StudyStreakCard({ data }: { data: StudentData }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', refresh); };
  }, []);
  const streak = studyStreak(data, now);
  return (
    <section className="panel study-streak" aria-label="Chuỗi ngày học của em">
      <p className="kicker">Thói quen tự học</p>
      <h2>Đều đặn mỗi ngày</h2>
      <p className="streak-total"><strong>{streak.current}</strong> ngày liên tiếp</p>
      <p className="small">{streak.learnedToday ? 'Hôm nay em đã có hoạt động học tập. Tiếp tục giữ nhịp nhé!' : streak.current ? 'Hôm nay chưa có hoạt động. Học một bài hoặc làm bài tập để nối tiếp chuỗi.' : 'Bắt đầu từ hôm nay. Một hoạt động nhỏ cũng giúp em xây thói quen học tập.'}</p>
      <ol className="streak-days" aria-label="Bảy ngày gần đây">
        {streak.recent.map(day => (
          <li key={day.date} className={`${day.active ? 'active' : ''} ${day.today ? 'today' : ''}`}>
            <time dateTime={day.date} aria-label={`Ngày ${day.date.slice(8)} tháng ${day.date.slice(5, 7)}`}><strong>{day.date.slice(8)}</strong><span>/{day.date.slice(5, 7)}</span></time>
            <span aria-label={day.active ? 'Đã học' : 'Chưa ghi nhận'}>{day.active ? '✓' : '—'}</span>
            {day.today && <small>Nay</small>}
          </li>
        ))}
      </ol>
      <p className="small"><strong>Kỷ lục: {streak.best} ngày</strong> · Tổng cộng {streak.total} ngày học</p>
      <p className="small muted">Tính theo giờ Việt Nam. Mở nội dung bài học, nộp bài có câu trả lời, chơi Toán có làm bài hoặc viết nhật ký sẽ ghi nhận ngày học. Chỉ đăng nhập không tăng chuỗi.</p>
    </section>
  );
}
