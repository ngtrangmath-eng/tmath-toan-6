import { Link, useSearchParams } from 'react-router-dom';
import { IconBook, IconChart, IconCheck, IconFlask, IconRuler } from '../components/Icons';
import { StudioWorkbench } from '../components/StudioSpotlight';
import { useTitle } from '../lib/hooks';
import { findStudioWorkshops, STUDIO_ACTIVITY_COUNT, STUDIO_GROUPS, STUDIO_WORKSHOPS, type StudioGroup } from '../studio/catalog';

export function Studio() {
  useTitle('TMath Studio');
  const [params, setParams] = useSearchParams();
  const group = STUDIO_GROUPS.some(item => item.id === params.get('nhom')) ? params.get('nhom') as StudioGroup : '';
  const query = params.get('q') ?? '';
  const workshops = findStudioWorkshops(query, group);
  function changeFilter(key: 'q' | 'nhom', value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: key === 'q' });
  }
  return (
    <div className="page studio-page">
      <header className="studio-hero">
        <div>
          <p className="studio-eyebrow"><IconFlask size={24} /> KHÔNG GIAN THỰC NGHIỆM TOÁN 6</p>
          <h1>TMath Studio</h1>
          <p className="studio-hero-tagline">Học từ những lần tự tay khám phá.</p>
          <p>Chọn một xưởng, thử mô hình và kiểm chứng điều em tìm ra. Mỗi trải nghiệm giúp em nối kiến thức trong sách với cuộc sống.</p>
          <dl className="studio-stats">
            <div><dt>Xưởng theo chương</dt><dd>{STUDIO_WORKSHOPS.length}</dd></div>
            <div><dt>Hoạt động tương tác</dt><dd>{STUDIO_ACTIVITY_COUNT}</dd></div>
            <div><dt>Học kì</dt><dd>2</dd></div>
          </dl>
        </div>
        <StudioWorkbench />
      </header>

      <ol className="studio-method" aria-label="Cách học với TMath Studio">
        <li><IconFlask size={26} /><div><strong>Thử mô hình</strong><span>Chạm, kéo thả, đo và dựng hình.</span></div></li>
        <li><IconCheck size={26} /><div><strong>Kiểm chứng kết quả</strong><span>Quan sát, tính toán và thử lại.</span></div></li>
        <li><IconBook size={26} /><div><strong>Mang vào bài học</strong><span>Rút ra quy tắc, tự học và luyện tập.</span></div></li>
      </ol>

      <section className="studio-library" aria-labelledby="studio-library-title">
        <div className="studio-library-heading">
          <div><p className="kicker">Chọn nơi em muốn khám phá</p><h2 id="studio-library-title">Một chương, một thế giới trải nghiệm</h2></div>
          <div className="field studio-search"><label htmlFor="studio-query">Tìm xưởng hoặc bài học</label><input id="studio-query" type="search" value={query} onChange={event => changeFilter('q', event.target.value)} placeholder="Phân số, đối xứng, Chương VII…" /></div>
        </div>
        <div className="studio-filter" role="group" aria-label="Lọc xưởng theo chủ đề">
          <button aria-pressed={!group} onClick={() => changeFilter('nhom', '')}>Tất cả xưởng</button>
          {STUDIO_GROUPS.map(item => <button key={item.id} aria-pressed={group === item.id} onClick={() => changeFilter('nhom', item.id)}>{item.label}</button>)}
        </div>
        <p className="studio-result-count" role="status" aria-live="polite">Hiển thị {workshops.length} xưởng{group ? ` · ${STUDIO_GROUPS.find(item => item.id === group)?.label}` : ''}.</p>
        {workshops.length ? <div className="studio-grid">
          {workshops.map(lab => {
            const Icon = lab.group === 'hinh' ? IconRuler : lab.group === 'du-lieu' ? IconChart : IconFlask;
            return (
              <article className={`studio-card studio-card-${lab.group}`} key={lab.chapter} aria-labelledby={`studio-title-${lab.chapter}`}>
                <div className="studio-card-top"><span>Chương {lab.roman}</span><span>Học kì {lab.semester === 1 ? 'I' : 'II'}</span></div>
                <div className="studio-card-brand"><span className="studio-card-icon"><Icon size={31} /></span><p>{lab.name}<small>{lab.scope} · {lab.count} {lab.unit}</small></p></div>
                <h3 id={`studio-title-${lab.chapter}`}>{lab.title}</h3>
                <p className="studio-card-description">{lab.description}</p>
                <div className="studio-card-actions"><a className="btn" href={`${import.meta.env.BASE_URL}${lab.path}`}>Vào xưởng<span className="sr-only"> {lab.name}</span></a><Link to={`/tu-hoc?chuong=chuong-${lab.chapter}`}>Xem chương {lab.roman}</Link></div>
              </article>
            );
          })}
        </div> : <div className="studio-empty"><h3>Chưa tìm thấy xưởng phù hợp</h3><p>Em thử từ khóa khác hoặc mở lại tất cả xưởng nhé.</p><button className="btn btn-secondary" onClick={() => setParams({})}>Xem tất cả xưởng</button></div>}
      </section>
      <p className="studio-storage-note">Em có thể vào các xưởng ngay, không cần đăng nhập. Tiến độ được lưu riêng trong từng xưởng trên trình duyệt và thiết bị em đang dùng.</p>
    </div>
  );
}
