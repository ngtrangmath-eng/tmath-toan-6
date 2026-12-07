// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { act, createElement as h } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { LocalApi, memoryStore } from '../../src/data/local';
import { MidtermReview } from '../../src/pages/MidtermReview';
import { PracticeSession } from '../../src/pages/PracticeSession';
const api = vi.hoisted(() => ({ getCurriculum: vi.fn(), listQuestions: vi.fn(), listPracticeSets: vi.fn() }));
vi.mock('../../src/data', () => ({ api }));
vi.mock('../../src/components/Tutor', () => ({ useTutorContext: vi.fn() }));
vi.mock('../../src/lib/hooks', async original => ({ ...await original<typeof import('../../src/lib/hooks')>(), useAuth: () => ({ user: null }), useTitle: vi.fn(), useToast: () => vi.fn() }));
let host: HTMLDivElement, root: Root;
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const local = new LocalApi(memoryStore());
  for (const k of Object.keys(api) as (keyof typeof api)[]) api[k].mockReset().mockImplementation(local[k].bind(local));
  host = document.createElement('div'); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });
async function mount(element: React.ReactNode, path: string) { await act(async () => root.render(h(MemoryRouter, { initialEntries: [path], future: { v7_startTransition: true, v7_relativeSplatPath: true } }, element))); }
async function fill(selector: string, value: string) {
  const input = host.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
  const prototype = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  await act(async () => { Object.getOwnPropertyDescriptor(prototype, 'value')!.set!.call(input, value); input.dispatchEvent(new Event('input', { bubbles: true })); });
}
const button = (text: string) => [...host.querySelectorAll('button')].find(b => b.textContent === text)!;
it('trang đọc chủ đề chỉ hiện đề và kiến thức, không có lời giải bài tập để mở', async () => {
  await mount(h(MidtermReview), '/on-tap/giua-ki-1?chu-de=5');
  expect(host.querySelectorAll('article')).toHaveLength(18);
  expect(host.querySelectorAll('article details, article .solution')).toHaveLength(0);
  expect(host.querySelector('a[href="/luyen-tap/lam?bo=on-gk1-2026-cd5"]')).toBeTruthy();
});
it('tự luận yêu cầu có bài làm trước khi đối chiếu và chỉ mở lời giải câu đã làm', async () => {
  await mount(h(PracticeSession), '/luyen-tap/lam?bo=on-gk1-2026-cd5');
  expect(button('Đối chiếu bài làm').disabled).toBe(true);
  await act(async () => button('Đối chiếu bài làm').click());
  expect(host.querySelectorAll('.feedback')).toHaveLength(0);
  await fill('textarea', '   '); expect(button('Đối chiếu bài làm').disabled).toBe(true);
  await fill('textarea', 'A = (3 + 9) + (27 + 81) + ...');
  expect(button('Đối chiếu bài làm').disabled).toBe(false); expect(host.querySelectorAll('.feedback')).toHaveLength(0);
  await act(async () => button('Đối chiếu bài làm').click());
  expect(host.querySelector('.feedback')?.textContent).toContain('Lời giải tham khảo');
  await act(async () => host.querySelector<HTMLButtonElement>('button[aria-label="Câu 2"]')!.click());
  expect(host.querySelectorAll('.feedback')).toHaveLength(0); expect(button('Đối chiếu bài làm').disabled).toBe(true);
});
it('trả lời ngắn chỉ mở đáp án sau khi nhập và bấm kiểm tra', async () => {
  await mount(h(PracticeSession), '/luyen-tap/lam?bo=on-gk1-2026-cd1');
  expect(button('Kiểm tra').disabled).toBe(true); expect(host.querySelectorAll('.solution')).toHaveLength(0);
  await fill('input[id="q-on-gk1-2026-cd1-c1"]', '-47');
  expect(host.querySelectorAll('.solution')).toHaveLength(0);
  await act(async () => button('Kiểm tra').click());
  expect(host.querySelector('.feedback')?.textContent).toContain('Chính xác'); expect(host.querySelectorAll('.solution')).toHaveLength(1);
});
