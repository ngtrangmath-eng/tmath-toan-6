// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { existsSync } from 'node:fs';
import { URL as NodeURL } from 'node:url';
import { App } from '../../src/App';
import { findStudioWorkshops, STUDIO_WORKSHOPS } from '../../src/studio/catalog';

const api = vi.hoisted(() => ({
  mode: 'local', storageAvailable: true,
  getSession: vi.fn(), getCurriculum: vi.fn(), listQuestions: vi.fn(), listAssessments: vi.fn(), listKeywords: vi.fn(),
}));
vi.mock('../../src/data', () => ({ api }));
let root: Root;
let host: HTMLDivElement;
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  localStorage.clear();
  api.getSession.mockReset().mockResolvedValue(null);
  api.getCurriculum.mockReset().mockResolvedValue({ semesters: [], chapters: [], lessons: [] });
  api.listQuestions.mockReset().mockResolvedValue([]);
  api.listAssessments.mockReset().mockResolvedValue([]);
  api.listKeywords.mockReset().mockResolvedValue([]);
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host);
});
afterEach(async () => {
  await act(async () => root.unmount()); host.remove();
  vi.restoreAllMocks(); vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});
async function mount(path = '/studio') {
  window.history.replaceState(null, '', `/#${path}`);
  await act(async () => root.render(createElement(App)));
}
async function click(selector: string) { await act(async () => host.querySelector<HTMLButtonElement>(selector)!.click()); }
async function search(value: string) {
  await act(async () => {
    const input = host.querySelector<HTMLInputElement>('#studio-query')!;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

describe('TMath Studio từ trang chủ đến từng xưởng', () => {
  it('mở được đường dẫn Studio công khai với 9 chương và các ứng dụng có thật', async () => {
    await mount();
    expect(host.querySelector('h1')?.textContent).toBe('TMath Studio');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(9);
    expect(host.querySelector('#menu-chinh .nav-studio')?.getAttribute('aria-current')).toBe('page');
    for (const lab of STUDIO_WORKSHOPS) {
      expect(existsSync(new NodeURL(`../../public/${lab.path}index.html`, import.meta.url)), lab.name).toBe(true);
      expect(host.querySelector(`.studio-card a[href="/${lab.path}"]`)).not.toBeNull();
      expect(host.querySelector(`.studio-card a[href="#/tu-hoc?chuong=chuong-${lab.chapter}"]`)).not.toBeNull();
    }
    expect(host.querySelector('.studio-stats')?.textContent).toContain('183');
  });

  it('đặt Studio ngay sau lời chào trang chủ và giữ các mục học tập, video', async () => {
    await mount('/');
    const hero = host.querySelector('.hp-hero')!;
    const spotlight = host.querySelector('.studio-home-shell')!;
    expect(hero.nextElementSibling).toBe(spotlight);
    expect(host.querySelectorAll('.hp-features .feature-card')).toHaveLength(6);
    expect(host.querySelector('.intro-video video')).not.toBeNull();
    expect(host.querySelector('.home')?.firstElementChild).toBe(host.querySelector('.hp-intro-top'));
    expect(host.querySelectorAll('.intro-video video')).toHaveLength(1);
    expect(host.querySelector('.studio-spotlight')?.textContent).toContain('9 xưởng theo chương');
    expect(host.querySelector('.studio-spotlight a[href="/number-lab/"]')).not.toBeNull();
    await click('.studio-actions a[href="#/studio"]');
    expect(host.querySelector('h1')?.textContent).toBe('TMath Studio');
  });

  it('mở thẳng nhóm Hình học từ trang chủ', async () => {
    await mount('/');
    await click('.studio-topic-links a[href="#/studio?nhom=hinh"]');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(3);
    expect(host.querySelector('.studio-library')?.textContent).toContain('SymmetryLab');
    expect(host.querySelector('.studio-library')?.textContent).not.toContain('Number Lab');
    expect(host.querySelector('.studio-filter [aria-pressed="true"]')?.textContent).toBe('Hình học');
  });

  it('lọc ba nhóm và tìm bằng từ khóa tiếng Việt không dấu', async () => {
    await mount();
    await click('.studio-filter button:nth-child(2)');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(5);
    await click('.studio-filter button:nth-child(3)');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(3);
    await search('doi xung');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(1);
    expect(host.querySelector('.studio-card')?.textContent).toContain('SymmetryLab');
    await search(''); await click('.studio-filter button:nth-child(4)');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(1);
    expect(host.querySelector('.studio-card')?.textContent).toContain('Dữ liệu');
  });

  it('tìm đúng chương La Mã và bài học, giữ đường dẫn khi tải lại', async () => {
    await mount('/studio?q=chuong+VII');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(1);
    expect(host.querySelector('.studio-card')?.textContent).toContain('Smart Market');
    await search('Bai 23');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(1);
    expect(host.querySelector('.studio-card')?.textContent).toContain('Fraction Lab');
    expect(window.location.hash).toContain('q=Bai+23');
    expect(findStudioWorkshops('Chương I', '').map(lab => lab.chapter)).toEqual([1]);
    expect(findStudioWorkshops('Chương 8', '').map(lab => lab.chapter)).toEqual([8]);
    expect(findStudioWorkshops('Bài 1', '').map(lab => lab.chapter)).toEqual([1]);
    expect(findStudioWorkshops('Bài31', '').map(lab => lab.chapter)).toEqual([7]);
  });

  it('báo không có kết quả, xóa toàn bộ bộ lọc và phục hồi 9 xưởng', async () => {
    await mount('/studio?nhom=hinh&q=khongtimthay');
    expect(host.querySelector('.studio-empty')?.textContent).toContain('Chưa tìm thấy');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(0);
    await click('.studio-empty button');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(9);
    expect(host.querySelector<HTMLInputElement>('#studio-query')?.value).toBe('');
    expect(host.querySelector('.studio-filter [aria-pressed="true"]')?.textContent).toBe('Tất cả xưởng');
  });

  it('hiện đủ xưởng với nhóm URL không hợp lệ và đóng menu sau khi chuyển trang', async () => {
    await mount('/studio?nhom=unknown');
    expect(host.querySelectorAll('.studio-card')).toHaveLength(9);
    await click('.menu-toggle');
    expect(host.querySelector('.menu-toggle')?.getAttribute('aria-expanded')).toBe('true');
    await click('#menu-chinh a[href="#/tu-hoc"]');
    expect(host.querySelector('.menu-toggle')?.getAttribute('aria-expanded')).toBe('false');
    expect(host.querySelector('a[href="#/studio"]')).not.toBeNull();
    expect(host.querySelector('#menu-chinh a[href="#/dang-nhap"]')).not.toBeNull();
  });
});
