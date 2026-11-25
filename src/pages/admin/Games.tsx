import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GameData, Generators, LessonGames, Missions, RunResults } from './GameWorldAdmin';
import { api } from '../../data';
import {
  KEYWORD_CATEGORY_LABELS, KEYWORD_DIFFICULTY_LABELS, type HistoryKeyword, type KeywordCategory, type KeywordDifficulty,
} from '../../domain/keywords';
import { ConfirmButton } from '../../components/ConfirmButton';
import { Empty, ErrorState, Loading } from '../../components/States';
import { downloadText, toCsv } from '../../lib/csv';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../../lib/hooks';

type Tab = 'nhiem-vu' | 'theo-bai' | 'ket-qua-tw' | 'du-lieu' | 'mau-cau-hoi' | 'tu-khoa' | 'bo-choi' | 'ket-qua';
const TABS: [Tab, string][] = [
  ['nhiem-vu', 'Nhiệm vụ theo lớp'], ['theo-bai', 'Trò chơi theo bài'], ['ket-qua-tw', 'Kết quả và báo cáo'], ['du-lieu', 'Dữ liệu trò chơi'], ['mau-cau-hoi', 'Mẫu sinh câu hỏi'],
  ['tu-khoa', 'Rương: ngân hàng từ khóa'], ['bo-choi', 'Rương: bộ chơi giao lớp'], ['ket-qua', 'Rương: kết quả'],
];

