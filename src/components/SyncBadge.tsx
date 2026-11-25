import { useSyncExternalStore } from 'react';
import { getPendingCount, getSyncState, subscribeSync } from '../data/sync-status';

/** Trạng thái lưu dữ liệu học tập lên máy chủ. Chỉ hiện khi đang lưu hoặc mất mạng. */
export function SyncBadge() {
  const state = useSyncExternalStore(subscribeSync, getSyncState);
  const pending = useSyncExternalStore(subscribeSync, getPendingCount);
  if (state === 'offline') {
    return <span className="sync-badge offline" role="status" title="Bài làm và tiến độ vẫn được giữ trên máy này, sẽ tự gửi khi có mạng.">Chưa có mạng · {pending} thay đổi chờ gửi</span>;
  }
  if (state === 'saving') return <span className="sync-badge" role="status">Đang lưu…</span>;
  return null;
}
