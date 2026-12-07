// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { act, createElement as h } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { LocalApi, memoryStore } from '../../src/data/local';
import { MidtermReview } from '../../src/pages/MidtermReview';
import { PracticeSession } from '../../src/pages/PracticeSession';
import type { User } from '../../src/domain/types';
const api = vi.hoisted(() => ({ getCurriculum: vi.fn(), listQuestions: vi.fn(), listPracticeSets: vi.fn(), savePracticeAttempt: vi.fn() }));
const auth = vi.hoisted(() => ({ user: null as User | null }));
vi.mock('../../src/data', () => ({ api }));
vi.mock('../../src/components/Tutor', () => ({ useTutorContext: vi.fn() }));
vi.mock('../../src/lib/hooks', async original => ({ ...await original<typeof import('../../src/lib/hooks')>(), useAuth: () => auth, useTitle: vi.fn(), useToast: () => vi.fn() }));
let host: HTMLDivElement, root: Root, local: LocalApi, student: User;
beforeEach(async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  local = new LocalApi(memoryStore());
  student = (await local.register({ username: 'inline.student', password: 'password1', displayName: 'An', guardianConsent: true })).user;
  auth.user = null;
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
it('mỗi câu trên trang chủ đề có ô bài làm, chưa nhập thì chưa mở được lời giải', async () => {
  await mount(h(MidtermReview), '/on-tap/giua-ki-1?chu-de=5');
  expect(host.querySelectorAll('article')).toHaveLength(18);
  expect(host.querySelectorAll('article details, article .solution')).toHaveLength(0);
  expect(host.querySelectorAll('article textarea')).toHaveLength(18);
  expect([...host.querySelectorAll<HTMLButtonElement>('article button[aria-label^="Kiểm tra đáp án câu"]')].every(b => b.disabled)).toBe(true);
  expect(host.querySelector('a[href="/luyen-tap/lam?bo=on-gk1-2026-cd5"]')).toBeTruthy();
});
it('kiểm tra tại chỗ đúng/sai theo đáp số, sửa bài thì ẩn phản hồi và lưu cả cách làm vào hồ sơ', async () => {
  auth.user = student;
  await mount(h(MidtermReview), '/on-tap/giua-ki-1?chu-de=1');
  expect(host.querySelectorAll('article textarea')).toHaveLength(26);
  const check = () => host.querySelector<HTMLButtonElement>('button[aria-label="Kiểm tra đáp án câu 1"]')!;
  await fill('#review-work-on-gk1-2026-cd1-c1', '125 - 78 = 47, lấy dấu âm.');
  expect(check().disabled).toBe(true);
  await fill('#review-final-on-gk1-2026-cd1-c1', '47');
  await act(async () => check().click());
  expect(host.querySelector('article .feedback')?.textContent).toContain('Đáp số chưa đúng');
  expect(host.querySelectorAll('article .solution')).toHaveLength(1);
  expect(host.querySelectorAll('article')[1].querySelector('.feedback')).toBeNull();
  await fill('#review-final-on-gk1-2026-cd1-c1', '-47');
  expect(host.querySelectorAll('article .feedback')).toHaveLength(0);
  await act(async () => check().click());
  expect(host.querySelector('article .feedback')?.textContent).toContain('Đáp số đúng');
  await act(async () => button('Lưu kết quả đã kiểm tra').click());
  const attempts = await local.listMyAttempts();
  expect(attempts).toHaveLength(1); expect(attempts[0].score).toBe(1);
  expect(attempts[0].answers[0].response).toEqual({ work: '125 - 78 = 47, lấy dấu âm.', final: '-47' });
});
it('câu tự luận tại chỗ chỉ đối chiếu sau bài làm, cho tự đánh giá và lưu đúng phần điểm', async () => {
  auth.user = student;
  await mount(h(MidtermReview), '/on-tap/giua-ki-1?chu-de=5');
  await fill('#review-work-on-gk1-2026-cd5-c1', 'Nhóm từng hai số hạng liên tiếp.');
  expect(host.querySelectorAll('.solution')).toHaveLength(0);
  await act(async () => host.querySelector<HTMLButtonElement>('button[aria-label="Kiểm tra đáp án câu 1"]')!.click());
  expect(host.querySelector('article .feedback')?.textContent).toContain('Đối chiếu bài làm của em');
  await act(async () => button('Đúng một phần').click());
  await act(async () => button('Lưu kết quả đã kiểm tra').click());
  const [attempt] = await local.listMyAttempts();
  expect(attempt.score).toBe(0.5); expect(attempt.answers[0].selfGrade).toBe('mot-phan');
  expect(host.querySelectorAll('article .solution')).toHaveLength(1);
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
