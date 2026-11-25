// Gọi Web App Apps Script: POST { action, token, payload }, kiểu text/plain để trình duyệt không gửi yêu cầu CORS preflight.
import { ApiError } from '../api';

type Code = ConstructorParameters<typeof ApiError>[1];

export interface Transport {
  (action: string, payload: unknown, token: string | null): Promise<unknown>;
}

export function httpTransport(url: string, timeoutMs = 60_000): Transport {
  return async (action, payload, token) => {
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), timeoutMs) : null;
    let res: { ok: boolean; data?: unknown; code?: Code; message?: string };
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action, token, payload }),
        signal: ctl?.signal,
        redirect: 'follow',
      });
      res = await r.json();
    } catch {
      throw new ApiError('Không kết nối được máy chủ TMath. Em kiểm tra mạng rồi thử lại.', 'unavailable');
    } finally {
      if (timer) clearTimeout(timer);
    }
    if (!res || typeof res !== 'object') throw new ApiError('Máy chủ trả dữ liệu lạ. Em thử lại sau ít phút.', 'unavailable');
    if (!res.ok) throw new ApiError(res.message ?? 'Có lỗi xảy ra.', res.code ?? 'invalid');
    return res.data;
  };
}

// Website mở thẳng từ địa chỉ Web App (script.google.com/macros/s/…/exec): trang chạy trong khung của Google và gọi
// máy chủ bằng google.script.run – không cần biết URL, không qua CORS.
interface ScriptRun {
  withSuccessHandler(f: (r: string) => void): ScriptRun;
  withFailureHandler(f: (e: unknown) => void): ScriptRun;
  tmApi(json: string): void;
}
interface GoogleScript {
  run: ScriptRun;
  history?: { replace(state: unknown, query: unknown, hash: string): void };
  url?: { getLocation(cb: (loc: { hash?: string }) => void): void };
}
export function googleScript(): GoogleScript | null {
  const g = typeof window !== 'undefined' ? (window as unknown as { google?: { script?: GoogleScript } }).google : undefined;
  return g?.script?.run ? g.script : null;
}

export function scriptRunTransport(gs: GoogleScript, timeoutMs = 60_000): Transport {
  return (action, payload, token) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new ApiError('Máy chủ TMath trả lời quá lâu. Em thử lại sau ít phút.', 'unavailable')), timeoutMs);
    gs.run
      .withSuccessHandler((text) => {
        clearTimeout(timer);
        let res: { ok: boolean; data?: unknown; code?: Code; message?: string } | null = null;
        try { res = JSON.parse(text); } catch { /* xử lý bên dưới */ }
        if (!res || typeof res !== 'object') return reject(new ApiError('Máy chủ trả dữ liệu lạ. Em thử lại sau ít phút.', 'unavailable'));
        if (!res.ok) return reject(new ApiError(res.message ?? 'Có lỗi xảy ra.', res.code ?? 'invalid'));
        resolve(res.data);
      })
      .withFailureHandler(() => {
        clearTimeout(timer);
        reject(new ApiError('Không kết nối được máy chủ TMath. Em kiểm tra mạng rồi thử lại.', 'unavailable'));
      })
      .tmApi(JSON.stringify({ action, token, payload }));
  });
}

/** Giữ đường dẫn trang (#/tu-hoc/…) trên thanh địa chỉ khi chạy trong khung của Google: tải lại, gửi link vẫn đúng trang. */
export function syncGoogleHash(gs: GoogleScript) {
  try {
    gs.url?.getLocation((loc) => {
      const h = loc?.hash ? decodeURIComponent(loc.hash) : '';
      if (h && h.startsWith('/') && location.hash !== '#' + h) location.hash = h;
    });
    window.addEventListener('hashchange', () => {
      try { gs.history?.replace(null, null, location.hash.replace(/^#/, '')); } catch { /* bỏ qua */ }
    });
  } catch { /* trình duyệt cũ: bỏ qua */ }
}

/** Gửi khi đóng trang (không đợi kết quả). Trả false nếu trình duyệt không hỗ trợ. */
export function beacon(url: string, action: string, payload: unknown, token: string | null): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') return false;
  return navigator.sendBeacon(url, new Blob([JSON.stringify({ action, token, payload })], { type: 'text/plain;charset=utf-8' }));
}
