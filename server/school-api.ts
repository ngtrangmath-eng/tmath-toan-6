import { LocalApi, type KeyValueStore } from '../src/data/local';
import { ApiError } from '../src/data/api';
import type { GameRun } from '../src/games/engine/types';
import { loadSchoolState, saveSchoolState, type SchoolDatabase } from './school-store';
import methodNames from './school-methods.json';
import { deriveSchoolPassword } from './password-kdf';
import { ensureEnrollmentClass } from './enrollment-class';

export interface SchoolEnvironment {
  TMATH_AI_DB?: SchoolDatabase;
  TMATH_OWNER_EMAIL?: string;
  TMATH_BOOTSTRAP_ACCOUNT?: string;
  TMATH_ALLOWED_ORIGINS?: string;
  TMATH_ENROLLMENT_CLASS?: string;
}
const methods = new Set(methodNames), DB_KEY = 'tmath.v1.db', TOKEN_KEY = 'tmath.v1.session';
const jsonHeaders = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Vary': 'Origin' };
const hash = async (value: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)))].map(b => b.toString(16).padStart(2, '0')).join('');
const queues = new WeakMap<SchoolDatabase, Promise<unknown>>();
async function inQueue<T>(db: SchoolDatabase, work: () => Promise<T>): Promise<T> {
  const previous = queues.get(db) ?? Promise.resolve();
  const pending = previous.then(work, work);
  queues.set(db, pending.catch(() => undefined));
  return pending;
}

