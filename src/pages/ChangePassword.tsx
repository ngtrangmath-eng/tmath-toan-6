import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../data';
import { errorText, isStaff, useAuth, useTitle } from '../lib/hooks';
import { useTutorContext } from '../components/Tutor';
import { WEB_ADMIN } from '../lib/runtime';
export function ChangePassword() {
  useTitle('Đổi mật khẩu'); useTutorContext({ locked: true });
  const { user, refresh } = useAuth(), nav = useNavigate();
  const [old, setOld] = useState(''), [next, setNext] = useState(''), [again, setAgain] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  return <div className="page page-narrow"><form className="panel" onSubmit={async e => {
    e.preventDefault(); setError('');
    if (next !== again) return setError('Hai lần nhập mật khẩu mới chưa giống nhau.');
    if (next === old) return setError('Mật khẩu mới phải khác mật khẩu tạm.');
    setBusy(true);
    try { await api.changePassword(old, next); await refresh(); nav(isStaff(user) && WEB_ADMIN ? '/quan-tri' : '/', { replace: true }); }
    catch (err) { setError(errorText(err)); } finally { setBusy(false); }
  }}><h1>{user?.mustChangePassword ? 'Đổi mật khẩu tạm để bắt đầu' : 'Đổi mật khẩu'}</h1><p>Mật khẩu mới do thầy/cô hoặc em tự đặt, dùng để đăng nhập trên các thiết bị khác.</p>
  {error && <p className="alert alert-error" role="alert">{error}</p>}
  <div className="field"><label htmlFor="required-old">Mật khẩu hiện tại / mật khẩu tạm</label><input id="required-old" type="password" autoComplete="current-password" value={old} onChange={e => setOld(e.target.value)} required /></div>
  <div className="field"><label htmlFor="required-new">Mật khẩu mới (ít nhất 8 kí tự)</label><input id="required-new" type="password" autoComplete="new-password" minLength={8} value={next} onChange={e => setNext(e.target.value)} required /></div>
  <div className="field"><label htmlFor="required-again">Nhập lại mật khẩu mới</label><input id="required-again" type="password" autoComplete="new-password" value={again} onChange={e => setAgain(e.target.value)} required /></div><button className="btn" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu mật khẩu mới'}</button></form></div>;
}