export function AdminGames() {
  useTitle('Quản lý trò chơi');
  const [params, setParams] = useSearchParams();
  const tab = (TABS.some(([k]) => k === params.get('tab')) ? params.get('tab') : 'nhiem-vu') as Tab;
  const setTab = (t: Tab) => setParams({ tab: t }, { replace: true });
  return (
    <div>
      <p className="muted">TMath Game World: 8 trò chơi dùng chung ngân hàng câu hỏi và hồ sơ học sinh. Máy chủ tạo màn chơi, giữ đáp án, chấm từng câu và tính huy hiệu; thầy cô giao nhiệm vụ, chọn trò chơi cho bài, bổ sung dữ liệu mà không cần sửa mã nguồn.</p>
      <div className="tabs" role="tablist" aria-label="Quản lý trò chơi">
        {TABS.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>
      {tab === 'nhiem-vu' && <Missions />}
      {tab === 'theo-bai' && <LessonGames />}
      {tab === 'ket-qua-tw' && <RunResults />}
      {tab === 'du-lieu' && <GameData />}
      {tab === 'mau-cau-hoi' && <Generators />}
      {tab === 'tu-khoa' && <><p className="muted">Trò chơi “Cái rương bí mật – Giải mã lịch sử”: học sinh giải câu hỏi Toán trong ngân hàng câu hỏi để mở chữ, rồi đoán từ khóa lịch sử.</p><Keywords /></>}
      {tab === 'bo-choi' && <GameSets />}
      {tab === 'ket-qua' && <Results />}
    </div>
  );
}

const blank = (): HistoryKeyword => ({
  id: '', keyword: '', accept: [], category: 'dia-danh', difficulty: 'trung-binh', hint1: '', hint2: '', explanation: '', keyFacts: ['', '', ''],
  quiz: { question: '', options: ['', '', '', ''], answer: 0, explanation: '' }, image: null, sources: [], status: 'published',
});

function Keywords() {
  const toast = useToast();
  const data = useAsync(() => api.listKeywords({ includeHidden: true }), []);
  const [editing, setEditing] = useState<HistoryKeyword | null>(null);
  const [cat, setCat] = useState<KeywordCategory | ''>('');
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  if (editing) return <KeywordForm k={editing} onDone={() => { setEditing(null); data.reload(); }} />;
  const list = data.data.filter((k) => !cat || k.category === cat);
  return (
    <div className="stack">
      <div className="btn-row" style={{ justifyContent: 'space-between' }}>
        <div className="field" style={{ margin: 0, minWidth: 220 }}>
          <label htmlFor="kw-cat">Nhóm</label>
          <select id="kw-cat" value={cat} onChange={(e) => setCat(e.target.value as KeywordCategory | '')}>
            <option value="">Tất cả ({data.data.length})</option>
            {(Object.keys(KEYWORD_CATEGORY_LABELS) as KeywordCategory[]).map((c) => <option key={c} value={c}>{KEYWORD_CATEGORY_LABELS[c]}</option>)}
          </select>
        </div>
        <button className="btn" onClick={() => setEditing(blank())}>Thêm từ khóa</button>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Từ khóa</th><th>Nhóm</th><th>Độ khó</th><th>Ảnh</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
          <tbody>
            {list.map((k) => (
              <tr key={k.id}>
                <td><strong>{k.keyword}</strong>{k.custom && <span className="tag tag-grey" style={{ marginLeft: 6 }}>Soạn trên web</span>}</td>
                <td className="small">{KEYWORD_CATEGORY_LABELS[k.category]}</td>
                <td className="small">{KEYWORD_DIFFICULTY_LABELS[k.difficulty]}</td>
                <td className="small">{k.image ? '✓' : <span className="muted">Chưa có</span>}</td>
                <td>{k.status === 'published' ? <span className="tag tag-ok">Đang dùng</span> : <span className="tag tag-warn">Đang ẩn</span>}</td>
                <td>
                  <div className="btn-row">
                    <button className="btn btn-ghost btn-sm" onClick={() => setEditing(k)}>Sửa</button>
                    <button className="btn btn-ghost btn-sm" onClick={async () => { try { await api.saveKeyword({ ...k, status: k.status === 'published' ? 'hidden' : 'published' }); data.reload(); } catch (e) { toast(errorText(e), 'error'); } }}>{k.status === 'published' ? 'Ẩn' : 'Hiện'}</button>
                    <ConfirmButton confirmText="Bấm lần nữa để xóa" onConfirm={async () => { try { await api.deleteKeyword(k.id); toast('Đã xóa từ khóa'); data.reload(); } catch (e) { toast(errorText(e), 'error'); } }}>Xóa</ConfirmButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Thu nhỏ ảnh giáo viên tải lên (tối đa 900px, JPEG) để lưu gọn. */
function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('Tệp được chọn không phải là ảnh.'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không đọc được tệp ảnh.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Ảnh bị lỗi, hãy chọn ảnh khác.'));
      img.onload = () => {
        const scale = Math.min(1, 900 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function KeywordForm({ k, onDone }: { k: HistoryKeyword; onDone: () => void }) {
  const toast = useToast();
  const [f, setF] = useState<HistoryKeyword>({ ...k, keyFacts: [...k.keyFacts, '', '', ''].slice(0, 3), quiz: { ...k.quiz, options: [...k.quiz.options, '', '', '', ''].slice(0, 4) } });
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof HistoryKeyword>(key: K, v: HistoryKeyword[K]) => setF({ ...f, [key]: v });
  const words = f.explanation.trim() ? f.explanation.trim().split(/\s+/).length : 0;
  const img = f.image ?? { url: '', alt: '', credit: '', pageUrl: '' };
  return (
    <form className="stack" onSubmit={async (e) => {
      e.preventDefault();
      setBusy(true);
      try {
        await api.saveKeyword({ ...f, image: img.url.trim() ? { ...img, url: img.url.trim(), alt: img.alt.trim() || f.keyword } : null, sources: f.sources.map((s) => s.trim()).filter(Boolean) });
        toast('Đã lưu từ khóa');
        onDone();
      } catch (x) { toast(errorText(x), 'error'); } finally { setBusy(false); }
    }}>
      <button type="button" className="link-btn small" onClick={onDone}>← Danh sách từ khóa</button>
      <div className="panel">
        <h2>{k.id ? `Sửa từ khóa “${k.keyword}”` : 'Thêm từ khóa'}</h2>
        <div className="inline-fields">
          <div className="field"><label htmlFor="k-word">Từ khóa (có dấu)</label><input id="k-word" type="text" value={f.keyword} maxLength={40} onChange={(e) => set('keyword', e.target.value)} required /><span className="hint">Mốc thời gian viết dạng ngày/tháng/năm, ví dụ 2/9/1945.</span></div>
          <div className="field"><label htmlFor="k-cat">Nhóm</label><select id="k-cat" value={f.category} onChange={(e) => set('category', e.target.value as KeywordCategory)}>{(Object.keys(KEYWORD_CATEGORY_LABELS) as KeywordCategory[]).map((c) => <option key={c} value={c}>{KEYWORD_CATEGORY_LABELS[c]}</option>)}</select></div>
          <div className="field"><label htmlFor="k-diff">Độ khó</label><select id="k-diff" value={f.difficulty} onChange={(e) => set('difficulty', e.target.value as KeywordDifficulty)}>{(Object.keys(KEYWORD_DIFFICULTY_LABELS) as KeywordDifficulty[]).map((d) => <option key={d} value={d}>{KEYWORD_DIFFICULTY_LABELS[d]}</option>)}</select><span className="hint">Ảnh gợi ý mờ hơn khi khó hơn.</span></div>
        </div>
        <div className="field"><label htmlFor="k-acc">Cách viết khác được chấp nhận (cách nhau bởi dấu phẩy)</label><input id="k-acc" type="text" value={(f.accept ?? []).join(', ')} onChange={(e) => set('accept', e.target.value.split(',').map((x) => x.trim()).filter(Boolean))} placeholder="Ví dụ: Cách mạng tháng 8" /><span className="hint">Không cần nhập bản không dấu – hệ thống tự chấp nhận.</span></div>
      </div>
      <div className="panel">
        <h3>Gợi ý</h3>
        <div className="field"><label htmlFor="k-h1">Gợi ý 1 – Mô tả</label><textarea id="k-h1" value={f.hint1} onChange={(e) => set('hint1', e.target.value)} required rows={2} /></div>
        <div className="field"><label htmlFor="k-h2">Gợi ý 2 – Dấu mốc (thời gian, vị trí, sự kiện liên quan)</label><textarea id="k-h2" value={f.hint2} onChange={(e) => set('hint2', e.target.value)} required rows={2} /></div>
        <p className="small muted">Gợi ý không nên chứa nguyên từ khóa.</p>
        <h3>Gợi ý 3 – Hình ảnh</h3>
        <div className="inline-fields">
          <div className="field"><label htmlFor="k-img">Đường dẫn ảnh (https://)</label><input id="k-img" type="text" value={img.url.startsWith('data:') ? '(ảnh đã tải lên từ máy)' : img.url} readOnly={img.url.startsWith('data:')} onChange={(e) => set('image', { ...img, url: e.target.value })} /></div>
          <div className="field"><label htmlFor="k-up">Hoặc tải ảnh từ máy</label><input id="k-up" type="file" accept="image/*" onChange={async (e) => { const file = e.target.files?.[0]; if (!file) return; try { set('image', { ...img, url: await resizeImage(file) }); } catch (x) { toast(errorText(x), 'error'); } }} /></div>
        </div>
        <div className="inline-fields">
          <div className="field"><label htmlFor="k-alt">Mô tả ảnh</label><input id="k-alt" type="text" value={img.alt} onChange={(e) => set('image', { ...img, alt: e.target.value })} /></div>
          <div className="field"><label htmlFor="k-credit">Tác giả, giấy phép ảnh</label><input id="k-credit" type="text" value={img.credit ?? ''} onChange={(e) => set('image', { ...img, credit: e.target.value })} /></div>
        </div>
        {img.url && <div className="admin-img-preview"><img src={img.url} alt={img.alt || 'Xem trước ảnh'} referrerPolicy="no-referrer" /> <button type="button" className="btn btn-ghost btn-sm" onClick={() => set('image', null)}>Bỏ ảnh</button></div>}
        <p className="small muted">Chỉ dùng ảnh đúng địa danh/sự kiện và được phép sử dụng.</p>
      </div>
      <div className="panel">
        <h3>Khám phá lịch sử</h3>
        <div className="field"><label htmlFor="k-exp">Giải thích ý nghĩa lịch sử</label><textarea id="k-exp" value={f.explanation} onChange={(e) => set('explanation', e.target.value)} rows={5} required /><span className={`hint ${words && (words < 60 || words > 100) ? 'warn-text' : ''}`}>{words} từ – nên 60–100 từ.</span></div>
        <fieldset className="field"><legend className="label">Thông tin cần ghi nhớ (2–3 ý)</legend>
          {f.keyFacts.map((x, i) => <input key={i} type="text" aria-label={`Ý ${i + 1}`} value={x} onChange={(e) => set('keyFacts', f.keyFacts.map((y, j) => (j === i ? e.target.value : y)))} style={{ marginBottom: 6 }} />)}
        </fieldset>
        <div className="field"><label htmlFor="k-q">Câu hỏi củng cố</label><input id="k-q" type="text" value={f.quiz.question} onChange={(e) => set('quiz', { ...f.quiz, question: e.target.value })} required /></div>
        <fieldset className="field"><legend className="label">Phương án (chọn đáp án đúng)</legend>
          {f.quiz.options.map((o, i) => (
            <div key={i} className="option-row">
              <label className="check"><input type="radio" name="kq" checked={f.quiz.answer === i} onChange={() => set('quiz', { ...f.quiz, answer: i })} />{'ABCD'[i]}</label>
              <input type="text" aria-label={`Phương án ${'ABCD'[i]}`} value={o} onChange={(e) => set('quiz', { ...f.quiz, options: f.quiz.options.map((y, j) => (j === i ? e.target.value : y)) })} required />
            </div>
          ))}
        </fieldset>
        <div className="field"><label htmlFor="k-qe">Giải thích đáp án</label><input id="k-qe" type="text" value={f.quiz.explanation} onChange={(e) => set('quiz', { ...f.quiz, explanation: e.target.value })} /></div>
        <div className="field"><label htmlFor="k-src">Nguồn tham khảo (mỗi dòng một đường dẫn)</label><textarea id="k-src" rows={3} value={f.sources.join('\n')} onChange={(e) => set('sources', e.target.value.split('\n'))} /></div>
        <label className="check"><input type="checkbox" checked={f.status === 'published'} onChange={(e) => set('status', e.target.checked ? 'published' : 'hidden')} /> Cho học sinh chơi từ khóa này</label>
      </div>
      <div className="btn-row sticky-actions"><button className="btn" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu từ khóa'}</button><button type="button" className="btn btn-ghost" onClick={onDone}>Hủy</button></div>
    </form>
  );
}

function GameSets() {
  const { user } = useAuth();
  const toast = useToast();
  const data = useAsync(async () => ({ sets: await api.listGameSets(), classes: await api.listClasses(), keywords: await api.listKeywords(), cur: await api.getCurriculum() }), []);
  const [f, setF] = useState({ title: '', classId: '', chapter: '', lessonId: '', keywordIds: [] as string[] });
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const { sets, classes, keywords, cur } = data.data;
  const lessons = f.chapter ? cur.lessons.filter((l) => l.chapterId === `chuong-${f.chapter}`) : [];
  return (
    <div className="cols-2">
      <form className="panel" onSubmit={async (e) => {
        e.preventDefault();
        try {
          await api.saveGameSet({ id: '', title: f.title, classId: f.classId || null, chapter: f.chapter ? Number(f.chapter) : null, lessonId: f.lessonId || null, keywordIds: f.keywordIds, status: 'published' });
          toast('Đã giao bộ chơi');
          setF({ title: '', classId: f.classId, chapter: '', lessonId: '', keywordIds: [] });
          data.reload();
        } catch (x) { toast(errorText(x), 'error'); }
      }}>
        <h2>Tạo bộ chơi cho lớp</h2>
        <div className="field"><label htmlFor="s-title">Tên bộ chơi</label><input id="s-title" type="text" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Ví dụ: Ôn Chương II – Mốc son lịch sử" required /></div>
        <div className="field">
          <label htmlFor="s-class">Lớp</label>
          <select id="s-class" value={f.classId} onChange={(e) => setF({ ...f, classId: e.target.value })} required={user?.role !== 'admin'}>
            {user?.role === 'admin' ? <option value="">Tất cả học sinh</option> : <option value="">Chọn lớp</option>}
            {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="inline-fields">
          <div className="field"><label htmlFor="s-ch">Câu hỏi Toán của chương</label><select id="s-ch" value={f.chapter} onChange={(e) => setF({ ...f, chapter: e.target.value, lessonId: '' })}><option value="">Tất cả chương</option>{cur.chapters.filter((c) => c.lessonIds.length).map((c) => <option key={c.id} value={c.id.split('-')[1]}>{c.short}. {c.title}</option>)}</select></div>
          {lessons.length > 0 && <div className="field"><label htmlFor="s-l">Bài</label><select id="s-l" value={f.lessonId} onChange={(e) => setF({ ...f, lessonId: e.target.value })}><option value="">Cả chương</option>{lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</select></div>}
        </div>
        <fieldset className="field"><legend className="label">Từ khóa ({f.keywordIds.length} đã chọn)</legend>
          <div className="lesson-picks">
            {keywords.map((k) => (
              <label key={k.id} className="check small"><input type="checkbox" checked={f.keywordIds.includes(k.id)} onChange={(e) => setF({ ...f, keywordIds: e.target.checked ? [...f.keywordIds, k.id] : f.keywordIds.filter((x) => x !== k.id) })} />{k.keyword} <span className="muted">· {KEYWORD_CATEGORY_LABELS[k.category]}</span></label>
            ))}
          </div>
        </fieldset>
        <button className="btn">Giao bộ chơi</button>
      </form>
      <div className="panel">
        <h2>Bộ chơi đã giao</h2>
        {sets.length === 0 ? <p className="muted">Chưa có bộ chơi. Khi chưa giao, học sinh tự chọn chủ đề Toán và nhóm từ khóa.</p> : (
          <ul className="set-list">
            {sets.map((s) => (
              <li key={s.id}>
                <div>
                  <strong>{s.title}</strong>
                  <div className="small muted">{s.classId ? classes.find((c) => c.id === s.classId)?.name : 'Tất cả học sinh'} · {s.keywordIds.length} từ khóa · {s.lessonId ? cur.lessons.find((l) => l.id === s.lessonId)?.title : s.chapter ? `Chương ${s.chapter}` : 'Tất cả chương'}</div>
                </div>
                <ConfirmButton confirmText="Bấm lần nữa để xóa" onConfirm={async () => { await api.deleteGameSet(s.id); data.reload(); }}>Xóa</ConfirmButton>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Results() {
  const classes = useAsync(() => api.listClasses(), []);
  const [classId, setClassId] = useState('');
  const [anon, setAnon] = useState(true);
  const id = classId || classes.data?.[0]?.id || '';
  const rows = useAsync(async () => (id ? api.gameReport(id) : []), [id]);
  if (classes.loading) return <Loading />;
  if (!classes.data?.length) return <Empty title="Chưa có lớp">Tạo lớp trong mục Lớp học để xem kết quả trò chơi.</Empty>;
  const name = (i: number, n: string) => (anon ? `HS${String(i + 1).padStart(2, '0')}` : n);
  const cls = classes.data.find((c) => c.id === id);
  return (
    <div className="stack">
      <div className="inline-fields filters">
        <div className="field"><label htmlFor="gr-class">Lớp</label><select id="gr-class" value={id} onChange={(e) => setClassId(e.target.value)}>{classes.data.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="field"><span className="label">Xuất dữ liệu</span>
          <div className="btn-row">
            <label className="check small"><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Ẩn danh</label>
            <button className="btn btn-secondary btn-sm" disabled={!rows.data?.length} onClick={() => {
              const head = ['Học sinh', 'Lượt chơi', 'Từ khóa giải mã đúng', 'Từ khóa đã gặp', 'Câu Toán đúng', 'Câu Toán sai', 'Gợi ý đã dùng', 'Lần đoán', 'Điểm thưởng', 'Lần chơi gần nhất'];
              const body = rows.data!.map((r, i) => [name(i, r.student.displayName), r.plays, r.solved, r.keywords.join('; '), r.mathCorrect, r.mathWrong, r.hintsUsed, r.guesses, r.points, r.lastPlayedAt ? new Date(r.lastPlayedAt).toLocaleString('vi-VN') : '']);
              downloadText(`TMath_ruong-bi-mat_${cls?.name ?? ''}${anon ? '_an-danh' : ''}.csv`, toCsv([head, ...body]));
            }}>Tải CSV</button>
          </div>
        </div>
      </div>
      {rows.loading ? <Loading /> : !rows.data?.length ? <Empty title="Lớp chưa có học sinh" /> : (
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Học sinh</th><th>Lượt chơi</th><th>Giải mã đúng</th><th>Câu Toán đúng/sai</th><th>Gợi ý</th><th>Lần đoán</th><th>Điểm</th><th>Từ khóa đã gặp</th></tr></thead>
            <tbody>
              {rows.data.map((r, i) => (
                <tr key={r.student.id}>
                  <td>{name(i, r.student.displayName)}</td><td>{r.plays}</td><td>{r.solved}</td><td>{r.mathCorrect}/{r.mathWrong}</td><td>{r.hintsUsed}</td><td>{r.guesses}</td><td>{r.points}</td>
                  <td className="small">{r.keywords.join(', ') || '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="small muted">Điểm trò chơi là minh chứng hứng thú và luyện tập, không dùng thay điểm đánh giá.</p>
    </div>
  );
}
