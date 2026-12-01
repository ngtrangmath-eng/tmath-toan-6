import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../data';
import type { Lesson, LessonProgress } from '../domain/types';
import { Empty, ErrorState, Loading } from '../components/States';
import { useAsync, useAuth, useTitle } from '../lib/hooks';
import { PageHero } from '../components/PageHero';
import { NumberLabCard, NUMBER_LAB_CHAPTER, NUMBER_LAB_SEARCH } from '../components/NumberLabCard';
import { PrimeLabCard, PRIME_LAB_CHAPTER, PRIME_LAB_SEARCH } from '../components/PrimeLabCard';
import { ShapeLabCard, SHAPELAB_CHAPTER, SHAPELAB_SEARCH } from '../components/ShapeLabCard';
import { SymmetryLabCard, SYMMETRYLAB_CHAPTER, SYMMETRYLAB_SEARCH } from '../components/SymmetryLabCard';
import { IntegerStudioCard, INTEGER_STUDIO_CHAPTER, INTEGER_STUDIO_SEARCH } from '../components/IntegerStudioCard';
import { DataProbabilityLabCard, DATA_LAB_CHAPTER, DATA_LAB_SEARCH } from '../components/DataProbabilityLabCard';
import { GeometryDrawingLabCard, GEOMETRY_DRAWING_LAB_CHAPTER, GEOMETRY_DRAWING_LAB_SEARCH } from '../components/GeometryDrawingLabCard';
import { SmartMarketCard, SMART_MARKET_CHAPTER, SMART_MARKET_SEARCH } from '../components/SmartMarketCard';
import { FractionLabCard, FRACTION_LAB_CHAPTER, FRACTION_LAB_SEARCH } from '../components/FractionLabCard';

const chapterLabs = [
  { chapterId: NUMBER_LAB_CHAPTER, search: NUMBER_LAB_SEARCH, Card: NumberLabCard },
  { chapterId: PRIME_LAB_CHAPTER, search: PRIME_LAB_SEARCH, Card: PrimeLabCard },
  { chapterId: INTEGER_STUDIO_CHAPTER, search: INTEGER_STUDIO_SEARCH, Card: IntegerStudioCard },
  { chapterId: SHAPELAB_CHAPTER, search: SHAPELAB_SEARCH, Card: ShapeLabCard },
  { chapterId: SYMMETRYLAB_CHAPTER, search: SYMMETRYLAB_SEARCH, Card: SymmetryLabCard },
  { chapterId: FRACTION_LAB_CHAPTER, search: FRACTION_LAB_SEARCH, Card: FractionLabCard },
  { chapterId: SMART_MARKET_CHAPTER, search: SMART_MARKET_SEARCH, Card: SmartMarketCard },
  { chapterId: GEOMETRY_DRAWING_LAB_CHAPTER, search: GEOMETRY_DRAWING_LAB_SEARCH, Card: GeometryDrawingLabCard },
  { chapterId: DATA_LAB_CHAPTER, search: DATA_LAB_SEARCH, Card: DataProbabilityLabCard },
];

export const STATUS_LABEL: Record<LessonProgress['status'], { t: string; cls: string }> = {
  not_started: { t: 'Chưa học', cls: 'tag-grey' },
  in_progress: { t: 'Đang học', cls: 'tag' },
  completed: { t: 'Hoàn thành', cls: 'tag-ok' },
  needs_review: { t: 'Cần ôn thêm', cls: 'tag-warn' },
};

const searchText = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim();

