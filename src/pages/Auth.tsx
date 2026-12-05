import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../data';
import { Loading } from '../components/States';
import { errorText, isStaff, useAsync, useAuth, useTitle, useToast } from '../lib/hooks';
import { clearTrial, hasTrialData, readTrial } from '../lib/trial';
import { RobotTImage } from '../components/RobotT';
import { IconCheck, IconClipboard } from '../components/Icons';
import { copyText } from '../lib/clipboard';
import { GRADES } from '../domain/types';
import { readLoginMemory, saveLoginMemory } from '../lib/login-memory';
import { WEB_ADMIN, SHARED_SCHOOL } from '../lib/runtime';

/** Cột minh họa bên cạnh biểu mẫu đăng nhập/đăng ký (ẩn trên điện thoại). */
function AuthAside({ title, points }: { title: string; points: string[] }) {
  return (
    <aside className="auth-aside" aria-hidden="true">
      <div className="auth-mascot"><RobotTImage pose="chao" width={190} priority /></div>
      <h2>{title}</h2>
      <ul>{points.map((x) => <li key={x}><IconCheck size={18} />{x}</li>)}</ul>
    </aside>
  );
}

function safeNext(p: string | null, fallback: string) {
  return p && p.startsWith('/') && !p.startsWith('//') ? p : fallback;
}

export function Login() {
  useTitle('Đăng nhập');
  const { user, refresh } = useAuth();
  const [params] = useSearchParams();
  const nav = useNavigate();
  const [u, setU] = useState(() => readLoginMemory().username);
  const [remember, setRemember] = useState(() => readLoginMemory().remember);
  const [p, setP] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const setup = useAsync(() => api.needsSetup(), []);
  const [legacyConflicts, setLegacyConflicts] = useState<string[]>([]);
  useEffect(() => {
    if (SHARED_SCHOOL) void import('../data/shared').then(async module => { await module.syncLegacyStudents(); setLegacyConflicts(module.legacyTransferConflicts()); }).catch(() => {});
  }, []);
  if (user) return <Navigate to={user.mustChangePassword ? '/doi-mat-khau' : safeNext(params.get('tiep'), isStaff(user) && WEB_ADMIN ? '/quan-tri' : '/')} replace />;

  return (
    <div className="page auth-page">
      <div className="auth-shell">
      <AuthAside title="Chào mừng em quay lại!" points={['Tiếp tục bài đang học', 'Xem nhiệm vụ giáo viên giao', 'Theo dõi tiến bộ của em']} />
      <form
        className="panel auth-card"
        onSubmit={async (e) => {
          e.preventDefault();
          setErr('');
          setBusy(true);
          try {
            const me = await api.login(u, p);
            saveLoginMemory(me.username, remember);
            await refresh();
            nav(me.mustChangePassword ? '/doi-mat-khau' : safeNext(params.get('tiep'), isStaff(me) && WEB_ADMIN ? '/quan-tri' : '/'), { replace: true });
          } catch (x) {
            setErr(errorText(x));
          } finally {
            setBusy(false);
          }
        }}
      >
        <h1>Đăng nhập</h1>
        {SHARED_SCHOOL && <p className="small muted">Tài khoản dùng chung trên các thiết bị. Tài khoản học sinh cũ trên trình duyệt này được tự động chuyển lên; em đăng nhập bằng tên và mật khẩu đang dùng. Nếu tên bị trùng, hãy liên hệ Cô Trang.</p>}
        {legacyConflicts.length > 0 && <p className="alert alert-info" role="status">Chưa chuyển được {legacyConflicts.length} tài khoản cũ do trùng tên đăng nhập. Dữ liệu cũ vẫn được giữ trên máy; liên hệ Cô Trang để xử lý, không cần đăng ký lại.</p>}
        {err && <div className="alert alert-error" role="alert">{err}</div>}
        <div className="field"><label htmlFor="l-user">Tên đăng nhập</label><input id="l-user" name="username" type="text" autoComplete="username" autoCapitalize="none" value={u} onChange={(e) => setU(e.target.value)} required /></div>
        <div className="field"><label htmlFor="l-pass">Mật khẩu</label><input id="l-pass" name="password" type="password" autoComplete="current-password" value={p} onChange={(e) => setP(e.target.value)} required /></div>
        <label className="check"><input type="checkbox" checked={remember} onChange={(e) => { setRemember(e.target.checked); if (!e.target.checked) saveLoginMemory('', false); }} /><span>Ghi nhớ tên đăng nhập trên thiết bị này</span></label>
        <p className="small muted">Phiên đăng nhập được giữ để lần sau em học tiếp. Dùng máy chung, em bấm Đăng xuất khi học xong.</p>
        <button className="btn" style={{ width: '100%' }} disabled={busy}>{busy ? 'Đang đăng nhập…' : 'Đăng nhập'}</button>
        <div className="auth-links">
          <Link to="/dang-ky">Chưa có tài khoản? Tạo tài khoản học sinh</Link>
          <Link to="/quen-mat-khau">Quên mật khẩu</Link>
        </div>
        {setup.data && (
          <p className="alert alert-info small" style={{ marginTop: 16 }}>
            Website chưa có tài khoản quản trị. Thầy cô <Link to="/thiet-lap">thiết lập lần đầu</Link> để tạo lớp và mã lớp.
          </p>
        )}
      </form>
      </div>
    </div>
  );
}

