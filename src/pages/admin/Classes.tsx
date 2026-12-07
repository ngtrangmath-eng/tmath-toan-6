import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../data';
import { ConfirmButton } from '../../components/ConfirmButton';
import type { ClassRoom } from '../../domain/types';
import { ErrorState, Loading } from '../../components/States';
import { errorText, useAsync, useTitle, useToast } from '../../lib/hooks';
import { copyText } from '../../lib/clipboard';

export function AdminClasses() {
  useTitle('Lớp học');
  const toast = useToast();
  const data = useAsync(() => api.listClasses(), []);
  const [f, setF] = useState({ name: '', schoolYear: '2026–2027', validDays: 14 });
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  return (
    <div className="stack">
      <form className="panel" onSubmit={async (e) => {
        e.preventDefault();
        try { const c = await api.createClass(f); toast(`Đã tạo lớp ${c.name}. Mã tham gia: ${c.joinCode}`); setF({ ...f, name: '' }); data.reload(); }
        catch (x) { toast(errorText(x), 'error'); }
      }}>
        <h2>Tạo lớp mới</h2>
        <div className="inline-fields">
          <div className="field"><label htmlFor="c-name">Tên lớp</label><input id="c-name" type="text" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Ví dụ: 6A1" required maxLength={40} /></div>
          <div className="field"><label htmlFor="c-year">Năm học</label><input id="c-year" type="text" value={f.schoolYear} onChange={(e) => setF({ ...f, schoolYear: e.target.value })} maxLength={20} /></div>
          <div className="field"><label htmlFor="c-days">Mã tham gia dùng được trong (ngày)</label><input id="c-days" type="number" min={1} max={90} value={f.validDays} onChange={(e) => setF({ ...f, validDays: Number(e.target.value) })} /></div>
        </div>
        <button className="btn">Tạo lớp</button>
      </form>
      {data.data.length === 0 && <p className="muted">Chưa có lớp. Tạo lớp rồi phát mã tham gia cho học sinh để các em tự đăng ký.</p>}
      {data.data.map((c) => <ClassPanel key={c.id} c={c} onChange={data.reload} />)}
    </div>
  );
}

function ClassPanel({ c, onChange }: { c: ClassRoom; onChange: () => void }) {
  const toast = useToast();
  const students = useAsync(() => api.listStudents(c.id), [c.id]);
  const [reset, setReset] = useState<{ id: string; pw: string } | null>(null);
  const expired = !c.joinCodePermanent && new Date(c.joinCodeExpiresAt).getTime() < Date.now();
  const registrationLink = new URL(`#/dang-ky?ma-lop=${encodeURIComponent(c.joinCode)}`, window.location.href).href;
  return (
    <section className="panel">
      <div className="class-head">
        <div>
          <h2>{c.name} {c.isDemo && <span className="tag tag-warn">Dữ liệu minh họa</span>}</h2>
          <p className="small muted">Năm học {c.schoolYear}</p>
        </div>
        <div className="join-code">
          <span className="small">Mã tham gia</span>
          <strong className="code-word">{c.joinCode}</strong>
          <span className={`small ${expired ? 'tag tag-bad' : 'muted'}`}>{c.joinCodePermanent ? 'Mã cố định, không hết hạn' : expired ? 'Đã hết hạn' : `Hết hạn ${new Date(c.joinCodeExpiresAt).toLocaleDateString('vi-VN')}`}</span>
          <button className="btn btn-secondary btn-sm" onClick={async () => { try { await copyText(registrationLink); toast('Đã sao chép link đăng ký có sẵn mã lớp'); } catch (e) { toast(errorText(e), 'error'); } }}>Sao chép link đăng ký</button>
          <ConfirmButton className="btn btn-ghost btn-sm" confirmText="Bấm lần nữa: vô hiệu mã cũ và cấp mã mới" onConfirm={async () => { try { await api.regenerateJoinCode(c.id, 14); toast('Đã cấp mã mới, mã cũ hết hiệu lực'); onChange(); } catch (e) { toast(errorText(e), 'error'); } }}>Cấp mã mới (14 ngày)</ConfirmButton>
        </div>
      </div>
      {students.loading ? <Loading /> : !students.data?.length ? <p className="muted">Chưa có học sinh. Phát mã <strong>{c.joinCode}</strong>: học sinh đã có tài khoản vào Hồ sơ → “Tham gia lớp học”; học sinh mới nhập mã ngay khi tạo tài khoản.</p> : (
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Mã HS</th><th>Học sinh</th><th>Tên đăng nhập</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
            <tbody>
              {students.data.map((s) => (
                <tr key={s.id}>
                  <td><code>{s.studentCode ?? '—'}</code></td>
                  <td><Link to={`/quan-tri/hoc-sinh/${s.id}`}>{s.displayName}</Link></td>
                  <td><code>{s.username}</code></td>
                  <td>{s.status === 'active' ? <span className="tag tag-ok">Hoạt động</span> : <span className="tag tag-bad">Đang khóa</span>}</td>
                  <td>
                    {reset?.id === s.id ? (
                      <form className="btn-row" onSubmit={async (e) => { e.preventDefault(); try { await api.resetStudentPassword(s.id, reset.pw); toast(`Đã đặt mật khẩu mới cho ${s.displayName}`); setReset(null); } catch (x) { toast(errorText(x), 'error'); } }}>
                        <label className="sr-only" htmlFor={'pw-' + s.id}>Mật khẩu mới</label>
                        <input id={'pw-' + s.id} type="text" value={reset.pw} minLength={6} onChange={(e) => setReset({ ...reset, pw: e.target.value })} style={{ maxWidth: 160 }} />
                        <button className="btn btn-sm">Lưu</button>
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setReset(null)}>Hủy</button>
                      </form>
                    ) : (
                      <div className="btn-row">
                        <button className="btn btn-ghost btn-sm" onClick={() => setReset({ id: s.id, pw: '' })}>Đặt lại mật khẩu</button>
                        <button className="btn btn-ghost btn-sm" onClick={async () => { await api.setUserStatus(s.id, s.status === 'active' ? 'locked' : 'active'); students.reload(); }}>{s.status === 'active' ? 'Khóa' : 'Mở khóa'}</button>
                        <ConfirmButton className="btn btn-ghost btn-sm" confirmText="Bấm lần nữa để đưa ra khỏi lớp" onConfirm={async () => { try { await api.removeStudentFromClass(s.id); toast(`Đã đưa ${s.displayName} ra khỏi lớp (tài khoản và kết quả giữ nguyên)`); students.reload(); } catch (x) { toast(errorText(x), 'error'); } }}>Đưa ra khỏi lớp</ConfirmButton>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
