const KEY = 'tmath.login-memory.v1';
/** Chỉ ghi nhớ tên đăng nhập; phiên đăng nhập và mật khẩu được xử lý riêng. */
export function readLoginMemory(): { remember: boolean; username: string } {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return { remember: value?.remember !== false, username: typeof value?.username === 'string' ? value.username.slice(0, 30) : '' };
  } catch { return { remember: true, username: '' }; }
}
export function saveLoginMemory(username: string, remember: boolean): void {
  try { localStorage.setItem(KEY, JSON.stringify({ remember, username: remember ? username.trim().toLowerCase().slice(0, 30) : '' })); }
  catch { /* Vẫn cho đăng nhập khi trình duyệt không cho ghi nhớ tên. */ }
}
