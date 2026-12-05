import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../data';
import { WEB_ADMIN } from '../lib/runtime';
import { ROLE_LABELS } from '../domain/types';
import { isStaff, useAuth } from '../lib/hooks';
import { TutorLauncher } from './Tutor';
import { Logo } from './Illustrations';
import { IconBook, IconCheckSquare, IconFlask, IconGamepad, IconHome, IconLogin, IconPencil, IconUser } from './Icons';
import { SyncBadge } from './SyncBadge';

const TABS = [
  { to: '/', label: 'Trang chủ', end: true, icon: IconHome },
  { to: '/studio', label: 'TMath Studio', icon: IconFlask },
  { to: '/tu-hoc', label: 'Tự học', icon: IconBook },
  { to: '/luyen-tap', label: 'Luyện tập', icon: IconPencil },
  { to: '/kiem-tra', label: 'Kiểm tra', icon: IconCheckSquare },
  { to: '/tro-choi', label: 'Trò chơi', icon: IconGamepad },
  { to: '/ho-so', label: 'Hồ sơ cá nhân', icon: IconUser },
];

export function Layout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [acct, setAcct] = useState(false);
  const loc = useLocation();
  const nav = useNavigate();
  const acctRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setAcct(false); window.scrollTo(0, 0); }, [loc.pathname]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (acctRef.current && !acctRef.current.contains(e.target as Node)) setAcct(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAcct(false); setOpen(false); } };
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <>
      <a className="skip-link" href="#noi-dung" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('noi-dung');
        main?.scrollIntoView({ block: 'start' });
        main?.focus({ preventScroll: true });
      }}>Bỏ qua menu</a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="TMath – Trang chủ">
            <Logo size={38} />
            <span>TMath<small>Tự học Toán THCS</small></span>
          </Link>
          <button className="btn btn-secondary btn-sm menu-toggle" aria-expanded={open} aria-controls="menu-chinh" onClick={() => setOpen((o) => !o)}>
            {open ? 'Đóng' : 'Menu'}
          </button>
          <SyncBadge />
          <nav id="menu-chinh" className={`main-nav${open ? ' open' : ''}`} aria-label="Menu chính">
            {TABS.map((t) => (
              <NavLink key={t.to} to={t.to} end={t.end} className={t.to === '/studio' ? 'nav-studio' : undefined}><t.icon size={19} />{t.label}</NavLink>
            ))}
            {user ? (
              <div className="account" ref={acctRef}>
                <button className="account-btn" aria-haspopup="true" aria-expanded={acct} onClick={(e) => { e.stopPropagation(); setAcct((a) => !a); }}>
                  {user.displayName} ▾
                </button>
                {acct && (
                  <div className="account-menu">
                    <div className="who"><strong>{user.displayName}</strong>{user.studentCode ?? ROLE_LABELS[user.role]} · @{user.username}</div>
                    <Link to="/ho-so?tab=thong-tin">Thông tin tài khoản</Link>
                    {user.role === 'student' && <Link to="/tham-gia-lop">{user.classId ? 'Chuyển lớp' : 'Tham gia lớp học'}</Link>}
                    {isStaff(user) && WEB_ADMIN && <Link to="/quan-tri">Khu vực giáo viên</Link>}
                    <button onClick={async () => { await logout(); nav('/'); }}>Đăng xuất</button>
                  </div>
                )}
              </div>
            ) : (
              <NavLink to="/dang-nhap" className="nav-login"><IconLogin size={18} />Đăng nhập</NavLink>
            )}
          </nav>
        </div>
      </header>
      <main id="noi-dung" tabIndex={-1}>
        <Outlet />
      </main>
      <TutorLauncher />
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Logo size={30} />
            <div>
              <strong>TMath</strong>
              <span>Học chủ động, luyện thông minh, tiến bộ mỗi ngày.</span>
            </div>
          </div>
          <nav className="footer-links" aria-label="Liên kết chân trang">
            <Link to="/studio">TMath Studio</Link>
            <Link to="/gia-su">TMATH AI TUTOR</Link>
            <Link to="/hoc-thu">Học thử miễn phí</Link>
            <Link to="/dang-ky?co-ma-lop=1">Tham gia bằng mã lớp</Link>
            <Link to="/gioi-thieu">Giới thiệu</Link>
            <Link to="/gioi-thieu#thu-nghiem">Quyền riêng tư</Link>
            {WEB_ADMIN && <Link to="/quan-tri">Dành cho giáo viên</Link>}
          </nav>
        </div>
        <p className="footer-note">GV Nguyễn Thị Huyền Trang · THCS Tân An Hội</p>
        <p className="footer-note">
          Toán 6 – bộ sách Kết nối tri thức với cuộc sống ·{' '}
          {api.mode === 'remote'
            ? 'Dữ liệu học tập lưu trên máy chủ TMath của nhà trường.'
            : `Bản thử nghiệm: dữ liệu lưu trên trình duyệt của thiết bị đang dùng${!api.storageAvailable ? ' (trình duyệt đang chặn bộ nhớ, dữ liệu sẽ mất khi đóng trang)' : ''}.`}
        </p>
      </footer>
    </>
  );
}
