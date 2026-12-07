import { useState } from 'react';
import { api } from '../data';
import type { AttemptAnswer, EssayResponse, Question } from '../domain/types';
import type { MIDTERM_TOPICS } from '../domain/midterm-review';
import { applySelfGrade, gradeAnswer } from '../domain/grading';
import { errorText, useAuth, useToast } from '../lib/hooks';
import { markStep, updateTrial } from '../lib/trial';
import { Blocks } from './Blocks';
import { MathText } from './MathText';
import { MathAnswer } from './math/MathAnswer';

interface Work { response: EssayResponse; checked: boolean; selfGrade?: AttemptAnswer['selfGrade'] }
const empty = (): Work => ({ response: { work: '', final: '' }, checked: false });
export function MidtermWorksheet({ topic, questions }: { topic: typeof MIDTERM_TOPICS[number]; questions: Question[] }) {
  const { user } = useAuth(), toast = useToast();
  const [works, setWorks] = useState<Record<string, Work>>({});
  const [startedAt] = useState(() => new Date().toISOString());
  const [saving, setSaving] = useState(false), [saved, setSaved] = useState(false);
  const checked = questions.filter(q => works[q.id]?.checked);
  function edit(id: string, field: keyof EssayResponse, value: string) {
    setWorks(old => ({ ...old, [id]: { response: { ...(old[id] ?? empty()).response, [field]: value }, checked: false } }));
    setSaved(false);
  }
  async function save() {
    if (saving || saved || !checked.length) return;
    const answers: AttemptAnswer[] = checked.map(q => {
      const work = works[q.id];
      const answer: AttemptAnswer = { questionId: q.id, version: q.version, response: work.response, usedHints: 0, ...gradeAnswer(q, work.response) };
      return q.type === 'essay' && work.selfGrade ? applySelfGrade(answer, work.selfGrade) : answer;
    });
    const input = { activityId: topic.id, title: `Ôn tập giữa kì I – Chủ đề ${topic.number}. ${topic.title}`, chapterId: `chuong-${questions[0].chapter}`, lessonId: null, questionIds: questions.map(q => q.id), answers, startedAt };
    setSaving(true);
    try {
      if (user) await api.savePracticeAttempt(input);
      else {
        updateTrial(data => ({ ...data, attempts: [...data.attempts, { ...input, finishedAt: new Date().toISOString() }].slice(-10) }));
        markStep('luyen-tap');
      }
      setSaved(true); toast(user ? 'Đã lưu bài làm và kết quả vào hồ sơ của em.' : 'Đã lưu bài học thử trên thiết bị này.');
    } catch (error) { toast(errorText(error), 'error'); }
    finally { setSaving(false); }
  }
  return <div className="stack">
    {questions.map((q, i) => {
      const item = works[q.id] ?? empty(), short = q.type === 'short';
      const canCheck = !!item.response.work.trim() && (!short || !!item.response.final.trim());
      const result = item.checked ? gradeAnswer(q, item.response) : null;
      return <article className="panel" key={q.id} aria-labelledby={`review-heading-${q.id}`}>
        <h3 id={`review-heading-${q.id}`}>{topic.number <= 2 ? `Câu ${i+1}` : `Bài ${i+1}`}</h3>
        <div className="content"><Blocks blocks={q.stem} /></div>
        <MathAnswer id={`review-work-${q.id}`} label={`Bài làm của em – câu ${i+1}`} rows={4} value={item.response.work} disabled={saving}
          onChange={value => edit(q.id, 'work', value)} hint="Trình bày cách làm vào ô dưới đây. Có thể dùng bảng kí hiệu để viết công thức Toán." />
        {short && <div className="field" style={{ maxWidth: 320 }}><label htmlFor={`review-final-${q.id}`}>Đáp số của em</label>
          <input id={`review-final-${q.id}`} type="text" inputMode="decimal" autoComplete="off" maxLength={200} value={item.response.final} disabled={saving} onChange={e => edit(q.id, 'final', e.target.value)} placeholder="Nhập kết quả cuối cùng" /></div>}
        <div className="btn-row"><button className="btn btn-secondary" disabled={!canCheck || saving} aria-label={`Kiểm tra đáp án câu ${i+1}`} onClick={() => {
          if (!canCheck || saving) return;
          setWorks(old => ({ ...old, [q.id]: { ...(old[q.id] ?? empty()), checked: true } })); setSaved(false);
        }}>Kiểm tra đáp án</button></div>
        {!canCheck && <p className="hint">{short ? 'Nhập bài làm và đáp số để kiểm tra.' : 'Nhập bài làm để mở lời giải và đối chiếu.'}</p>}
        {item.checked && <div className={`feedback ${short ? result?.correct ? 'ok' : 'bad' : 'neutral'}`} role="status">
          <h4>{short ? result?.correct ? 'Đáp số đúng' : 'Đáp số chưa đúng' : 'Đối chiếu bài làm của em'}</h4>
          {short ? <p>Đáp số tham khảo: <strong><MathText text={`$${q.answer}$`} /></strong>. Em đối chiếu thêm các bước làm bên dưới.</p> : <p>Bài tự luận cần đối chiếu từng bước với lời giải. Em tự đánh giá sau khi đọc, kết quả này dùng để tự luyện.</p>}
          <details className="solution" open><summary>Lời giải tham khảo</summary><div className="content"><Blocks blocks={q.solution} /></div></details>
          {!short && <div className="btn-row" role="group" aria-label={`Tự đánh giá câu ${i+1}`}>{([['dung','Đúng hết'],['mot-phan','Đúng một phần'],['chua-dung','Chưa đúng']] as const).map(([grade,label]) => <button key={grade} className={`btn btn-sm ${item.selfGrade === grade ? '' : 'btn-secondary'}`} disabled={saving} aria-pressed={item.selfGrade === grade} onClick={() => { setWorks(old => ({ ...old, [q.id]: { ...old[q.id], selfGrade: grade } })); setSaved(false); }}>{label}</button>)}</div>}
        </div>}
      </article>;
    })}
    <section className="panel"><h3>Lưu kết quả chủ đề</h3><p>Đã kiểm tra {checked.length}/{questions.length} câu. {user ? 'Bấm lưu để giữ bài làm và kết quả trong hồ sơ của em.' : 'Khi chưa đăng nhập, kết quả học thử được lưu trên thiết bị này.'}</p>
      <button className="btn" disabled={!checked.length || saving || saved} onClick={save}>{saving ? 'Đang lưu…' : saved ? 'Đã lưu kết quả' : 'Lưu kết quả đã kiểm tra'}</button>
    </section>
  </div>;
}
