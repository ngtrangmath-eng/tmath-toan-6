import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../data';
import { Blocks } from '../components/Blocks';
import { ErrorState, Loading } from '../components/States';
import { PageHero } from '../components/PageHero';
import { useAsync, useTitle } from '../lib/hooks';
import { MIDTERM_REVIEW_PATH, MIDTERM_TOPICS } from '../domain/midterm-review';

export function MidtermReview() {
  useTitle('Ôn tập kiểm tra giữa kì I');
  const [params] = useSearchParams();
  const topic = MIDTERM_TOPICS.find(t => String(t.number) === params.get('chu-de')) ?? MIDTERM_TOPICS[0];
  const data = useAsync(async () => {
    const [sets, all] = await Promise.all([api.listPracticeSets(), api.listQuestions()]);
    const set = sets.find(s => s.id === topic.id);
    if (!set) throw new Error('Chủ đề chưa tải được. Em tải lại trang để nhận bộ ôn tập mới.');
    return set.questionIds.map(id => all.find(q => q.id === id)).filter(q => q !== undefined);
  }, [topic.id]);
  return <div className="page page-narrow">
    <Link className="small" to="/kiem-tra">Về mục Kiểm tra</Link>
    <PageHero kicker="Toán Cô Trang · Toán 6" title="Ôn tập kiểm tra giữa kì I" tone="mint" lead="5 chủ đề, 90 bài và ý luyện tập. Đọc kiến thức cần nhớ, tự làm bài rồi mở lời giải tham khảo để đối chiếu. Chọn Luyện từng câu để kiểm tra đáp án và lưu kết quả khi đã đăng nhập." />
    <nav className="btn-row" aria-label="Chọn chủ đề ôn tập">
      {MIDTERM_TOPICS.map(t => <Link key={t.id} className={`btn btn-sm ${t.id === topic.id ? '' : 'btn-secondary'}`} aria-current={t.id === topic.id ? 'page' : undefined} to={`${MIDTERM_REVIEW_PATH}?chu-de=${t.number}`}>Chủ đề {t.number}: {t.title}</Link>)}
    </nav>
    <section className="panel section-gap" aria-labelledby="review-topic-title">
      <p className="kicker">Chủ đề {topic.number} · {topic.count} bài và ý</p><h2 id="review-topic-title">{topic.title}</h2><p>{topic.description}</p>
      <div className="content"><h3>Kiến thức cần nhớ</h3><Blocks blocks={topic.notes} /></div>
      <div className="btn-row"><Link className="btn" to={`/luyen-tap/lam?bo=${topic.id}`}>Luyện từng câu</Link><a className="btn btn-ghost" href={`${import.meta.env.BASE_URL}on-tap-giua-ki-1/Toan_co_Trang_5_chu_de_TEX.zip`} download>Tải tài liệu TEX gốc</a></div>
    </section>
    <p className="small muted">Bài tính và tìm x được kiểm tra đáp số tự động. Bài toán thực tế, hình học và chứng minh được tự chấm theo lời giải tham khảo. Bộ tài liệu có cả số nguyên và nội dung nâng cao; em chọn phần theo hướng dẫn ôn tập của thầy cô.</p>
    {data.loading ? <Loading /> : data.error ? <ErrorState error={data.error} onRetry={data.reload} /> : <div className="stack">
      {data.data?.map((q, i) => <article className="panel" key={q.id}>
        <h3>{topic.number <= 2 ? `Câu ${i+1}` : `Bài ${i+1}`}</h3><div className="content"><Blocks blocks={q.stem} /></div>
        <details className="solution"><summary>Lời giải tham khảo</summary><div className="content"><Blocks blocks={q.solution} /></div></details>
      </article>)}
    </div>}
  </div>;
}