export async function handleSchoolRequest(request: Request, env: SchoolEnvironment): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== '/api/school') return null;
  const origin = request.headers.get('Origin');
  const allowed = new Set([url.origin, ...(env.TMATH_ALLOWED_ORIGINS ?? '').split(',').map(s => s.trim()).filter(Boolean)]);
  const cors: Record<string, string> = origin && allowed.has(origin) ? { 'Access-Control-Allow-Origin': origin } : {};
  const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...jsonHeaders, ...cors } });
  if (origin && !allowed.has(origin)) return reply({ error: 'Nguồn truy cập không hợp lệ.', code: 'forbidden' }, 403);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '600', Vary: 'Origin' } });
  if (request.method !== 'POST') return reply({ error: 'Chỉ nhận yêu cầu POST.', code: 'invalid' }, 405);
  if (!env.TMATH_AI_DB) return reply({ error: 'Bộ lưu trữ chung chưa sẵn sàng.', code: 'unavailable' }, 503);
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply({ error: 'Định dạng yêu cầu không hợp lệ.', code: 'invalid' }, 415);
  const db = env.TMATH_AI_DB;
  try {
    if (Number(request.headers.get('Content-Length') ?? 0) > 2_000_000) return reply({ error: 'Yêu cầu quá lớn.', code: 'invalid' }, 413);
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 2_000_000) return reply({ error: 'Yêu cầu quá lớn.', code: 'invalid' }, 413);
    let body: { method: string; args: unknown[] };
    try { body = JSON.parse(raw); } catch { return reply({ error: 'Yêu cầu không đọc được.', code: 'invalid' }, 400); }
    if (!body || !Array.isArray(body.args) || body.args.length > 8 || (!methods.has(body.method) && body.method !== 'setupAccess')) return reply({ error: 'Thao tác không được hỗ trợ.', code: 'invalid' }, 400);
    const method = body.method;
    const ip = request.headers.get('CF-Connecting-IP') ?? request.headers.get('x-real-ip') ?? 'unknown';
    const bucket = Math.floor(Date.now() / 60_000), sensitive = ['login', 'register', 'importLegacyStudents', 'setupFirstAdmin', 'recoverAccount'].includes(method);
    const rateKey = await hash(`${sensitive ? 'auth' : 'rpc'}:${ip}:${bucket}`);
    const rate = await db.prepare('INSERT INTO school_limits (key, used, expires_at) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET used = used + 1 RETURNING used').bind(rateKey, Date.now() + 120_000).first<{ used: number }>();
    if (!rate || rate.used > (sensitive ? 120 : 1200)) return reply({ error: 'Có nhiều yêu cầu. Em thử lại sau một phút.', code: 'unavailable' }, 429);
    if (method === 'login') {
      const usernameKey = await hash(`login:${String(body.args[0]).trim().toLowerCase().slice(0, 30)}:${Math.floor(Date.now() / 900_000)}`);
      const count = await db.prepare('INSERT INTO school_limits (key, used, expires_at) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET used = used + 1 RETURNING used').bind(usernameKey, Date.now() + 900_000).first<{ used: number }>();
      if (!count || count.used > 10) return reply({ error: 'Tài khoản có nhiều lần thử đăng nhập. Vui lòng đợi 15 phút.', code: 'forbidden' }, 429);
    }
    if (Math.random() < .03) await db.batch([db.prepare('DELETE FROM school_limits WHERE expires_at < ?').bind(Date.now()), db.prepare('DELETE FROM school_guests WHERE expires_at < ?').bind(Date.now())]);
    const email = request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
    const isOwner = !!env.TMATH_OWNER_EMAIL && email === env.TMATH_OWNER_EMAIL.trim().toLowerCase();
    if (method === 'setupFirstAdmin' && !isOwner) return reply({ error: 'Chỉ chủ sở hữu website được thiết lập quản trị viên đầu tiên.', code: 'forbidden' }, 403);
    const provided = request.headers.get('Authorization')?.replace(/^Bearer /, '') ?? '';
    const token = /^[sg]-[a-f0-9-]{36}$/.test(provided) ? provided : `g-${crypto.randomUUID()}`;
    const guestKey = await hash(token);
    return await inQueue(db, async () => { for (let retry = 0; retry < 5; retry++) {
      const snapshot = await loadSchoolState(db);
      const guestRow = token.startsWith('g-') ? await db.prepare('SELECT payload FROM school_guests WHERE key = ? AND expires_at > ?').bind(guestKey, Date.now()).first<{ payload: string }>() : null;
      const state = { ...snapshot.state }, extra = (state.__storage ?? {}) as Record<string, string>;
      delete state.__storage;
      if (!Object.keys(state).length && env.TMATH_BOOTSTRAP_ACCOUNT) {
        const account = JSON.parse(env.TMATH_BOOTSTRAP_ACCOUNT);
        if (account.role !== 'admin' || !account.passwordHash || !account.salt || !account.id || typeof account.mustChangePassword !== 'boolean') throw new Error('Invalid bootstrap account');
        Object.assign(state, { schema: 2, users: [account] });
      }
      ensureEnrollmentClass(state, env.TMATH_ENROLLMENT_CLASS);
      const values = new Map<string, string>(Object.keys(state).length ? [[DB_KEY, JSON.stringify(state)]] : []);
      values.set(TOKEN_KEY, token.startsWith('s-') ? token : '');
      const guestRuns = new Map<string, GameRun>(guestRow ? JSON.parse(guestRow.payload) : []);
      const readExtra = (key: string) => extra[key] ?? (Object.keys(extra).filter(k => k.startsWith(key + '::')).sort().map(k => extra[k]).join('') || null);
      const store: KeyValueStore = { get: key => values.get(key) ?? readExtra(key), set: (key, value) => { values.set(key, value); }, remove: key => { values.delete(key); delete extra[key]; for (const k of Object.keys(extra)) if (k.startsWith(key + '::')) delete extra[k]; } };
      const api = new LocalApi(store, true, { multipleSessions: true, registrationLimit: 1000, guestRuns, passwordHasher: deriveSchoolPassword });
      const current = await api.getSession();
      if (current?.mustChangePassword && !['getSession', 'changePassword', 'logout'].includes(method)) return reply({ error: 'Cần đổi mật khẩu tạm trước khi sử dụng hệ thống.', code: 'forbidden' }, 403);
      let result: unknown, failure: unknown;
      try {
        if (method === 'setupAccess') result = { owner: isOwner, configured: !(await api.needsSetup()) };
        else result = await (api[method as keyof LocalApi] as (...args: unknown[]) => Promise<unknown>).apply(api, body.args);
        if (method === 'getSystemInfo' && result && typeof result === 'object') result = { ...result, storage: 'remote' };
      } catch (error) { failure = error; }
      const next = JSON.parse(values.get(DB_KEY) ?? JSON.stringify(state));
      // Preserve migration/restore safety copies separately from the application DB.
      for (const [key, value] of values) if (key !== DB_KEY && key !== TOKEN_KEY) {
        for (let i = 0; i < value.length; i += 60000) extra[`${key}::${String(i / 60000).padStart(6, '0')}`] = value.slice(i, i + 60000);
      }
      if (Object.keys(extra).length) next.__storage = extra;
      const guestPayload = JSON.stringify([...guestRuns]);
      const guestChanged = token.startsWith('g-') && guestRuns.size > 0 && guestPayload !== guestRow?.payload;
      if (!await saveSchoolState(db, snapshot, next, guestChanged ? { key: guestKey, payload: guestPayload } : undefined)) { await new Promise(resolve => setTimeout(resolve, 10 + Math.random() * 30 * (retry + 1))); continue; }
      if (failure) {
        if (failure instanceof ApiError) return reply({ error: failure.message, code: failure.code }, failure.code === 'unauthenticated' ? 401 : failure.code === 'forbidden' ? 403 : failure.code === 'not_found' ? 404 : 400);
        return reply({ error: 'Không xử lý được yêu cầu. Kiểm tra lại thông tin đã nhập.', code: 'invalid' }, 400);
      }
      const nextToken = values.get(TOKEN_KEY) || (token.startsWith('g-') ? token : `g-${crypto.randomUUID()}`);
      return reply({ data: result ?? null, token: nextToken });
    }
    return reply({ error: 'Có cập nhật đồng thời. Vui lòng thử lại.', code: 'conflict' }, 409); });
  } catch {
    return reply({ error: 'Máy chủ chưa lưu được dữ liệu. Vui lòng thử lại sau.', code: 'unavailable' }, 503);
  }
}
