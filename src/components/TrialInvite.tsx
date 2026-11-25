import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/hooks';
import { takeInvite } from '../lib/trial';

/**
 * Lời mời tham gia lớp sau khi khách hoàn thành một hoạt động học thử.
 * Nằm trong trang (không chặn thao tác) và không hiện lại quá thường xuyên.
 */
export function TrialInvite({ force = false }: { force?: boolean }) {
  const { user } = useAuth();
  const [show, setShow] = useState(false);
  const checked = useRef(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    if (user || checked.current) return;
    checked.current = true;
    setShow(takeInvite(force));
  }, [force, user]);
  if (user || !show || closed) return null;
  return (
    <div className="trial-invite" role="status">
      <p className="trial-invite-text">
        Em đã hoàn thành phần học thử! Hãy tham gia lớp học để lưu kết quả, nhận nhiệm vụ và theo dõi sự tiến bộ của mình.
      </p>
      <div className="btn-row">
        <Link className="btn" to="/dang-ky?tu=hoc-thu">Nhập mã lớp và đăng ký</Link>
        <Link className="btn btn-secondary" to="/hoc-thu" onClick={() => setClosed(true)}>Tiếp tục khám phá</Link>
      </div>
    </div>
  );
}
