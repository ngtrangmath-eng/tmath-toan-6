// Băm mật khẩu NGAY TRÊN TRÌNH DUYỆT: máy chủ chỉ nhận "proof", không bao giờ nhận mật khẩu gốc.
// Cùng cách băm với website 0.1 (PBKDF2-SHA256 120 000 vòng; tài khoản cũ dạng "js:" dùng SHA-256 lặp 5000 lần),
// nên học sinh chuyển từ web cũ vẫn đăng nhập bằng mật khẩu cũ.
import { sha256 } from '../../lib/sha256';

export const ITERATIONS = 120_000;

export interface Challenge { algo: string; salt: string; iterations?: number }
export interface SecretInput { algo: 'pbkdf2-sha256'; salt: string; iterations: number; proof: string }

const enc = new TextEncoder();
const hex = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');

function hmac(key: Uint8Array, msg: Uint8Array): Uint8Array {
  const k = key.length > 64 ? sha256(key) : key;
  const ipad = new Uint8Array(64 + msg.length);
  const opad = new Uint8Array(64 + 32);
  for (let i = 0; i < 64; i++) { ipad[i] = (k[i] ?? 0) ^ 0x36; opad[i] = (k[i] ?? 0) ^ 0x5c; }
  ipad.set(msg, 64);
  opad.set(sha256(ipad), 64);
  return sha256(opad);
}

/** PBKDF2 thuần JS – chỉ dùng khi trình duyệt không có Web Crypto (chậm hơn, vài giây). */
function pbkdf2Js(password: string, salt: string, iterations: number): Uint8Array {
  const pw = enc.encode(password);
  const s = enc.encode(salt);
  const first = new Uint8Array(s.length + 4);
  first.set(s);
  first[s.length + 3] = 1;
  let u = hmac(pw, first);
  const t = u.slice();
  for (let n = 1; n < iterations; n++) {
    u = hmac(pw, u);
    for (let i = 0; i < 32; i++) t[i] ^= u[i];
  }
  return t;
}

async function pbkdf2(password: string, salt: string, iterations: number): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return hex(pbkdf2Js(password, salt, iterations));
  const key = await subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations }, key, 256);
  return hex(new Uint8Array(bits));
}

function loop5000(secret: string, salt: string): string {
  let h = sha256(enc.encode(salt + '\u0000' + secret));
  for (let i = 0; i < 5000; i++) {
    const next = new Uint8Array(h.length + 1);
    next.set(h);
    next[h.length] = i & 255;
    h = sha256(next);
  }
  return hex(h);
}

export async function proofOf(secret: string, ch: Challenge): Promise<string> {
  if (ch.algo === 'sha256-loop5000') return loop5000(secret, ch.salt);
  return pbkdf2(secret, ch.salt, ch.iterations ?? ITERATIONS);
}

export function randomHex(bytes: number): string {
  const b = new Uint8Array(bytes);
  globalThis.crypto.getRandomValues(b);
  return hex(b);
}

export async function secretInput(secret: string): Promise<SecretInput> {
  const salt = randomHex(16);
  return { algo: 'pbkdf2-sha256', salt, iterations: ITERATIONS, proof: await pbkdf2(secret, salt, ITERATIONS) };
}

/** Mã khôi phục 12 kí tự (không có 0/O/1/I dễ nhầm), hiện cho học sinh một lần; máy chủ chỉ giữ bản băm. */
export function makeRecoveryCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const b = new Uint8Array(12);
  globalThis.crypto.getRandomValues(b);
  const raw = [...b].map((x) => alphabet[x % alphabet.length]).join('');
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}`;
}
export const normRecovery = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, '');
