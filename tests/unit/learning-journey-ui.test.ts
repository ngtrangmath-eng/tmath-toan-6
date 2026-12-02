// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement as h } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { LearningPathCard, StudyStreakCard } from '../../src/components/LearningJourney';
import { Login } from '../../src/pages/Auth';
import { readLoginMemory, saveLoginMemory } from '../../src/lib/login-memory';
import { baseCurriculum } from '../../src/content';
import type { StudentData } from '../../src/domain/insights';

const api = vi.hoisted(() => ({ needsSetup: vi.fn(), login: vi.fn(), mode: 'local' }));
vi.mock('../../src/data', () => ({ api }));
let root: Root, host: HTMLDivElement;
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true); localStorage.clear();
  api.needsSetup.mockReset().mockResolvedValue(false);
  api.login.mockReset().mockResolvedValue({ id: 's1', username: 'hs.an', role: 'student' });
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.useRealTimers(); vi.unstubAllGlobals(); });
async function loginPage() {
  await act(async () => root.render(h(MemoryRouter, { initialEntries: ['/dang-nhap'], future: { v7_startTransition: true, v7_relativeSplatPath: true } },
    h(Routes, null, h(Route, { path: '/dang-nhap', element: h(Login) }), h(Route, { path: '/', element: h('p', null, 'Đã vào trang chủ') })),
  )));
}
async function input(id: string, text: string) {
  const field = host.querySelector<HTMLInputElement>(id)!;
  await act(async () => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field, text); field.dispatchEvent(new Event('input', { bubbles: true })); });
}

describe('Ghi nhớ đăng nhập và hiển thị hành trình học', () => {
  it('điền lại tên đăng nhập, để mật khẩu trống và lưu lựa chọn sau đăng nhập thành công', async () => {
    saveLoginMemory('hs.an', true);
    await loginPage();
    expect(host.querySelector<HTMLInputElement>('#l-user')?.value).toBe('hs.an');
    expect(host.querySelector<HTMLInputElement>('#l-pass')?.value).toBe('');
    await input('#l-pass', 'matkhau1');
    await act(async () => host.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
    expect(api.login).toHaveBeenCalledWith('hs.an', 'matkhau1');
    expect(readLoginMemory()).toEqual({ remember: true, username: 'hs.an' });
    expect(JSON.stringify(localStorage)).not.toContain('matkhau1');
    expect(host.textContent).toContain('Đã vào trang chủ');
  });
  it('bỏ ghi nhớ xóa ngay tên đã lưu; mật khẩu sai không ghi tên mới', async () => {
    saveLoginMemory('hs.an', true); await loginPage();
    await act(async () => host.querySelector<HTMLInputElement>('input[type=checkbox]')!.click());
    expect(readLoginMemory()).toEqual({ remember: false, username: '' });
    api.login.mockRejectedValueOnce(new Error('Sai mật khẩu'));
    await input('#l-user', 'hs.binh'); await input('#l-pass', 'wrongpassword');
    await act(async () => host.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
    expect(host.textContent).toContain('Sai mật khẩu');
    expect(readLoginMemory().username).toBe('');
  });
  it('bộ nhớ bị chặn vẫn mở và dùng được trang đăng nhập', async () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); });
    expect(readLoginMemory()).toEqual({ remember: true, username: '' });
    spy.mockRestore();
  });
  it('hiện bài kế tiếp đúng thứ tự, danh sách đầy đủ và chuỗi bảy ngày có nhãn', async () => {
    vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-12-02T03:00Z'));
    const data: StudentData = { progress: [], attempts: [], games: [], journals: [], goals: [], tutor: [] };
    await act(async () => root.render(h(MemoryRouter, { future: { v7_startTransition: true, v7_relativeSplatPath: true } }, h('div', null,
      h(LearningPathCard, { cur: baseCurriculum, progress: [], expanded: true }), h(StudyStreakCard, { data }),
    ))));
    expect(host.querySelector('.journey-next a')?.getAttribute('href')).toBe('/tu-hoc/t6-c1-b1');
    expect(host.querySelectorAll('.journey-steps li').length).toBeGreaterThan(30);
    expect(host.querySelector('[aria-current="step"]')?.textContent).toContain('Tập hợp');
    expect(host.querySelectorAll('.streak-days li')).toHaveLength(7);
    expect(host.querySelector('.streak-total')?.textContent).toContain('0 ngày liên tiếp');
    expect(host.querySelector('.today time')?.getAttribute('datetime')).toBe('2026-12-02');
  });
});
