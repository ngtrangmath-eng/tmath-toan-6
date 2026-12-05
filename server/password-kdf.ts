import { pbkdf2Async } from '@noble/hashes/pbkdf2';
import { sha256 } from '@noble/hashes/sha256';
const encoder = new TextEncoder();
/** Preserve the existing 120,000-round format, including on Workers with a native 100k cap. */
export async function deriveSchoolPassword(password: string, salt: string): Promise<string> {
  let bytes: Uint8Array;
  try {
    const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
    bytes = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 120000 }, key, 256));
  } catch (error) {
    if (!(error instanceof Error) || !(error.name === 'NotSupportedError' || /iteration/i.test(error.message))) throw error;
    bytes = await pbkdf2Async(sha256, encoder.encode(password), encoder.encode(salt), { c: 120000, dkLen: 32, asyncTick: 10 });
  }
  return [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
}
