import { afterEach, expect, it, vi } from 'vitest';
import { pbkdf2Sync, webcrypto } from 'node:crypto';
import { deriveSchoolPassword } from '../../server/password-kdf';
afterEach(() => vi.unstubAllGlobals());
it('keeps existing hashes when the Worker rejects PBKDF2 above 100,000 rounds', async () => {
  const real = webcrypto.subtle;
  vi.stubGlobal('crypto', { subtle: { importKey: real.importKey.bind(real), deriveBits: async () => { throw new DOMException('Pbkdf2 iteration counts above 100000 are not supported', 'NotSupportedError'); } } });
  for (const [password, salt] of [['existing-password', 'original-salt'], ['Mật-khẩu-Toán-6', 'salt-2026']]) {
    const expected = pbkdf2Sync(password, salt, 120000, 32, 'sha256').toString('hex');
    expect(await deriveSchoolPassword(password, salt)).toBe(expected);
  }
});
it('does not turn unrelated crypto failures into a different password hash', async () => {
  vi.stubGlobal('crypto', { subtle: { importKey: async () => { throw new Error('service failed'); } } });
  await expect(deriveSchoolPassword('password', 'salt')).rejects.toThrow('service failed');
});
