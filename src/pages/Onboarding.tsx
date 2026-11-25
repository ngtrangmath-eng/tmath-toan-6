// Sau đăng ký: thẻ chào mừng (mã học sinh + mã khôi phục), và luồng "Tham gia lớp học" bằng mã lớp.
import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../data';
import type { ClassPreview } from '../data/api';
import { Avatar } from '../components/Avatars';
import { IconArrowRight, IconBook, IconCheck, IconKey, IconUser } from '../components/Icons';
import { RobotTImage } from '../components/RobotT';
import { CopyCodeButton, currentClassName } from '../components/StudentIdCard';
import { errorText, isStaff, useAuth, useTitle, useToast } from '../lib/hooks';
import { RecoveryBox } from './Auth';

export function Welcome() {
  useTitle('Chào mừng em');
  const { user } = useAuth();
  const loc = useLocation();
  const state = (loc.state ?? {}) as { recoveryCode?: string; imported?: string };
  if (!user) return <Navigate to="/dang-nhap" replace />;
  if (!user.studentCode) return <Navigate to="/" replace />;
  const cls = currentClassName(user);
  return (
    <div className="page welcome-page">
      <section className="welcome-card" aria-labelledby="chao-mung">
        <div className="wc-art" aria-hidden="true"><RobotTImage pose="chao" width={180} priority /></div>
        <h1 id="chao-mung">Chào mừng em đến với TMath!</h1>
        <p className="wc-code">Mã học sinh của em: <strong className="code-word">{user.studentCode}</strong></p>
        <p className="small muted">Mã này là của riêng em, không đổi kể cả khi em chuyển lớp. Mã chỉ để nhận diện – khi đăng nhập em vẫn dùng tên đăng nhập <strong>@{user.username}</strong> và mật khẩu.</p>
        {cls && <p className="alert alert-ok small"><IconCheck size={16} /> Em đã tham gia lớp <strong>{cls}</strong>.</p>}
        {state.imported && <p className="alert alert-ok small">Đã chuyển kết quả học thử: {state.imported}.</p>}
        <div className="wc-actions">
          <CopyCodeButton code={user.studentCode} className="btn btn-secondary btn-lg" />
          <Link className="btn btn-lg" to="/tu-hoc"><IconBook size={20} />Bắt đầu tự học</Link>
          {!cls && <Link className="btn btn-secondary btn-lg" to="/tham-gia-lop"><IconUser size={20} />Tham gia lớp học</Link>}
        </div>
        {state.recoveryCode ? (
          <div className="wc-recovery">
            <h2 className="h4"><IconKey size={18} /> Giữ mã khôi phục – chỉ hiện một lần</h2>
            <RecoveryBox code={state.recoveryCode} />
          </div>
        ) : (
          <p className="small muted">Mã khôi phục chỉ hiện ngay sau khi đăng ký. Nếu chưa ghi lại, em tạo mã mới trong <Link to="/ho-so?tab=thong-tin">Hồ sơ → Thông tin cá nhân</Link>.</p>
        )}
        <p className="small"><Link to="/ho-so?tab=muc-tieu">Hoặc đặt mục tiêu tuần đầu tiên <IconArrowRight size={14} /></Link></p>
      </section>
    </div>
  );
}

export function JoinClass() {
  useTitle('Tham gia lớp học');
  const { user, refresh } = useAuth();
  const nav = useNavigate();
  const toast = useToast();
  const [code, setCode] = useState('');
  const [preview, setPreview] = useState<ClassPreview | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  if (!user) return <Navigate to="/dang-nhap?tiep=/tham-gia-lop" replace />;
  if (isStaff(user)) {
    return <div className="page"><div className="panel"><h1>Tham gia lớp học</h1><p>Trang này dành cho học sinh. Thầy cô quản lý lớp trong <Link to="/quan-tri/lop-hoc">Khu vực giáo viên</Link>.</p></div></div>;
  }
  const cls = currentClassName(user);
  return (
    <div className="page auth-page">
      <div className="panel auth-card join-card">
        <div className="join-who">
          <Avatar id={user.avatar} size={56} />
          <div><strong>{user.displayName}</strong><span className="small muted">{user.studentCode} · {cls ? `đang ở lớp ${cls}` : 'đang tự học'}</span></div>
        </div>
        <h1>Tham gia lớp học</h1>
        <p className="small muted">Nhập mã lớp giáo viên cung cấp. Em vẫn dùng tài khoản và mã học sinh hiện tại; toàn bộ kết quả đã học được giữ nguyên.</p>
        {err && <div className="alert alert-error" role="alert">{err}</div>}
        {!preview ? (
          <form onSubmit={async (e) => {
            e.preventDefault();
            setErr(''); setBusy(true);
            try { setPreview(await api.previewClass(code)); } catch (x) { setErr(errorText(x)); } finally { setBusy(false); }
          }}>
            <div className="field"><label htmlFor="j-code">Mã lớp</label><input id="j-code" type="text" autoCapitalize="characters" autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} required placeholder="Ví dụ: K7M2QX" /></div>
            <button className="btn btn-lg" style={{ width: '100%' }} disabled={busy}>{busy ? 'Đang kiểm tra…' : 'Kiểm tra mã lớp'}</button>
          </form>
        ) : (
          <div className="class-preview">
            <p className="kicker">Thông tin lớp</p>
            <h2>{preview.name}</h2>
            <ul className="id-meta">
              <li><IconUser size={16} />Giáo viên: {preview.teacherName}</li>
              {preview.schoolYear && <li><IconBook size={16} />Năm học {preview.schoolYear}</li>}
            </ul>
            {preview.isCurrent ? (
              <p className="alert alert-info small">Em đang ở lớp này rồi.</p>
            ) : (
              <>
                {preview.hasCurrentClass && <p className="alert alert-warn small">Em sẽ <strong>chuyển</strong> từ lớp {cls} sang lớp {preview.name}. Giáo viên lớp cũ sẽ không còn xem được hồ sơ của em; mã học sinh và kết quả học tập giữ nguyên.</p>}
                <p className="small">Khi tham gia, giáo viên lớp này xem được tiến độ, kết quả và nhật ký tự học của em để hỗ trợ em.</p>
                <div className="btn-row">
                  <button className="btn btn-lg" disabled={busy} onClick={async () => {
                    setErr(''); setBusy(true);
                    try { await api.joinClass(code); await refresh(); toast(`Em đã tham gia lớp ${preview.name}`); nav('/ho-so?tab=tong-quan'); }
                    catch (x) { setErr(errorText(x)); setBusy(false); }
                  }}>Xác nhận tham gia</button>
                  <button className="btn btn-ghost" onClick={() => { setPreview(null); setCode(''); }}>Nhập mã khác</button>
                </div>
              </>
            )}
          </div>
        )}
        <div className="auth-links"><Link to="/ho-so?tab=thong-tin">Về hồ sơ của em</Link></div>
      </div>
    </div>
  );
}
