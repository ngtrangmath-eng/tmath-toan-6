// @vitest-environment jsdom
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement as h } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { LocalApi, memoryStore } from '../../src/data/local';
import { AdminAssignments } from '../../src/pages/admin/Assignments';
import { AdminStudents } from '../../src/pages/admin/Students';
import { StudentAssignments } from '../../src/components/StudentAssignments';
import { AdminDashboard } from '../../src/pages/admin/Dashboard';

const api = vi.hoisted(() => ({ getSession: vi.fn(), listUsers: vi.fn(), listClasses: vi.fn(), getCurriculum: vi.fn(), listAssessments: vi.fn(), listMyNotices: vi.fn(), listStudents: vi.fn(), getStudentData: vi.fn(), createNotice: vi.fn(), archiveAssignment: vi.fn(), listTeacherMessages: vi.fn(), listQuestions: vi.fn() }));
vi.mock('../../src/data', () => ({ api }));
let local: LocalApi, root: Root, host: HTMLDivElement;
beforeEach(async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  local = new LocalApi(memoryStore());
  await local.setupFirstAdmin({ username: 'admin', displayName: 'Quản trị', password: 'matkhau1' });
  await local.createTeacher({ username: 'gv.trang', displayName: 'Cô Trang', password: 'matkhau1' });
  await local.createTeacher({ username: 'gv.khac', displayName: 'Thầy Khác', password: 'matkhau1' });
  await local.login('gv.trang', 'matkhau1');
  const cls = await local.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 14 });
  await local.login('gv.khac', 'matkhau1');
  const other = await local.createClass({ name: '6A2', schoolYear: '2026–2027', validDays: 14 });
  await local.register({ username: 'hs.binh', displayName: 'Bình', password: 'matkhau1', guardianConsent: true, joinCode: other.joinCode });
  await local.register({ username: 'hs.an', displayName: 'Nguyễn An', password: 'matkhau1', guardianConsent: true, joinCode: cls.joinCode });
  await local.login('gv.trang', 'matkhau1');
  for (const name of Object.keys(api) as (keyof typeof api)[]) api[name].mockReset().mockImplementation(local[name].bind(local));
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });
async function mount(element: React.ReactNode) { await act(async () => root.render(h(MemoryRouter, { future: { v7_startTransition: true, v7_relativeSplatPath: true } }, element))); }
async function input(selector: string, value: string) {
  const node = host.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
  await act(async () => { Object.getOwnPropertyDescriptor(node.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value')!.set!.call(node, value); node.dispatchEvent(new Event('input', { bubbles: true })); });
}
describe('Giáo viên quản lý lớp từ giao diện thật', () => {
  it('quản trị thấy học sinh mọi lớp và học sinh chưa phân lớp', async () => {
    await local.register({ username: 'hs.tudo', displayName: 'Chưa phân lớp', password: 'matkhau1', guardianConsent: true });
    await local.login('admin', 'matkhau1');
    await mount(h(AdminStudents));
    expect(host.querySelectorAll('tbody tr')).toHaveLength(3);
    expect(host.textContent).toContain('hs.tudo'); expect(host.textContent).toContain('Bình');
    expect(host.querySelector('[role=status]')?.textContent).toContain('3/3');
  });
  it('tạo nhiệm vụ, học sinh mở đúng bài và giáo viên theo dõi hoàn thành rồi lưu trữ', async () => {
    await mount(h(AdminAssignments));
    expect(host.querySelectorAll('#task-class option')).toHaveLength(1);
    expect(host.textContent).not.toContain('6A2');
    await input('#task-title', 'Đọc bài đầu tiên'); await input('#task-body', 'Đọc và tự đánh giá bài Tập hợp.');
    await act(async () => host.querySelector<HTMLInputElement>('.task-pick input')!.click());
    await act(async () => host.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
    expect(api.createNotice).toHaveBeenCalledTimes(1);
    expect(host.querySelector('.assignment-card')?.textContent).toContain('0/1 học sinh hoàn thành');
    await local.login('hs.an', 'matkhau1');
    const notices = await local.listMyNotices(), cur = await local.getCurriculum(), assessments = await local.listAssessments();
    await mount(h(StudentAssignments, { notices, cur, assessments, data: await local.getStudentData() }));
    expect(host.querySelector('.assignment-card a')?.getAttribute('href')).toBe('/tu-hoc/t6-c1-b1');
    await local.saveMyProgress('t6-c1-b1', { viewedSections: ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'], selfRating: 'da-hieu' });
    await mount(h(StudentAssignments, { notices, cur, assessments, data: await local.getStudentData() }));
    expect(host.textContent).toContain('Đã hoàn thành');
    await local.login('gv.trang', 'matkhau1');
    await mount(h(AdminAssignments));
    expect(host.querySelector('.assignment-card')?.textContent).toContain('1/1 học sinh hoàn thành');
    const archive = [...host.querySelectorAll('button')].find(b => b.textContent === 'Lưu trữ nhiệm vụ')!;
    await act(async () => archive.click()); await act(async () => archive.click());
    expect(api.archiveAssignment).toHaveBeenCalledTimes(1);
    expect(host.querySelectorAll('.assignment-card')).toHaveLength(0);
  });
  it('lọc tên không dấu, chỉ thấy học sinh lớp được phân quyền và có lộ trình, chuỗi ngày', async () => {
    await mount(h(AdminStudents));
    expect(host.textContent).toContain('Nguyễn An'); expect(host.textContent).not.toContain('Bình');
    expect(host.textContent).toContain('Kỷ lục 0');
    await input('#teacher-search', 'nguyen an');
    expect(host.querySelectorAll('tbody tr')).toHaveLength(1);
    await input('#teacher-search', 'khong-co');
    expect(host.querySelectorAll('tbody tr')).toHaveLength(0);
    expect(host.querySelector('[role=status]')?.textContent).toContain('0/1');
  });
  it('kết quả hiển thị đúng điểm đã chấm, tự luận chờ tự chấm và đường xem lại', async () => {
    await local.login('hs.an', 'matkhau1');
    const session = await local.startAssessment('thi-thu-hk1-2026-de-01');
    await local.submitAssessment(session.attempt.id, { [session.questions[0].id]: 1 });
    await local.login('gv.trang', 'matkhau1');
    await mount(h(AdminStudents, { results: true }));
    const row = host.querySelector('tbody tr')!;
    expect(row.textContent).toContain('Nguyễn An');
    expect(row.textContent).toContain('0.25/10');
    expect(row.querySelector(`a[href="/kiem-tra/ket-qua/${session.attempt.id}"]`)).toBeTruthy();
    expect(host.querySelector('thead')?.textContent).toContain('Tự luận chờ tự chấm');
  });
  it('bảng tổng quan lấy số liệu thật và không còn thông báo thiếu Học kì II lỗi thời', async () => {
    await mount(h(AdminDashboard));
    expect(host.querySelectorAll('.teacher-kpis strong')[1]?.textContent).toBe('1');
    expect(host.querySelector('a[href="/quan-tri/nhiem-vu"]')).toBeTruthy();
    expect(host.textContent).not.toContain('Chưa có học liệu Chương III');
  });
});
