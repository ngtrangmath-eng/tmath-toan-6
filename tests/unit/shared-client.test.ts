// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { schoolCall } from '../../src/data/shared';
beforeEach(() => { localStorage.clear(); localStorage.setItem('tmath.shared.session', 'g-00000000-0000-4000-8000-000000000001'); });
afterEach(() => vi.unstubAllGlobals());
it('yêu cầu công khai đang chờ không ghi đè phiên đăng nhập mới', async () => {
  let finish: (response: Response) => void = () => {};
  const fetch = vi.fn().mockImplementationOnce(() => new Promise<Response>(resolve => { finish = resolve; })).mockResolvedValueOnce(new Response(JSON.stringify({ data: { id: 'u1' }, token: 's-00000000-0000-4000-8000-000000000002' }), { status: 200 }));
  vi.stubGlobal('fetch', fetch);
  const old = schoolCall('getCurriculum');
  await schoolCall('login', ['an', 'password']);
  finish(new Response(JSON.stringify({ data: {}, token: 'g-00000000-0000-4000-8000-000000000001' }), { status: 200 })); await old;
  expect(localStorage.getItem('tmath.shared.session')).toBe('s-00000000-0000-4000-8000-000000000002');
  expect(fetch.mock.calls[1][1].credentials).toBe('same-origin');
});
it('mất mạng và lỗi quyền truy cập được báo rõ, không tự chuyển sang dữ liệu cục bộ', async () => {
  const fetch = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(new Response(JSON.stringify({ error: 'Không có quyền.', code: 'forbidden' }), { status: 403 }));
  vi.stubGlobal('fetch', fetch);
  await expect(schoolCall('getStudentData')).rejects.toThrow(/kết nối/);
  await expect(schoolCall('listUsers')).rejects.toMatchObject({ code: 'forbidden' });
});
