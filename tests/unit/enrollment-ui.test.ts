// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { act, createElement as h } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Register } from '../../src/pages/Auth';
import { LegacyImport } from '../../src/pages/admin/LegacyImport';
const api = vi.hoisted(() => ({ register: vi.fn(), previewLegacyImport: vi.fn(), importLegacyData: vi.fn() }));
vi.mock('../../src/data', () => ({ api }));
vi.mock('../../src/lib/hooks', async original => ({ ...await original<typeof import('../../src/lib/hooks')>(), useAuth: () => ({ user: null, refresh: vi.fn() }), useTitle: vi.fn(), useToast: () => vi.fn() }));
let root: Root, host: HTMLDivElement;
beforeEach(() => { vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true); localStorage.clear(); vi.clearAllMocks(); host = document.createElement('div'); document.body.append(host); root = createRoot(host); });
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });
async function mount(element: React.ReactNode, path = '/') { await act(async () => root.render(h(MemoryRouter, { initialEntries: [path], future: { v7_startTransition: true, v7_relativeSplatPath: true } }, element))); }
async function input(id: string, value: string) { const node = host.querySelector<HTMLInputElement>(id)!; await act(async () => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(node, value); node.dispatchEvent(new Event('input', { bubbles: true })); }); }
it.each(['msTrang01', ''])('đăng ký gửi mã lớp được điền từ link, cho phép để trống: %s', async code => {
  api.register.mockResolvedValue({ user: { username: 'hs.moi' }, recoveryCode: 'ABCD-EFGH-JKLM' });
  await mount(h(Register), `/dang-ky${code ? '?ma-lop=' + code : ''}`);
  expect(host.querySelector<HTMLInputElement>('#r-code')?.value).toBe(code);
  await input('#r-name', 'Học sinh mới'); await input('#r-user', 'hs.moi'); await input('#r-pass', 'password1'); await input('#r-again', 'password1');
  await act(async () => host.querySelector<HTMLInputElement>('#r-consent')!.click());
  await act(async () => host.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  expect(api.register).toHaveBeenCalledWith(expect.objectContaining({ joinCode: code, guardianConsent: true, username: 'hs.moi' }));
});
it('xem trước dữ liệu cũ trước khi nhập, bỏ phiên cũ và giữ nguyên bản gốc', async () => {
  const raw = JSON.stringify({ users: [{ username: 'old.student' }], progress: [{ lessonId: 't6-c1-b1' }], sessions: [{ token: 'old-private-session' }] });
  localStorage.setItem('tmath.v1.db', raw);
  api.previewLegacyImport.mockResolvedValue({ users: 1, students: 1, teachers: 0, classes: 0, recoded: 0, conflicts: [] });
  api.importLegacyData.mockResolvedValue({ users: 1, classes: 0 }); const reload = vi.fn();
  await mount(h(LegacyImport, { reload }));
  await act(async () => [...host.querySelectorAll('button')].find(b => b.textContent === 'Xem trước dữ liệu cũ trên máy này')!.click());
  const backup = JSON.parse(api.previewLegacyImport.mock.calls[0][0]);
  expect(backup.data.sessions).toEqual([]); expect(backup.data.progress).toHaveLength(1); expect(api.importLegacyData).not.toHaveBeenCalled();
  const confirm = [...host.querySelectorAll('button')].find(b => b.textContent === 'Nhập dữ liệu vào hệ thống chung')!;
  await act(async () => confirm.click()); expect(api.importLegacyData).not.toHaveBeenCalled();
  await act(async () => confirm.click()); expect(api.importLegacyData).toHaveBeenCalledTimes(1); expect(reload).toHaveBeenCalledTimes(1);
  expect(localStorage.getItem('tmath.v1.db')).toBe(raw);
});