export function Register() {
  useTitle('Tạo tài khoản');
  const { user, refresh } = useAuth();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const fromTrial = params.get('tu') === 'hoc-thu';
  const [f, setF] = useState({ displayName: '', username: '', password: '', again: '', joinCode: '', website: '' });
  const [grade, setGrade] = useState<number | null>(6);
  const [consent, setConsent] = useState(false);
  const [withCode, setWithCode] = useState(fromTrial || params.get('co-ma-lop') === '1');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const [trial] = useState(() => readTrial());
  const hasTrial = hasTrialData(trial);
  const [importTrial, setImportTrial] = useState(false);
  if (user && !busy) return <Navigate to="/" replace />;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="page auth-page">
      <div className="auth-shell">
      <AuthAside title="Tạo tài khoản, học ngay" points={['Không cần mã lớp để bắt đầu', 'Nhận mã học sinh TM.HS riêng', 'Không cần email hay số điện thoại']} />
      <form
        className="panel auth-card"
        onSubmit={async (e) => {
          e.preventDefault();
          setErr('');
          if (f.password !== f.again) return setErr('Hai lần nhập mật khẩu chưa giống nhau.');
          if (!consent) return setErr('Em cần xác nhận bố mẹ hoặc người giám hộ đã biết và đồng ý.');
          setBusy(true);
          try {
            const r = await api.register({
              displayName: f.displayName, username: f.username, password: f.password, grade,
              guardianConsent: consent, joinCode: withCode ? f.joinCode : '', website: f.website,
            });
            saveLoginMemory(r.user.username, readLoginMemory().remember);
            let imported = '';
            if (hasTrial && importTrial) {
              try {
                const t = await api.importTrial(trial);
                clearTrial();
                imported = `${t.lessons} bài học, ${t.attempts} lượt làm bài, ${t.games} lượt chơi`;
              } catch (x) {
                toast(errorText(x), 'error');
              }
            }
            await refresh();
            nav('/chao-mung', { replace: true, state: { recoveryCode: r.recoveryCode, imported } });
          } catch (x) {
            setErr(errorText(x));
            setBusy(false);
          }
        }}
      >
        <h1>Tạo tài khoản học sinh</h1>
        {fromTrial && <p className="alert alert-info small">Cảm ơn em đã học thử TMath! Tạo tài khoản để lưu kết quả; có mã lớp của thầy cô thì nhập luôn bên dưới.</p>}
        <p className="small muted">Không cần mã lớp. Sau khi đăng ký, hệ thống cấp cho em một <strong>mã học sinh</strong> và tạo hồ sơ học tập riêng.</p>
        {err && <div className="alert alert-error" role="alert">{err}</div>}
        <div className="field"><label htmlFor="r-name">Tên hiển thị</label><span className="hint">Tên thầy cô và em thấy trên website, ví dụ “Minh Anh”. Không cần họ tên đầy đủ.</span><input id="r-name" type="text" maxLength={40} value={f.displayName} onChange={set('displayName')} required /></div>
        <fieldset className="field grade-pick">
          <legend>Khối lớp</legend>
          <div className="seg" role="radiogroup" aria-label="Khối lớp">
            {GRADES.map((g) => <button key={g} type="button" role="radio" aria-checked={grade === g} onClick={() => setGrade(g)}>Lớp {g}</button>)}
          </div>
        </fieldset>
        <div className="field"><label htmlFor="r-user">Tên đăng nhập</label><span className="hint">3–30 kí tự: chữ thường không dấu, số, dấu chấm hoặc gạch dưới.</span><input id="r-user" type="text" autoCapitalize="none" autoComplete="username" value={f.username} onChange={set('username')} required pattern="[a-zA-Z0-9._\-]{3,30}" /></div>
        <div className="field"><label htmlFor="r-pass">Mật khẩu</label><span className="hint">Ít nhất 6 kí tự. Mã học sinh KHÔNG thay được mật khẩu.</span><input id="r-pass" type="password" autoComplete="new-password" minLength={6} value={f.password} onChange={set('password')} required /></div>
        <div className="field"><label htmlFor="r-again">Nhập lại mật khẩu</label><input id="r-again" type="password" autoComplete="new-password" value={f.again} onChange={set('again')} required /></div>
        {/* Ô bẫy chống đăng ký tự động: người dùng không thấy, máy tự điền sẽ bị từ chối */}
        <div className="hp-field" aria-hidden="true"><label htmlFor="r-web">Website</label><input id="r-web" type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></div>
        <label className="check">
          <input type="checkbox" checked={withCode} onChange={(e) => setWithCode(e.target.checked)} />
          <span>Em có mã lớp của thầy cô (không bắt buộc)</span>
        </label>
        {withCode && (
          <div className="field"><label htmlFor="r-code">Mã lớp</label><input id="r-code" type="text" autoCapitalize="characters" autoComplete="off" value={f.joinCode} onChange={set('joinCode')} placeholder="Ví dụ: K7M2QX" /></div>
        )}
        <label className="check consent">
          <input id="r-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>Bố mẹ hoặc người giám hộ của em <strong>đã biết và đồng ý</strong> cho em tạo tài khoản TMath. TMath chỉ lưu tên hiển thị, khối lớp và kết quả học tập để em tự học; không công khai hồ sơ của em.</span>
        </label>
        {hasTrial && (
          <label className="check trial-consent">
            <input type="checkbox" checked={importTrial} onChange={(e) => setImportTrial(e.target.checked)} />
            <span>Chuyển kết quả học thử trên máy này vào tài khoản mới ({trial.done.length} hoạt động đã hoàn thành, {trial.attempts.length} lượt làm bài, {trial.games.length} lượt chơi). Kết quả sẽ được chấm lại và ghi là “học thử”.</span>
          </label>
        )}
        <button className="btn btn-lg" style={{ width: '100%' }} disabled={busy}>{busy ? 'Đang tạo tài khoản…' : 'Tạo tài khoản'}</button>
        <div className="auth-links"><Link to="/dang-nhap">Đã có tài khoản? Đăng nhập</Link><Link to="/gioi-thieu#thu-nghiem">Quyền riêng tư của em</Link></div>
      </form>
      </div>
    </div>
  );
}

