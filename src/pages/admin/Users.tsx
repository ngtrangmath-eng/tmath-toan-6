import { useEffect, useState } from 'react';
import { api } from '../../data';
import { Empty, ErrorState, Loading } from '../../components/States';
import { ConfirmButton } from '../../components/ConfirmButton';
import { AccountManager } from './AccountManager';
import { LegacyImport } from './LegacyImport';
import { errorText, useAsync, useAuth, useTitle, useToast } from '../../lib/hooks';

export function AdminUsers() {
  useTitle('Người dùng');
  const { user } = useAuth();
  const toast = useToast();
  const data = useAsync(async () => (user?.role === 'admin' ? { users: await api.listUsers(), classes: await api.listClasses(), audit: await api.listAudit(), info: await api.getSystemInfo() } : null), [user?.id]);
  const [restoreText, setRestoreText] = useState('');
  useEffect(() => {
    if (user?.role !== 'admin' || api.mode !== 'remote') return;
    const timer = window.setInterval(() => { if (document.visibilityState === 'visible') data.reload(); }, 30_000);
    return () => window.clearInterval(timer);
  }, [user?.role, data.reload]);
  if (user?.role !== 'admin') return <Empty title="Chỉ quản trị viên xem được trang này" />;
  if (data.loading && !data.data) return <Loading />;
  if (data.error || !data.data) return <ErrorState error={data.error} onRetry={data.reload} />;
  const name = (id: string) => data.data!.users.find((u) => u.id === id)?.username ?? id;
  return (
    <div className="stack">
      <div className="teacher-heading"><p className="small muted">Tất cả tài khoản đã đăng ký, kể cả học sinh chưa tham gia lớp. Danh sách tự cập nhật mỗi 30 giây khi mở trang.</p><button className="btn btn-secondary btn-sm" disabled={data.loading} onClick={data.reload}>Làm mới danh sách</button></div>
      <AccountManager users={data.data.users} classes={data.data.classes} reload={data.reload} />
      {api.mode === 'remote' && <LegacyImport reload={data.reload} />}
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
        <p className="small muted">Chính sách: sao lưu thủ công ít nhất mỗi tuần và trước khi cập nhật website; phục hồi luôn giữ lại bản hiện tại; mã học sinh không bao giờ được cấp lại. Bản sao lưu phục hồi thuộc quyền quản trị viên và không được đưa vào kho mã nguồn công khai.</p>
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
