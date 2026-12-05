import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../lib/hooks';
import { api } from '../../data';

export function AdminLayout() {
  const { user } = useAuth();
  const links: [string, string, boolean?][] = [
    ['/quan-tri', 'Tổng quan', true],
    ['/quan-tri/lop-hoc', 'Lớp học'],
    ['/quan-tri/hoc-sinh', 'Học sinh'],
    ['/quan-tri/nhiem-vu', 'Giao bài'],
    ['/quan-tri/ket-qua', 'Kết quả'],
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
        <div><p className="kicker">TMath dành cho giáo viên</p><h1>Quản lý dạy và học</h1><p className="muted">Xin chào {user?.displayName}. Theo dõi lớp, giao bài và đồng hành cùng từng học sinh.</p></div>
      </div>
      <p className="alert alert-info small">{api.mode === 'remote' ? 'Tài khoản, lớp và kết quả học tập dùng chung trên máy chủ. Chọn “Làm mới dữ liệu” để xem hoạt động mới của học sinh.' : 'Dữ liệu quản lý được lưu trên trình duyệt đang dùng, chưa đồng bộ với thiết bị khác.'} Tài khoản học sinh không được mở khu quản lý.</p>
      <nav className="tabs admin-tabs" aria-label="Quản trị">
        {links.map(([to, label, end]) => <NavLink key={to} to={to} end={end}>{label}</NavLink>)}
      </nav>
      <Outlet />
    </div>
  );
}