export function Forgot() {
  useTitle('Quên mật khẩu');
  const [f, setF] = useState({ username: '', code: '', password: '', again: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [newCode, setNewCode] = useState('');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  if (newCode) {
    return (
      <div className="page auth-page">
        <div className="panel auth-card welcome-card">
          <h1>Đã đặt mật khẩu mới</h1>
          <p>Mã khôi phục cũ đã hết hiệu lực. Đây là <strong>mã khôi phục mới</strong> của em – chỉ hiện một lần:</p>
          <RecoveryBox code={newCode} />
          <Link className="btn btn-lg" style={{ width: '100%' }} to="/dang-nhap">Đăng nhập bằng mật khẩu mới</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="page auth-page">
      <div className="auth-shell">
      <AuthAside title="Lấy lại tài khoản" points={['Dùng mã khôi phục nhận khi đăng ký', 'Hoặc nhờ giáo viên lớp em đặt lại', 'Không cần email hay số điện thoại']} />
      <form className="panel auth-card" onSubmit={async (e) => {
        e.preventDefault();
        setErr('');
        if (f.password !== f.again) return setErr('Hai lần nhập mật khẩu mới chưa giống nhau.');
        setBusy(true);
        try { const r = await api.recoverAccount({ username: f.username, recoveryCode: f.code, newPassword: f.password }); setNewCode(r.recoveryCode); }
        catch (x) { setErr(errorText(x)); } finally { setBusy(false); }
      }}>
        <h1>Quên mật khẩu</h1>
        <p className="small muted">Nhập tên đăng nhập và <strong>mã khôi phục</strong> (dạng XXXX-XXXX-XXXX) em nhận được khi đăng ký.</p>
        {err && <div className="alert alert-error" role="alert">{err}</div>}
        <div className="field"><label htmlFor="f-user">Tên đăng nhập</label><input id="f-user" type="text" autoCapitalize="none" autoComplete="username" value={f.username} onChange={set('username')} required /></div>
        <div className="field"><label htmlFor="f-code">Mã khôi phục</label><input id="f-code" type="text" autoCapitalize="characters" autoComplete="off" value={f.code} onChange={set('code')} required placeholder="XXXX-XXXX-XXXX" /></div>
        <div className="field"><label htmlFor="f-pass">Mật khẩu mới</label><input id="f-pass" type="password" autoComplete="new-password" minLength={6} value={f.password} onChange={set('password')} required /></div>
        <div className="field"><label htmlFor="f-again">Nhập lại mật khẩu mới</label><input id="f-again" type="password" autoComplete="new-password" value={f.again} onChange={set('again')} required /></div>
        <button className="btn btn-lg" style={{ width: '100%' }} disabled={busy}>{busy ? 'Đang kiểm tra…' : 'Đặt mật khẩu mới'}</button>
        <p className="small muted" style={{ marginTop: 14 }}>Mất cả mã khôi phục? Nếu em đã tham gia lớp, giáo viên lớp em đặt lại mật khẩu giúp em. Nếu chưa vào lớp nào, em nhờ bố mẹ liên hệ quản trị viên TMath của trường. Giáo viên quên mật khẩu: liên hệ quản trị viên.</p>
        <div className="auth-links"><Link to="/dang-nhap">Quay lại đăng nhập</Link></div>
      </form>
      </div>
    </div>
  );
}

/** Hộp hiển thị mã khôi phục một lần, có nút sao chép. */
export function RecoveryBox({ code }: { code: string }) {
  const toast = useToast();
  return (
    <div className="recovery-box">
      <span className="small">Mã khôi phục</span>
      <strong className="code-word">{code}</strong>
      <button type="button" className="btn btn-secondary btn-sm" onClick={async () => toast((await copyText(code)) ? 'Đã sao chép mã khôi phục' : 'Không sao chép được – em chép tay giúp nhé', 'info')}>
        <IconClipboard size={16} />Sao chép
      </button>
      <p className="small">Em <strong>chép mã này vào vở</strong> hoặc nhờ bố mẹ giữ. Dùng khi quên mật khẩu. Không đưa mã cho bạn bè.</p>
    </div>
  );
}

export function Setup() {
  useTitle('Thiết lập lần đầu');
  const { refresh } = useAuth();
  const nav = useNavigate();
  const needs = useAsync(() => api.needsSetup(), []);
  const [f, setF] = useState({ displayName: '', username: '', password: '', again: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  if (needs.loading) return <Loading />;
  if (!needs.data) return <Navigate to="/dang-nhap" replace />;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="page auth-page">
      <form
        className="panel auth-card"
        onSubmit={async (e) => {
          e.preventDefault();
          setErr('');
          if (f.password !== f.again) return setErr('Hai lần nhập mật khẩu chưa giống nhau.');
          setBusy(true);
          try {
            await api.setupFirstAdmin(f);
            await refresh();
            nav('/quan-tri/lop-hoc', { replace: true });
          } catch (x) { setErr(errorText(x)); } finally { setBusy(false); }
        }}
      >
        <h1>Thiết lập lần đầu</h1>
        <p className="small">Tạo tài khoản quản trị cho giáo viên phụ trách website. Tài khoản này tạo lớp, cấp tài khoản giáo viên khác và quản lý học liệu.</p>
        {err && <div className="alert alert-error" role="alert">{err}</div>}
        <div className="field"><label htmlFor="s-name">Tên hiển thị</label><input id="s-name" type="text" value={f.displayName} onChange={set('displayName')} required maxLength={40} placeholder="Ví dụ: Cô Trang" /></div>
        <div className="field"><label htmlFor="s-user">Tên đăng nhập</label><input id="s-user" type="text" autoCapitalize="none" value={f.username} onChange={set('username')} required /></div>
        <div className="field"><label htmlFor="s-pass">Mật khẩu</label><input id="s-pass" type="password" autoComplete="new-password" minLength={6} value={f.password} onChange={set('password')} required /></div>
        <div className="field"><label htmlFor="s-again">Nhập lại mật khẩu</label><input id="s-again" type="password" autoComplete="new-password" value={f.again} onChange={set('again')} required /></div>
        <button className="btn" style={{ width: '100%' }} disabled={busy}>{busy ? 'Đang tạo…' : 'Tạo tài khoản quản trị'}</button>
      </form>
    </div>
  );
}
