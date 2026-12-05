import type { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { isStaff, useAuth } from '../lib/hooks';

export function Loading({ label = 'Đang tải…' }: { label?: string }) {
  return (
    <div className="state" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function ErrorState({ error, onRetry }: { error: Error | null; onRetry?: () => void }) {
  return (
    <div className="state" role="alert">
      <h3>Chưa tải được nội dung</h3>
      <p>{error?.message ?? 'Có lỗi xảy ra.'}</p>
      {onRetry && <button className="btn btn-secondary" onClick={onRetry}>Thử lại</button>}
    </div>
  );
}

export function Empty({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="state">
      <h3>{title}</h3>
      {children && <div className="small">{children}</div>}
      {action && <div style={{ marginTop: 12 }}>{action}</div>}
    </div>
  );
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const loc = useLocation();
  if (!ready) return <Loading />;
  if (!user) return <Navigate to={`/dang-nhap?tiep=${encodeURIComponent(loc.pathname + loc.search)}`} replace />;
  if (user.mustChangePassword && loc.pathname !== '/doi-mat-khau') return <Navigate to="/doi-mat-khau" replace />;
  return <>{children}</>;
}

export function RequireStaff({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const loc = useLocation();
  if (!ready) return <Loading />;
  if (!user) return <Navigate to={`/dang-nhap?tiep=${encodeURIComponent(loc.pathname)}`} replace />;
  if (user.mustChangePassword) return <Navigate to="/doi-mat-khau" replace />;
  if (!isStaff(user))
    return (
      <div className="page page-narrow">
        <Empty title="Khu vực dành cho giáo viên" action={<Link className="btn" to="/">Về Trang chủ</Link>}>
          Tài khoản học sinh không mở được trang này.
        </Empty>
      </div>
    );
  return <>{children}</>;
}

export function GuestNotice({ what, savedLocally = false }: { what: string; savedLocally?: boolean }) {
  const loc = useLocation();
  return (
    <div className="alert alert-info small">
      {savedLocally ? `Em đang học thử: ${what} chỉ lưu trên trình duyệt của thiết bị này.` : `Em đang xem với tư cách khách nên ${what} sẽ không được lưu.`}{' '}
      <Link to={`/dang-nhap?tiep=${encodeURIComponent(loc.pathname + loc.search)}`}>Đăng nhập</Link> để lưu tiến độ vào tài khoản.
    </div>
  );
}