export function LearnIndex() {
  useTitle('Tự học');
  const { user } = useAuth();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<LessonProgress['status'] | ''>('');
  const [params] = useSearchParams();
  const chapterTarget = params.get('chuong');
  const data = useAsync(async () => {
    const [cur, progress] = await Promise.all([api.getCurriculum(), user ? api.listMyProgress() : Promise.resolve([])]);
    return { cur, progress };
  }, [user?.id]);
  useEffect(() => {
    if (!data.loading && chapterTarget && data.data?.cur.chapters.some((ch) => ch.id === chapterTarget)) {
      document.getElementById(chapterTarget)?.scrollIntoView?.({ block: 'start' });
    }
  }, [data.loading, data.data, chapterTarget]);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { cur, progress } = data.data;
  const term = searchText(q);
  const activeStatus = user ? status : '';
  const filtered = !!term || !!activeStatus;
  const visibleLabs = chapterLabs.filter((lab) => cur.chapters.some((ch) => ch.id === lab.chapterId) && !activeStatus
    && (!term || searchText(lab.search).includes(term)));
  const matches = (lesson: Lesson) => {
    const ch = cur.chapters.find((c) => c.id === lesson.chapterId);
    const text = searchText(`${lesson.title} ${lesson.number ? `Bài ${lesson.number}` : 'Ôn tập'} ${lesson.chips.join(' ')} ${ch?.title ?? ''}`);
    return (!term || text.includes(term)) && (!activeStatus || (progress.find((p) => p.lessonId === lesson.id)?.status ?? 'not_started') === activeStatus);
  };
  const count = cur.lessons.filter(matches).length;
  const clearFilters = () => { setQ(''); setStatus(''); };
  const continuing = progress.filter((p) => p.status === 'in_progress' && cur.lessons.some((l) => l.id === p.lessonId))
    .sort((a, b) => b.lastOpenedAt.localeCompare(a.lastOpenedAt))[0];

  return (
    <div className="page">
      <PageHero kicker="Tự học" title="Học bài theo nhịp của em" tone="violet" robot={{ mood: 'huong-dan', title: 'Mình là Robot T!', text: 'Chọn một bài, đặt mục tiêu ở mục 1 rồi học lần lượt từng mục. Cuối bài nhớ tự đánh giá nhé!' }}
        lead="Mỗi bài gồm Mục tiêu, Kiến thức trọng tâm, Ví dụ minh họa, Mở rộng kiến thức (tự chọn) và Tổng kết. Cuối bài em tự đánh giá rồi chuyển sang Luyện tập.">
        <div className="inline-fields learn-filters" role="group" aria-label="Tìm và lọc bài học">
        <div className="field">
          <label htmlFor="tim-bai">Tìm bài học</label>
          <input id="tim-bai" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tên bài, số bài hoặc từ khóa" aria-describedby="tim-bai-hint" />
          <span id="tim-bai-hint" className="hint">Có thể gõ không dấu, ví dụ: uoc chung.</span>
        </div>
        {user && <div className="field">
          <label htmlFor="loc-tien-do">Tiến độ học tập</label>
          <select id="loc-tien-do" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
            <option value="">Tất cả bài học</option>
            {(Object.keys(STATUS_LABEL) as LessonProgress['status'][]).map((key) => <option key={key} value={key}>{STATUS_LABEL[key].t}</option>)}
          </select>
        </div>}
        </div>
        <Link className="btn btn-secondary" to="/studio">Khám phá TMath Studio</Link>
      </PageHero>
      {user && continuing && <div className="panel learn-continue">
        <div><h2>Tiếp tục bài đang học</h2><p>{cur.lessons.find((l) => l.id === continuing.lessonId)?.title}</p></div>
        <Link className="btn" to={`/tu-hoc/${continuing.lessonId}`}>Học tiếp →</Link>
      </div>}
      {filtered && <div className="learn-results">
        <p className="small muted" role="status">Tìm thấy {count} bài học{visibleLabs.length ? ` và ${visibleLabs.length} hoạt động thực hành` : ''} phù hợp.</p>
        <button className="btn btn-ghost btn-sm" onClick={clearFilters}>Xóa bộ lọc</button>
      </div>}
      {filtered && count === 0 && !visibleLabs.length && <Empty title="Chưa tìm thấy bài học" action={<button className="btn btn-secondary" onClick={clearFilters}>Xem tất cả bài học</button>}>
        Em thử từ khóa khác hoặc thay đổi bộ lọc tiến độ nhé.
      </Empty>}
      {cur.semesters.map((s) => {
        if (filtered && !visibleLabs.some((lab) => s.chapterIds.includes(lab.chapterId)) && !s.chapterIds.some((cid) => cur.chapters.find((c) => c.id === cid)?.lessonIds.some((id) => cur.lessons.some((l) => l.id === id && matches(l))))) return null;
        return (
        <section key={s.id} className="semester">
          <h2>{s.title}</h2>
          {s.chapterIds.length === 0 && <p className="muted">Học liệu Học kì II đang được giáo viên biên soạn.</p>}
          {s.chapterIds.map((cid) => {
            const ch = cur.chapters.find((c) => c.id === cid);
            if (!ch) return null;
            const lessons = ch.lessonIds.map((id) => cur.lessons.find((l) => l.id === id)).filter((l): l is Lesson => !!l && matches(l));
            const labs = visibleLabs.filter((lab) => lab.chapterId === cid);
            if (filtered && !lessons.length && !labs.length) return null;
            return (
              <div key={cid} id={cid} className="chapter-block">
                <h3><span className="chapter-roman">{ch.short}.</span> {ch.title}</h3>
                {labs.map(({ Card, chapterId }) => <Card key={chapterId} />)}
                {lessons.length === 0 ? (
                  !labs.length && <p className="muted small">Chương này chưa có học liệu trên website.</p>
                ) : (
                  <ul className="lesson-list">
                    {lessons.map((l) => {
                      const p = progress.find((x) => x.lessonId === l.id);
                      const st = STATUS_LABEL[p?.status ?? 'not_started'];
                      return (
                        <li key={l.id}>
                          <Link to={`/tu-hoc/${l.id}`} className="lesson-link">
                            <span className="lesson-no">{l.kind === 'review' ? 'Ôn' : l.number ? `Bài ${l.number}` : 'Bài'}</span>
                            <span className="lesson-title">{l.title}</span>
                            {l.status !== 'published' && <span className="tag tag-warn">{l.status === 'draft' ? 'Bản nháp' : 'Đang ẩn'}</span>}
                            {user && <span className={`tag ${st.cls}`}>{st.t}</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </section>
      ); })}
    </div>
  );
}
