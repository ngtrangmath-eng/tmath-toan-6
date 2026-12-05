// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
afterEach(() => { localStorage.clear(); vi.unstubAllGlobals(); vi.resetModules(); });
it('tự chuyển học sinh cũ, bỏ tài khoản quản trị và giữ nguyên dữ liệu trình duyệt', async () => {
  const student = { id: 'old', role: 'student', username: 'hs.cu', displayName: 'An', consentAt: '2026-12-01', salt: 'salt123456', passwordHash: 'a'.repeat(64) };
  const raw = JSON.stringify({ users: [student, { ...student, id: 'admin', username: 'admin', role: 'admin' }], progress: [{ lessonId: 't6-c1-b1' }] });
  localStorage.setItem('tmath.v1.db', raw);
  const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ data: { imported: 1, already: 0, conflicts: [] } }), { status: 200 }));
  vi.stubGlobal('fetch', fetch);
  const { syncLegacyStudents } = await import('../../src/data/shared');
  await Promise.all([syncLegacyStudents(), syncLegacyStudents()]);
  expect(fetch).toHaveBeenCalledTimes(1);
  const body = JSON.parse(fetch.mock.calls[0][1].body);
  expect(body.method).toBe('importLegacyStudents'); expect(body.args[0]).toHaveLength(1);
  expect(body.args[0][0].username).toBe('hs.cu'); expect(body.args[0][0]).not.toHaveProperty('progress');
  expect(localStorage.getItem('tmath.v1.db')).toBe(raw);
});
it('không đánh dấu thành công khi mất mạng và thử lại được', async () => {
  localStorage.setItem('tmath.v1.db', JSON.stringify({ users: [{ id: 's', role: 'student', username: 'hs.cu', displayName: 'An', consentAt: '2026-12-01', salt: 'salt123456', passwordHash: 'a'.repeat(64) }] }));
  const fetch = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(new Response(JSON.stringify({ data: { imported: 1, already: 0, conflicts: [] } }), { status: 200 }));
  vi.stubGlobal('fetch', fetch);
  const { syncLegacyStudents } = await import('../../src/data/shared');
  await expect(syncLegacyStudents()).rejects.toThrow(/kết nối/);
  await syncLegacyStudents(); expect(fetch).toHaveBeenCalledTimes(2);
});
