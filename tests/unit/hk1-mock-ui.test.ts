// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement as h } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LocalApi, memoryStore } from '../../src/data/local';
import { AuthProvider } from '../../src/lib/hooks';
import { TestsIndex } from '../../src/pages/TestsIndex';
import { TestTake } from '../../src/pages/TestTake';
import { TestResult } from '../../src/pages/TestResult';

const api = vi.hoisted(() => ({ getSession: vi.fn(), listAssessments: vi.fn(), listMyAttempts: vi.fn(), startAssessment: vi.fn(), saveAssessmentDraft: vi.fn(), submitAssessment: vi.fn(), getAttemptReview: vi.fn(), selfGrade: vi.fn() }));
vi.mock('../../src/data', () => ({ api }));
vi.mock('../../src/lib/mathjax', () => ({ typeset: () => () => {} }));
vi.mock('../../src/components/Tutor', () => ({ useTutorContext: vi.fn() }));
let host: HTMLDivElement, root: Root, local: LocalApi;
const id = 'thi-thu-hk1-2026-de-01';
beforeEach(async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  local = new LocalApi(memoryStore());
  await local.register({ username: 'hs.uithithu', password: 'matkhau1', displayName: 'An', guardianConsent: true });
  for (const name of Object.keys(api) as (keyof typeof api)[]) api[name].mockReset().mockImplementation(local[name].bind(local));
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.useRealTimers(); vi.unstubAllGlobals(); });
async function mount(path: string) {
  await act(async () => root.render(h(MemoryRouter, { initialEntries: [path], future: { v7_startTransition: true, v7_relativeSplatPath: true } },
    h(AuthProvider, null, h(Routes, null,
      h(Route, { path: '/kiem-tra', element: h(TestsIndex) }),
      h(Route, { path: '/kiem-tra/ket-qua/:attemptId', element: h(TestResult) }),
      h(Route, { path: '/kiem-tra/:assessmentId', element: h(TestTake) }),
    )),
  )));
}
async function click(label: string) {
  const button = [...host.querySelectorAll('button')].find(b => b.textContent?.trim() === label);
  expect(button, label).toBeTruthy();
  await act(async () => button!.click());
}

describe('Học sinh chọn thi thử và xem đáp án sau khi nộp', () => {
  it('có hai đề riêng và mở đúng hướng dẫn thi 90 phút', async () => {
    await mount('/kiem-tra');
    const section = host.querySelector('.mock-exams')!;
    expect(section.querySelectorAll('.test-card')).toHaveLength(2);
    expect(host.querySelectorAll(`a[href="/kiem-tra/${id}"]`)).toHaveLength(1);
    const link = section.querySelector<HTMLAnchorElement>(`a[href="/kiem-tra/${id}"]`)!;
    await act(async () => link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })));
    expect(host.textContent).toContain('Thời gian: 90 phút');
    expect(host.textContent).toContain('Bắt đầu thi thử');
    expect(host.querySelectorAll('input[type=radio]')).toHaveLength(0);
  });

  it('nhập từng ý, lưu nháp, xác nhận nộp và mở lời giải cùng hướng dẫn chấm', async () => {
    await mount(`/kiem-tra/${id}`);
    await click('Bắt đầu thi thử');
    expect(host.querySelectorAll('.q-card')).toHaveLength(13);
    expect(host.querySelectorAll('input[type=radio]')).toHaveLength(32);
    expect(host.querySelector('.timer')?.textContent).toBe('90:00');
    expect(host.querySelectorAll('.solution, .essay-rubric')).toHaveLength(0);
    const choice = host.querySelectorAll<HTMLInputElement>('input[type=radio]')[1];
    await act(async () => choice.click());
    const input = host.querySelector<HTMLTextAreaElement>('textarea')!;
    expect(input).toBeTruthy();
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(input, '-85 + 36 = -49');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 700)); });
    const draft = (await local.listMyAttempts())[0];
    expect(draft.answers.find(a => a.questionId.endsWith('-c9'))?.response).toEqual(['-85 + 36 = -49', '', '']);
    await click('Nộp bài');
    expect(host.textContent).toContain('câu chưa làm');
    expect(api.submitAssessment).not.toHaveBeenCalled();
    await click('Vẫn nộp bài');
    expect(api.submitAssessment).toHaveBeenCalledTimes(1);
    expect(host.textContent).toContain('Điểm đã chấm');
    expect(host.textContent).toContain('Chưa gồm 8 điểm tự luận');
    expect(host.querySelectorAll('.essay-rubric')).toHaveLength(5);
    expect(host.querySelectorAll('.solution')).toHaveLength(13);
    expect(host.textContent).toContain('-85 + 36 = -49');
  });

  it('đồng hồ theo thời hạn thực và tự nộp khi quay lại sau lúc hết giờ', async () => {
    await mount(`/kiem-tra/${id}`); await click('Bắt đầu thi thử');
    vi.useFakeTimers({ toFake: ['Date'] });
    const started = (await local.listMyAttempts())[0];
    vi.setSystemTime(new Date(started.deadlineAt!).getTime() + 1000);
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 1100)); });
    expect(api.submitAssessment).toHaveBeenCalledTimes(1);
    expect(host.querySelectorAll('.essay-rubric')).toHaveLength(5);
  });
});
