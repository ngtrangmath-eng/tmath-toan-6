// @vitest-environment jsdom
import { beforeEach, afterEach, expect, it, vi } from 'vitest';
import { act, createElement as h } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { AccountManager } from '../../src/pages/admin/AccountManager';
import { ChangePassword } from '../../src/pages/ChangePassword';
import type { User } from '../../src/domain/types';
const api = vi.hoisted(() => ({ createManagedUser: vi.fn(), updateClass: vi.fn(), changePassword: vi.fn() }));
vi.mock('../../src/data', () => ({ api }));
vi.mock('../../src/components/Tutor', () => ({ useTutorContext: vi.fn() }));
let host: HTMLDivElement, root: Root;
beforeEach(() => { vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true); api.createManagedUser.mockReset().mockResolvedValue({}); api.changePassword.mockReset().mockResolvedValue(undefined); host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host); });
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });
async function mount(element: React.ReactNode) { await act(async () => root.render(h(MemoryRouter, { future: { v7_startTransition: true, v7_relativeSplatPath: true } }, element))); }
async function input(selector: string, value: string) { const node = host.querySelector<HTMLInputElement>(selector)!; await act(async () => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(node, value); node.dispatchEvent(new Event('input', { bubbles: true })); }); }
it('quản trị tạo học sinh có lớp và xác nhận phụ huynh, sau đó xóa mật khẩu khỏi biểu mẫu', async () => {
  const reload = vi.fn(); await mount(h(AccountManager, { users: [], classes: [{ id: 'c1', name: '6A1', schoolYear: '2026–2027', teacherId: 't', joinCode: 'ABC123', joinCodeExpiresAt: '', createdAt: '', isDemo: false }], reload }));
  await act(async () => { const select = host.querySelector<HTMLSelectElement>('#managed-role')!; select.value = 'student'; select.dispatchEvent(new Event('change', { bubbles: true })); });
  await input('#managed-name', 'Nguyễn An'); await input('#managed-user', 'hs.an'); await input('#managed-password', 'matkhau1');
  await act(async () => { const select = host.querySelector<HTMLSelectElement>('#managed-class')!; select.value = 'c1'; select.dispatchEvent(new Event('change', { bubbles: true })); host.querySelector<HTMLInputElement>('input[type=checkbox]')!.click(); });
  await act(async () => host.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  expect(api.createManagedUser).toHaveBeenCalledWith(expect.objectContaining({ username: 'hs.an', role: 'student', classId: 'c1', guardianConsent: true }));
  expect(host.querySelector<HTMLInputElement>('#managed-password')?.value).toBe(''); expect(reload).toHaveBeenCalledTimes(1);
});
it('lọc tài khoản theo tên không dấu và vai trò', async () => {
  const users = [{ id: 's1', displayName: 'Nguyễn An', username: 'an', role: 'student', status: 'active' }, { id: 't1', displayName: 'Cô Trang', username: 'trang', role: 'teacher', status: 'active' }] as User[];
  await mount(h(AccountManager, { users, classes: [], reload: vi.fn() })); await input('#account-search', 'nguyen an');
  expect(host.querySelectorAll('tbody tr')).toHaveLength(1); expect(host.querySelector('tbody')?.textContent).toContain('Nguyễn An');
});
it('đổi mật khẩu tạm kiểm tra hai lần nhập và gửi đúng mật khẩu hiện tại', async () => {
  await mount(h(ChangePassword)); await input('#required-old', 'temp-password'); await input('#required-new', 'new-password'); await input('#required-again', 'different');
  await act(async () => host.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  expect(host.textContent).toContain('chưa giống nhau'); expect(api.changePassword).not.toHaveBeenCalled();
  await input('#required-again', 'new-password');
  await act(async () => host.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  expect(api.changePassword).toHaveBeenCalledWith('temp-password', 'new-password');
});
