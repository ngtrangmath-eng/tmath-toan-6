import { useState } from 'react';
import { api } from '../../data';
import { ROLE_LABELS } from '../../domain/types';
import { Empty, ErrorState, Loading } from '../../components/States';
import { ConfirmButton } from '../../components/ConfirmButton';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../../lib/hooks';

export function AdminUsers() {
  useTitle('Người dùng');
  const { user } = useAuth();
  const toast = useToast();
  const data = useAsync(async () => (user?.role === 'admin' ? { users: await api.listUsers(), audit: await api.listAudit(), info: await api.getSystemInfo() } : null), [user?.id]);
  const [restoreText, setRestoreText] = useState('');
  const [f, setF] = useState({ displayName: '', username: '', password: '' });
  if (user?.role !== 'admin') return <Empty title="Chỉ quản trị viên xem được trang này" />;
  if (data.loading) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const name = (id: string) => data.data!.users.find((u) => u.id === id)?.username ?? id;
  return (
    <div className="stack">
      <form className="panel" onSubmit={async (e) => {
        e.preventDefault();
        try { await api.createTeacher(f); toast('Đã tạo tài khoản giáo viên'); setF({ displayName: '', username: '', password: '' }); data.reload(); }
        catch (x) { toast(errorText(x), 'error'); }
      }}>
        <h2>Cấp tài khoản giáo viên</h2>
        <p className="small muted">Học sinh tự đăng ký và chỉ nhận vai trò Học sinh. Quyền giáo viên KHÔNG cấp qua mã công khai: quản trị viên xác minh giáo viên (qua nhà trường) rồi tạo tài khoản, gửi mật khẩu tạm; giáo viên đổi mật khẩu sau khi đăng nhập.</p>
        <div className="inline-fields">
          <div className="field"><label htmlFor="t-name">Tên hiển thị</label><input id="t-name" type="text" value={f.displayName} onChange={(e) => setF({ ...f, displayName: e.target.value })} required /></div>
          <div className="field"><label htmlFor="t-user">Tên đăng nhập</label><input id="t-user" type="text" value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })} required /></div>
          <div className="field"><label htmlFor="t-pass">Mật khẩu tạm</label><input id="t-pass" type="text" minLength={6} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></div>
        </div>
        <button className="btn">Tạo tài khoản</button>
      </form>
      <div className="panel">
        <h2>Tất cả tài khoản</h2>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Mã HS</th><th>Tên</th><th>Đăng nhập</th><th>Vai trò</th><th>Trạng thái</th><th>Ngày tạo</th><th></th></tr></thead>
            <tbody>
              {data.data.users.map((u) => (
                <tr key={u.id}>
                  <td><code>{u.studentCode ?? '—'}</code></td>
                  <td>{u.displayName}{u.isDemo && <span className="tag tag-warn" style={{ marginLeft: 4 }}>Minh họa</span>}</td>
                  <td><code>{u.username}</code></td>
                  <td>{ROLE_LABELS[u.role]}</td>
                  <td>{u.status === 'active' ? 'Hoạt động' : 'Đang khóa'}</td>
                  <td className="small">{new Date(u.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td>{u.id !== user.id && <button className="btn btn-ghost btn-sm" onClick={async () => { try { await api.setUserStatus(u.id, u.status === 'active' ? 'locked' : 'active'); data.reload(); } catch (x) { toast(errorText(x), 'error'); } }}>{u.status === 'active' ? 'Khóa' : 'Mở khóa'}</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="panel">
        <h2>Dữ liệu hệ thống, sao lưu và phục hồi</h2>
        <p className="small">Bộ lưu: <strong>{data.data.info.storage === 'local' ? 'trình duyệt của thiết bị này (bản thử nghiệm, chưa có máy chủ)' : 'máy chủ'}</strong> · Cấu trúc dữ liệu phiên bản {data.data.info.schema} · {data.data.info.students} học sinh{data.data.info.demoStudents ? ` (+${data.data.info.demoStudents} minh họa)` : ''} · Mã gần nhất đã cấp: <code>{data.data.info.lastStudentCode ?? 'chưa có'}</code></p>
        {data.data.info.migrations.length > 0 && (
          <ul className="small">
            {data.data.info.migrations.map((m) => (
              <li key={m.at}>{new Date(m.at).toLocaleString('vi-VN')}: chuyển đổi dữ liệu {m.from} → {m.to}; cấp mã cho {m.studentsCoded} học sinh{m.demoCoded ? ` và ${m.demoCoded} tài khoản minh họa` : ''}. {m.note} {m.backupKey ? <>Bản sao lưu trước chuyển đổi: <code>{m.backupKey}</code>.</> : 'Không đủ bộ nhớ để giữ bản sao lưu tự động – hãy tải bản sao lưu thủ công.'}</li>
            ))}
          </ul>
        )}
        <div className="btn-row">
          <button className="btn btn-secondary" onClick={async () => {
            try {
              const json = await api.exportBackup();
              const a = document.createElement('a');
              a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
              a.download = `tmath-sao-luu-${new Date().toISOString().slice(0, 10)}.json`;
              a.click();
              URL.revokeObjectURL(a.href);
              toast('Đã tải bản sao lưu. Cất tệp ở nơi an toàn – tệp có bản băm mật khẩu và dữ liệu học sinh.');
            } catch (x) { toast(errorText(x), 'error'); }
          }}>Tải bản sao lưu (.json)</button>
          <label className="btn btn-ghost">
            Chọn tệp để phục hồi
            <input type="file" accept="application/json,.json" className="sr-only" onChange={async (e) => { const file = e.target.files?.[0]; if (file) setRestoreText(await file.text()); }} />
          </label>
          {restoreText && (
            <ConfirmButton className="btn btn-ghost" confirmText="Bấm lần nữa: thay toàn bộ dữ liệu bằng bản sao lưu" onConfirm={async () => {
              try { const r = await api.restoreBackup(restoreText); setRestoreText(''); toast(`Đã phục hồi ${r.users} tài khoản. Dữ liệu trước khi phục hồi được giữ ở ${r.savedCurrentAs}.`); data.reload(); }
              catch (x) { toast(errorText(x), 'error'); }
            }}>Phục hồi từ tệp đã chọn</ConfirmButton>
          )}
        </div>
        <p className="small muted">Chính sách: sao lưu thủ công ít nhất mỗi tuần và trước khi cập nhật website; phục hồi luôn giữ lại bản hiện tại; mã học sinh không bao giờ được cấp lại. Khi có máy chủ, sao lưu hằng ngày do máy chủ thực hiện.</p>
      </div>
      <div className="panel">
        <h2>Nhật ký thao tác quản trị</h2>
        {data.data.audit.length === 0 ? <p className="muted">Chưa có thao tác.</p> : (
          <ul className="activity">{data.data.audit.slice(0, 50).map((a) => <li key={a.id}><span><code>{name(a.actorId)}</code> · {a.action} · {a.target}</span><span className="small muted">{new Date(a.at).toLocaleString('vi-VN')}</span></li>)}</ul>
        )}
      </div>
    </div>
  );
}
