// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider, ToastProvider } from '../../src/lib/hooks';
import { LessonPage } from '../../src/pages/Lesson';
import type { Lesson, LessonProgress, User } from '../../src/domain/types';

const api = vi.hoisted(() => ({
  getSession: vi.fn(), getLesson: vi.fn(), getMyProgress: vi.fn(), listAssessments: vi.fn(), listQuestions: vi.fn(), saveMyProgress: vi.fn(), sendTeacherMessage: vi.fn(), getGameSettings: vi.fn(),
}));
vi.mock('../../src/data', () => ({ api }));

let host: HTMLDivElement;
let root: Root;
const lesson: Lesson = { id: 'b1', title: 'Tập hợp', kind: 'lesson', chapterId: 'c1', number: 1, kicker: '', chips: [], parts: [], objectives: '', expansion: [], expansionEnabled: false, status: 'published' };
const progress: LessonProgress = {
  userId: 'hs1', lessonId: 'b1', status: 'in_progress', viewedSections: ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'], lastSection: 'tu-danh-gia', personalGoal: '', selfRating: null, note: '', reviewCount: 0, lastOpenedAt: '', completedAt: null, updatedAt: '',
};

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.resetAllMocks();
  api.getSession.mockResolvedValue({ id: 'hs1', displayName: 'Học sinh', role: 'student', classId: null } as User);
  api.getLesson.mockResolvedValue(lesson);
  api.getMyProgress.mockResolvedValue(progress);
  api.listAssessments.mockResolvedValue([]);
  api.listQuestions.mockResolvedValue([]);
  api.getGameSettings.mockResolvedValue({ lessonGames: {} });
  api.saveMyProgress.mockImplementation(async (_id, patch) => ({ ...progress, ...patch }));
  api.sendTeacherMessage.mockResolvedValue({});
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });

async function saveSupport() {
  await act(async () => root.render(createElement(ToastProvider, null,
    createElement(AuthProvider, null, createElement(MemoryRouter, {
      initialEntries: ['/tu-hoc/b1?muc=tu-danh-gia'], future: { v7_startTransition: true, v7_relativeSplatPath: true },
    }, createElement(Routes, null, createElement(Route, { path: '/tu-hoc/:lessonId', element: createElement(LessonPage) })))))));
  await act(async () => host.querySelectorAll<HTMLInputElement>('input[name="rating"]')[2].click());
  await act(async () => {
    const note = host.querySelector<HTMLTextAreaElement>('#note')!;
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(note, 'Em chưa hiểu kí hiệu thuộc.');
    note.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await act(async () => [...host.querySelectorAll('button')].find((b) => b.textContent === 'Lưu tự đánh giá')!.click());
}

describe('Tự đánh giá cần hỗ trợ', () => {
  it('học sinh tự học lưu được ghi chú mà không gửi tới lớp chưa tham gia', async () => {
    await saveSupport();
    expect(api.saveMyProgress).toHaveBeenCalledWith('b1', { selfRating: 'can-ho-tro', note: 'Em chưa hiểu kí hiệu thuộc.' });
    expect(api.sendTeacherMessage).not.toHaveBeenCalled();
    expect(host.querySelector('.next-steps')).not.toBeNull();
    expect(host.textContent).toContain('Ghi chú vẫn được lưu.');
  });

  it('gửi câu hỏi cho giáo viên khi học sinh đã tham gia lớp', async () => {
    api.getSession.mockResolvedValue({ id: 'hs1', displayName: 'Học sinh', role: 'student', classId: '6a' } as User);
    await saveSupport();
    expect(api.sendTeacherMessage).toHaveBeenCalledWith({ kind: 'cau-hoi', text: 'Em chưa hiểu kí hiệu thuộc.', lessonId: 'b1', questionId: null });
    expect(host.textContent).toContain('Đã gửi câu hỏi tới giáo viên của lớp.');
  });

  it('gửi câu hỏi lỗi vẫn ghi nhận lưu thành công và mở bước học tiếp', async () => {
    api.getSession.mockResolvedValue({ id: 'hs1', displayName: 'Học sinh', role: 'student', classId: '6a' } as User);
    api.sendTeacherMessage.mockRejectedValue(new Error('Mất mạng'));
    await saveSupport();
    expect(host.querySelector('.next-steps')).not.toBeNull();
    expect(host.textContent).toContain('Đã lưu tự đánh giá, nhưng chưa gửi được câu hỏi. Mất mạng');
  });
});
