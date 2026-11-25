import type { ReactNode } from 'react';
import type { User } from '../domain/types';
import { copyText } from '../lib/clipboard';
import { useToast } from '../lib/hooks';
import { Avatar } from './Avatars';
import { IconCalendar, IconCheck, IconClipboard, IconKey, IconUser } from './Icons';

export function currentClassName(u: User): string | null {
  return u.classHistory.find((m) => m.leftAt === null && m.classId === u.classId)?.className ?? null;
}

/** Nút sao chép mã học sinh (mã chỉ để nhận diện – không phải mật khẩu). */
export function CopyCodeButton({ code, className = 'btn btn-secondary btn-sm' }: { code: string; className?: string }) {
  const toast = useToast();
  return (
    <button type="button" className={className} onClick={async () => toast((await copyText(code)) ? `Đã sao chép mã ${code}` : 'Trình duyệt chặn sao chép – em ghi lại mã giúp nhé', 'info')}>
      <IconClipboard size={18} />Sao chép mã học sinh
    </button>
  );
}

/** Thẻ định danh học sinh: mã TM.HS hiển thị rõ, KHÔNG sửa được. */
export function StudentIdCard({ user, actions }: { user: User; actions?: ReactNode }) {
  const cls = currentClassName(user);
  return (
    <section className="id-card" aria-label="Thẻ học sinh TMath">
      <Avatar id={user.avatar} size={88} />
      <div className="id-main">
        <p className="kicker">Thẻ học sinh TMath</p>
        <h2>{user.displayName}</h2>
        {user.studentCode && (
          <p className="id-code">
            <span className="small">Mã học sinh</span>
            <strong className="code-word" aria-label={`Mã học sinh ${user.studentCode}`}>{user.studentCode}</strong>
            <span className="tag tag-grey"><IconKey size={14} />Không đổi</span>
          </p>
        )}
        <ul className="id-meta">
          <li><IconUser size={16} />{user.grade ? `Khối ${user.grade}` : 'Khối lớp: chưa cập nhật'}</li>
          <li><IconCheck size={16} />{cls ? `Lớp ${cls}` : 'Đang tự học – chưa tham gia lớp'}</li>
          <li><IconCalendar size={16} />Tham gia TMath {new Date(user.createdAt).toLocaleDateString('vi-VN')}</li>
        </ul>
      </div>
      {actions && <div className="id-actions">{actions}</div>}
    </section>
  );
}
