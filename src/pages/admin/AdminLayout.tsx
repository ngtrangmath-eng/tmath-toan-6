import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../lib/hooks';

export function AdminLayout() {
  const { user } = useAuth();
  const links: [string, string, boolean?][] = [
    ['/quan-tri', 'Tổng quan', true],
    ['/quan-tri/lop-hoc', 'Lớp học'],
    ['/quan-tri/bai-hoc', 'Bài học'],
    ['/quan-tri/cau-hoi', 'Ngân hàng câu hỏi'],
    ['/quan-tri/de-kiem-tra', 'Đề kiểm tra'],
    ['/quan-tri/kiem-tra-nhanh', 'Kiểm tra nhanh'],
    ['/quan-tri/tro-choi', 'Trò chơi'],
    ['/quan-tri/bao-cao', 'Báo cáo'],
  ];
  if (user?.role === 'admin') links.push(['/quan-tri/nguoi-dung', 'Người dùng']);
  return (
    <div className="page admin">
      <div className="admin-head">
        <h1>Khu vực giáo viên</h1>
      </div>
      <nav className="tabs admin-tabs" aria-label="Quản trị">
        {links.map(([to, label, end]) => <NavLink key={to} to={to} end={end}>{label}</NavLink>)}
      </nav>
      <Outlet />
    </div>
  );
}
