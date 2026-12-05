import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { api } from '../data';
import type { User } from '../domain/types';
import { readTrial, type TrialData } from './trial';

/** Cập nhật tiến độ học thử ngay trong trang và khi thay đổi ở thẻ khác. */
export function useTrial(): TrialData {
  const [data, setData] = useState(readTrial);
  useEffect(() => {
    const onChange = () => setData(readTrial());
    window.addEventListener('tmath-trial', onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener('tmath-trial', onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);
  return data;
}

/* ---------- Tải dữ liệu bất đồng bộ có trạng thái tải / lỗi ---------- */
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]) {
  const [state, setState] = useState<{ data: T | null; error: Error | null; loading: boolean }>({ data: null, error: null, loading: true });
  const [tick, setTick] = useState(0);
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    fnRef.current().then(
      (data) => alive && setState({ data, error: null, loading: false }),
      (error: Error) => alive && setState({ data: null, error, loading: false }),
    );
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);
  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, reload, setData: (data: T) => setState({ data, error: null, loading: false }) };
}

/* ---------- Phiên đăng nhập ---------- */
interface AuthCtx {
  user: User | null;
  ready: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
}
const AuthContext = createContext<AuthCtx>({ user: null, ready: false, refresh: async () => {}, logout: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [sessionError, setSessionError] = useState<Error | null>(null);
  const [retrying, setRetrying] = useState(false);
  const refresh = useCallback(async () => {
    setRetrying(true);
    try {
      setUser(await api.getSession());
      setSessionError(null);
      setReady(true);
    } catch (error) {
      setSessionError(error instanceof Error ? error : new Error(errorText(error)));
      throw error;
    } finally {
      setRetrying(false);
    }
  }, []);
  useEffect(() => {
    const refreshQuietly = () => { void refresh().catch(() => {}); };
    refreshQuietly();
    // Đồng bộ khi đăng nhập/đăng xuất ở tab khác.
    const onStorage = (e: StorageEvent) => {
      const sessionChanged = import.meta.env.VITE_TMATH_BACKEND === 'shared' ? e.key === 'tmath.shared.session' : import.meta.env.VITE_TMATH_BACKEND === 'gas'
        ? e.key === 'tmath.gas.session'
        : e.key === 'tmath.v1.db' || e.key === 'tmath.v1.session';
      if (e.key === null || sessionChanged) refreshQuietly();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [refresh]);
  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
  }, []);
  return <AuthContext.Provider value={{ user, ready, refresh, logout }}>
    {!ready && sessionError ? (
      <div className="page page-narrow">
        <div className="state" role="alert">
          <h1>Chưa mở được TMath</h1>
          <p>{sessionError.message}</p>
          <button className="btn" disabled={retrying} onClick={() => { void refresh().catch(() => {}); }}>{retrying ? 'Đang kết nối…' : 'Thử kết nối lại'}</button>
        </div>
      </div>
    ) : children}
  </AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
export const isStaff = (u: User | null) => !!u && (u.role === 'teacher' || u.role === 'admin');

/* ---------- Thông báo nhanh ---------- */
interface Toast { id: number; text: string; kind: 'ok' | 'error' | 'info' }
const ToastContext = createContext<(text: string, kind?: Toast['kind']) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((text: string, kind: Toast['kind'] = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);
  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => <div key={t.id} className={`toast toast-${t.kind}`}>{t.text}</div>)}
      </div>
    </ToastContext.Provider>
  );
}
export const useToast = () => useContext(ToastContext);

export function errorText(e: unknown): string {
  if (e instanceof Error) return e.message;
  return 'Đã có lỗi xảy ra. Em thử lại nhé.';
}

/** Đặt tiêu đề trang cho trình duyệt và trình đọc màn hình. */
export function useTitle(title: string) {
  useEffect(() => { document.title = title ? `${title} – TMath` : 'TMath – Tự học Toán 6'; }, [title]);
}
