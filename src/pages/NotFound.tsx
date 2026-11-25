import { Link } from 'react-router-dom';
import { Empty } from '../components/States';
import { useTitle } from '../lib/hooks';

export function NotFound() {
  useTitle('Không tìm thấy trang');
  return (
    <div className="page page-narrow">
      <Empty title="Không tìm thấy trang này" action={<Link className="btn" to="/">Về Trang chủ</Link>}>
        Đường dẫn có thể đã sai hoặc nội dung đã được giáo viên ẩn đi.
      </Empty>
    </div>
  );
}
