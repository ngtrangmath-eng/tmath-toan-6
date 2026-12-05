import type { TMathApi } from './api';
import { googleScript, scriptRunTransport, syncGoogleHash } from './remote/transport';

// Điểm duy nhất chọn bộ dữ liệu, theo biến môi trường lúc dựng:
//   VITE_TMATH_BACKEND=gas + VITE_GAS_URL=<URL Web App>  → máy chủ Google Apps Script (dữ liệu trên Google Drive)
//   mặc định                                              → LocalApi: lưu trong trình duyệt (chạy thử, kiểm thử, bản xem trước 1 tệp)
// Mỗi bản dựng chỉ đóng gói đúng một bộ: bản "gas" không chứa LocalApi và đáp án đi kèm học liệu ở máy.
const BACKEND = import.meta.env.VITE_TMATH_BACKEND as string | undefined;
const GAS_URL = import.meta.env.VITE_GAS_URL as string | undefined;

/** api dùng được ngay; bộ dữ liệu thật nạp khi gọi lần đầu. */
function lazy(load: () => Promise<TMathApi>, fixed: Pick<TMathApi, 'mode' | 'storageAvailable'>): TMathApi {
  let impl: Promise<TMathApi> | null = null;
  const get = () => (impl ??= load());
  return new Proxy(fixed as TMathApi, {
    get(target, key) {
      if (key in target) return target[key as keyof TMathApi];
      return (...args: unknown[]) => get().then((a) => (a[key as keyof TMathApi] as (...x: unknown[]) => unknown).apply(a, args));
    },
  });
}

function storageWorks(): boolean {
  try {
    localStorage.setItem('tmath.probe', '1');
    localStorage.removeItem('tmath.probe');
    return true;
  } catch {
    return false;
  }
}

export const api: TMathApi = BACKEND === 'shared'
  ? lazy(async () => (await import('./shared')).createSharedApi(), { mode: 'remote', storageAvailable: true })
  : BACKEND === 'gas'
  ? lazy(async () => {
    const { GasApi } = await import('./gas');
    const gs = googleScript();
    // Mở từ địa chỉ Web App: máy chủ chèn URL của chính nó (dùng cho gửi-khi-đóng-trang); gọi máy chủ qua google.script.run.
    const injected = typeof window !== 'undefined' ? (window as unknown as { TMATH_GAS_URL?: string }).TMATH_GAS_URL : undefined;
    if (gs) return new GasApi(injected || GAS_URL || '', scriptRunTransport(gs));
    if (!GAS_URL) throw new Error('Thiếu VITE_GAS_URL (địa chỉ Web App Apps Script).');
    return new GasApi(GAS_URL);
  }, { mode: 'remote', storageAvailable: true })
  : lazy(async () => {
    const { LocalApi, browserStore } = await import('./local');
    const { store, available } = browserStore();
    const local = new LocalApi(store, available);
    // Thẻ trình duyệt khác vừa ghi dữ liệu (đăng ký, làm bài…): đọc lại để không ghi đè lên dữ liệu mới.
    if (typeof window !== 'undefined') window.addEventListener('storage', (e) => { if (e.key === 'tmath.v1.db') local.reload(); });
    return local;
  }, { mode: 'local', storageAvailable: typeof window === 'undefined' || storageWorks() });

// Trang mở từ địa chỉ Web App: giữ đường dẫn #/… trên thanh địa chỉ của Google (ngay khi trang khởi động).
if (BACKEND === 'gas' && typeof window !== 'undefined') {
  const gs = googleScript();
  if (gs) syncGoogleHash(gs);
}

export { ApiError } from './api';
