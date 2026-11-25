import { useEffect, useState, type ReactNode } from 'react';

/** Nút cần bấm hai lần để xác nhận (thay cho hộp thoại confirm của trình duyệt). */
export function ConfirmButton({ onConfirm, children, confirmText = 'Bấm lần nữa để xác nhận', className = 'btn btn-ghost btn-sm' }: { onConfirm: () => void | Promise<void>; children: ReactNode; confirmText?: string; className?: string }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <button type="button" className={armed ? className.replace('btn-ghost', 'btn-danger') : className} aria-live="polite"
      onClick={async () => { if (!armed) return setArmed(true); setArmed(false); await onConfirm(); }}>
      {armed ? confirmText : children}
    </button>
  );
}
