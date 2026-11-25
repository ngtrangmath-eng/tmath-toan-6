import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../data';
import { outstandingWrong } from '../domain/insights';
import { DIFFICULTY_LABELS, type Difficulty } from '../domain/types';
import { ErrorState, Loading } from '../components/States';
import { useAsync, useAuth, useTitle } from '../lib/hooks';
import { PageHero } from '../components/PageHero';

export function PracticeIndex() {
  useTitle('Luyện tập');
  const { user } = useAuth();
  const [chapter, setChapter] = useState('');
  const [diff, setDiff] = useState<Difficulty | ''>('');
  const data = useAsync(async () => {
    const [cur, qs, sets, attempts] = await Promise.all([api.getCurriculum(), api.listQuestions(), api.listPracticeSets(), user ? api.listMyAttempts() : Promise.resolve([])]);
    const assessmentQ = new Set((await api.listAssessments()).filter((a) => a.type !== 'kiem-tra-ngan').flatMap((a) => a.questionIds));
    return { cur, qs: qs.filter((q) => !assessmentQ.has(q.id) || q.lessonId), sets, attempts };
  }, [user?.id]);
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { cur, qs, sets, attempts } = data.data;
  const wrong = outstandingWrong(attempts);
  const diffQ = diff ? `&muc-do=${diff}` : '';
  const pool = qs.filter((q) => !diff || q.difficulty === diff);

  return (
    <div className="page">
      <PageHero kicker="Luyện tập" title="Luyện đến khi chắc tay" tone="sky" robot={{ mood: 'dong-vien', title: 'Cố lên nào!', text: 'Sai cũng không sao. Bấm Gợi ý để nhận từng bước nhỏ, xem lời giải rồi làm lại câu sai.' }}
        lead="Làm từng câu, bấm Kiểm tra để biết đúng sai ngay. Khi vướng, em xem gợi ý từng bước trước khi xem lời giải. Kết quả luyện tập là để tự học, không phải điểm chính thức." />
      <div className="inline-fields filters" role="group" aria-label="Bộ lọc">
        <div className="field">
          <label htmlFor="f-ch">Chương</label>
          <select id="f-ch" value={chapter} onChange={(e) => setChapter(e.target.value)}>
            <option value="">Tất cả chương</option>
            {cur.chapters.filter((c) => c.lessonIds.length).map((c) => <option key={c.id} value={c.id}>{c.short}. {c.title}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-d">Mức độ</label>
          <select id="f-d" value={diff} onChange={(e) => setDiff(e.target.value as Difficulty | '')}>
            <option value="">Mọi mức độ</option>
            {(Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((d) => <option key={d} value={d}>{DIFFICULTY_LABELS[d]}</option>)}
          </select>
        </div>
      </div>

      {user && (
        <div className="panel retry-panel">
          <div>
            <h2>Làm lại câu sai</h2>
            <p className="muted">{wrong.length ? `Em còn ${wrong.length} câu làm sai chưa sửa được.` : 'Em chưa có câu sai nào cần làm lại.'}</p>
          </div>
          {wrong.length > 0 && <Link className="btn" to="/luyen-tap/lam?cau-sai=1">Làm lại {wrong.length} câu</Link>}
        </div>
      )}

      <h2 className="section-gap">Luyện theo chương</h2>
      <div className="cols">
        {sets.filter((s) => !chapter || s.chapterId === chapter).map((s) => {
          const n = pool.filter((q) => s.questionIds.includes(q.id)).length;
          const done = attempts.filter((a) => a.activityId === s.id).length;
          return (
            <div key={s.id} className="panel practice-card">
              <h3>{s.title}</h3>
              <p className="small muted">{n} câu{diff ? ` mức ${DIFFICULTY_LABELS[diff].toLowerCase()}` : ''}{user ? ` · đã làm ${done} lượt` : ''}</p>
              {n > 0 ? <Link className="btn btn-secondary" to={`/luyen-tap/lam?bo=${s.id}${diffQ}`}>Bắt đầu</Link> : <p className="small muted">Không có câu ở mức độ này.</p>}
            </div>
          );
        })}
      </div>

      <h2 className="section-gap">Luyện theo bài</h2>
      {cur.chapters.filter((c) => (!chapter || c.id === chapter) && c.lessonIds.length).map((c) => (
        <div key={c.id} className="chapter-block">
          <h3>{c.short}. {c.title}</h3>
          <ul className="lesson-list">
            {c.lessonIds.map((id) => cur.lessons.find((l) => l.id === id)!).filter((l) => l.kind === 'lesson').map((l) => {
              const n = pool.filter((q) => q.lessonId === l.id).length;
              const done = attempts.filter((a) => a.activityId === 'bai-' + l.id).length;
              return (
                <li key={l.id}>
                  {n > 0 ? (
                    <Link to={`/luyen-tap/lam?bai=${l.id}${diffQ}`} className="lesson-link">
                      <span className="lesson-no">Bài {l.number}</span>
                      <span className="lesson-title">{l.title}</span>
                      <span className="tag">{n} câu</span>
                      {user && done > 0 && <span className="tag tag-grey">{done} lượt</span>}
                    </Link>
                  ) : (
                    <div className="lesson-link disabled">
                      <span className="lesson-no">Bài {l.number}</span>
                      <span className="lesson-title">{l.title}</span>
                      <span className="small muted">Chưa có câu hỏi</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
