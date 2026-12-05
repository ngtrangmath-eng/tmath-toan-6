import { ApiError, type TMathApi, type LegacyStudentAccount, type LegacyStudentResult } from './api';
import { registerPublicFigures } from '../content/public-registry';
const TOKEN_KEY = 'tmath.shared.session';
export const sharedOrigin = (import.meta.env.VITE_TMATH_API_ORIGIN as string | undefined)?.replace(/\/$/, '') ?? '';
let fallback = '';
function token() { try { return localStorage.getItem(TOKEN_KEY) ?? fallback; } catch { return fallback; } }
function remember(value: string) { fallback = value; try { localStorage.setItem(TOKEN_KEY, value); } catch { /* giữ phiên trong bộ nhớ */ } }
if (!token()) {
  const bytes = crypto.getRandomValues(new Uint8Array(16)); bytes[6] = (bytes[6] & 15) | 64; bytes[8] = (bytes[8] & 63) | 128;
  const hex = [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
  remember(`g-${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`);
}

export async function schoolCall(method: string, args: unknown[] = []) {
  const sentToken = token();
  let response: Response;
  try {
    response = await fetch(`${sharedOrigin}/api/school`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${sentToken}` }, body: JSON.stringify({ method, args }), credentials: 'same-origin' });
  } catch { throw new ApiError('Chưa kết nối được máy chủ TMath. Kiểm tra mạng rồi thử lại.', 'unavailable'); }
  let body: { data?: unknown; token?: string; error?: string; code?: ApiError['code'] };
  try { body = await response.json(); } catch { throw new ApiError('Máy chủ chưa trả được dữ liệu. Vui lòng thử lại.', 'unavailable'); }
  if (!response.ok) throw new ApiError(body.error ?? 'Không thực hiện được yêu cầu.', body.code ?? 'unavailable');
  if (body.token && token() === sentToken) remember(body.token);
  return body.data;
}

let legacyTransfer: Promise<void> | null = null;
let legacyConflicts: string[] = [];
export const legacyTransferConflicts = () => legacyConflicts;

/** Transfer only existing student registrations; leave the original browser DB untouched. */
export function syncLegacyStudents(): Promise<void> {
  if (legacyTransfer) return legacyTransfer;
  legacyTransfer = (async () => {
    let accounts: LegacyStudentAccount[] = [];
    try {
      const raw = localStorage.getItem('tmath.v1.db');
      const users = raw ? JSON.parse(raw).users : [];
      if (!Array.isArray(users)) return;
      accounts = users.filter(a => a?.role === 'student' && !a.isDemo && a.consentAt && typeof a.username === 'string' && typeof a.salt === 'string' && typeof a.passwordHash === 'string').map(a => ({
        id: a.id, username: a.username, displayName: a.displayName, role: 'student', salt: a.salt, passwordHash: a.passwordHash,
        recoverySalt: a.recoverySalt, recoveryHash: a.recoveryHash, grade: a.grade, consentAt: a.consentAt, createdAt: a.createdAt, status: a.status,
      }));
    } catch { return; }
    const conflicts: string[] = [];
    for (let i = 0; i < accounts.length; i += 20) {
      const result = await schoolCall('importLegacyStudents', [accounts.slice(i, i + 20)]) as LegacyStudentResult;
      conflicts.push(...result.conflicts);
    }
    legacyConflicts = conflicts;
  })().catch(error => { legacyTransfer = null; throw error; });
  return legacyTransfer;
}
export function createSharedApi(): TMathApi {
  registerPublicFigures();
  return new Proxy({ mode: 'remote', storageAvailable: true } as TMathApi, {
    get(target, key) {
      if (key in target) return target[key as keyof TMathApi];
      if (key === 'then') return undefined;
      return async (...args: unknown[]) => {
        if (key === 'getSession' || key === 'login' || key === 'register') await syncLegacyStudents();
        return schoolCall(String(key), args);
      };
    },
  });
}
