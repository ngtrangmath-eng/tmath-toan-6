// Website mở từ địa chỉ Web App: gọi máy chủ bằng google.script.run.tmApi(JSON) – cùng giao thức với POST.
import { describe, expect, it } from 'vitest';
import { scriptRunTransport } from '../../src/data/remote/transport';
import { ApiError } from '../../src/data/api';

function fakeGoogle(reply: (req: { action: string; token: string | null; payload: unknown }) => unknown, fail = false) {
  const sent: string[] = [];
  const make = (ok?: (r: string) => void, bad?: (e: unknown) => void) => ({
    withSuccessHandler: (f: (r: string) => void) => make(f, bad),
    withFailureHandler: (f: (e: unknown) => void) => make(ok, f),
    tmApi: (json: string) => {
      sent.push(json);
      setTimeout(() => (fail ? bad?.(new Error('mất mạng')) : ok?.(JSON.stringify(reply(JSON.parse(json))))), 0);
    },
  });
  return { gs: { run: make() }, sent };
}

describe('google.script.run transport', () => {
  it('gửi { action, token, payload } và trả data', async () => {
    const { gs, sent } = fakeGoogle((r) => ({ ok: true, data: { echo: r.action, p: r.payload } }));
    const t = scriptRunTransport(gs);
    await expect(t('ping', { a: 1 }, 'tok')).resolves.toEqual({ echo: 'ping', p: { a: 1 } });
    expect(JSON.parse(sent[0])).toEqual({ action: 'ping', token: 'tok', payload: { a: 1 } });
  });
  it('lỗi máy chủ → ApiError đúng mã; mất mạng → unavailable', async () => {
    const t = scriptRunTransport(fakeGoogle(() => ({ ok: false, code: 'forbidden', message: 'Không có quyền' })).gs);
    await expect(t('x', {}, null)).rejects.toMatchObject({ code: 'forbidden', message: 'Không có quyền' });
    const t2 = scriptRunTransport(fakeGoogle(() => null, true).gs);
    const e = (await t2("x", {}, null).catch((x: unknown) => x)) as ApiError;
    expect(e).toBeInstanceOf(ApiError);
    expect(e.code).toBe('unavailable');
  });
});
