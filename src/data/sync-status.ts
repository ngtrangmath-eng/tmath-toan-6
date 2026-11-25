// Trạng thái lưu dữ liệu học tập lên máy chủ (chỉ chế độ máy chủ): hiện một biểu tượng nhỏ ở đầu trang.
export type SyncState = 'idle' | 'saved' | 'saving' | 'offline';

let state: SyncState = 'idle';
let pending = 0;
const subs = new Set<() => void>();

export function setSyncState(s: SyncState, queued = pending) {
  state = s;
  pending = queued;
  subs.forEach((f) => f());
}
export const getSyncState = () => state;
export const getPendingCount = () => pending;
export function subscribeSync(f: () => void) {
  subs.add(f);
  return () => { subs.delete(f); };
}
