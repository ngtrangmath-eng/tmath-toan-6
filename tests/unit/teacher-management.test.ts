import { beforeEach, describe, expect, it, vi, afterEach } from 'vitest';
import { LocalApi, memoryStore } from '../../src/data/local';
import { assignmentProgress } from '../../src/domain/assignments';
import { toCsv } from '../../src/lib/csv';

let api: LocalApi;
async function setup() {
  api = new LocalApi(memoryStore());
  await api.setupFirstAdmin({ username: 'quantri', displayName: 'Quản trị', password: 'matkhau1' });
  await api.createTeacher({ username: 'gv.trang', displayName: 'Cô Trang', password: 'matkhau1' });
  await api.createTeacher({ username: 'gv.khac', displayName: 'Thầy Khác', password: 'matkhau1' });
  await api.login('gv.trang', 'matkhau1');
  const cls = await api.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 14 });
  await api.login('gv.khac', 'matkhau1');
  const other = await api.createClass({ name: '6A2', schoolYear: '2026–2027', validDays: 14 });
  await api.register({ username: 'hs.an', displayName: 'An', password: 'matkhau1', joinCode: cls.joinCode, guardianConsent: true });
  await api.register({ username: 'hs.binh', displayName: 'Bình', password: 'matkhau1', joinCode: other.joinCode, guardianConsent: true });
  await api.login('gv.trang', 'matkhau1');
  return { cls, other };
}
const task = (classId: string) => ({ classId, title: 'Ôn học kì I', body: 'Đọc bài và thi thử.', assignment: { lessonIds: ['t6-c1-b1'], assessmentIds: ['thi-thu-hk1-2026-de-01'], dueAt: null } });
afterEach(() => vi.useRealTimers());

describe('Quản lý giáo viên và nhiệm vụ theo lớp', () => {
  let ctx: Awaited<ReturnType<typeof setup>>;
  beforeEach(async () => { ctx = await setup(); });
  it('giáo viên chỉ xem và giao bài cho lớp mình; học sinh không tạo hoặc lưu trữ nhiệm vụ', async () => {
    expect((await api.listClasses()).map(c => c.id)).toEqual([ctx.cls.id]);
    await expect(api.listStudents(ctx.other.id)).rejects.toThrow(/không do|quyền/);
    await expect(api.createNotice(task(ctx.other.id))).rejects.toThrow(/không do|quyền/);
    const notice = await api.createNotice(task(ctx.cls.id));
    await api.login('gv.khac', 'matkhau1');
    expect((await api.listMyNotices()).some(n => n.id === notice.id)).toBe(false);
    await expect(api.archiveAssignment(notice.id)).rejects.toThrow(/không do|quyền/);
    await api.login('hs.an', 'matkhau1');
    expect((await api.listMyNotices()).map(n => n.id)).toContain(notice.id);
    await expect(api.createNotice(task(ctx.cls.id))).rejects.toThrow(/quyền/);
    await expect(api.archiveAssignment(notice.id)).rejects.toThrow(/quyền/);
    await api.login('hs.binh', 'matkhau1');
    expect((await api.listMyNotices()).map(n => n.id)).not.toContain(notice.id);
  });
  it('kiểm tra học liệu và thời hạn; không giao rỗng hoặc học liệu chưa xuất bản', async () => {
    await expect(api.createNotice({ ...task(ctx.cls.id), assignment: { lessonIds: [], assessmentIds: [], dueAt: null } })).rejects.toThrow(/Chọn/);
    await expect(api.createNotice({ ...task(ctx.cls.id), assignment: { lessonIds: ['khong-ton-tai'], assessmentIds: [], dueAt: null } })).rejects.toThrow(/xuất bản/);
    await expect(api.createNotice({ ...task(ctx.cls.id), classId: null })).rejects.toThrow();
    await expect(api.createNotice({ ...task(ctx.cls.id), assignment: { ...task(ctx.cls.id).assignment, dueAt: '2000-01-01T00:00:00Z' } })).rejects.toThrow(/tương lai/);
  });
  it('theo dõi từ lúc giao, yêu cầu lượt nộp đề mới và giữ bài học đã xong', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    await api.login('hs.an', 'matkhau1');
    const old = await api.startAssessment('thi-thu-hk1-2026-de-01'); await api.submitAssessment(old.attempt.id, {});
    await api.saveMyProgress('t6-c1-b1', { viewedSections: ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'], selfRating: 'da-hieu' });
    vi.setSystemTime(Date.now() + 1000);
    await api.login('gv.trang', 'matkhau1');
    const notice = await api.createNotice(task(ctx.cls.id));
    await api.login('hs.an', 'matkhau1');
    expect(assignmentProgress(notice, await api.getStudentData()).done).toBe(1);
    const fresh = await api.startAssessment('thi-thu-hk1-2026-de-01'); await api.submitAssessment(fresh.attempt.id, {});
    const result = assignmentProgress(notice, await api.getStudentData());
    expect(result.done).toBe(2); expect(result.completed).toBe(true); expect(result.overdue).toBe(false);
  });
  it('lưu trữ ẩn nhiệm vụ khỏi học sinh và giữ lịch sử cho giáo viên, quản trị', async () => {
    const notice = await api.createNotice(task(ctx.cls.id));
    await api.archiveAssignment(notice.id);
    expect((await api.listMyNotices()).find(n => n.id === notice.id)?.assignment?.archivedAt).toBeTruthy();
    await api.login('hs.an', 'matkhau1');
    expect((await api.listMyNotices()).some(n => n.id === notice.id)).toBe(false);
    await api.login('quantri', 'matkhau1');
    expect((await api.listMyNotices()).some(n => n.id === notice.id)).toBe(true);
  });
  it('phân biệt quá hạn với hoàn thành đúng hạn và hoàn thành muộn', async () => {
    await api.login('hs.an', 'matkhau1');
    const data = await api.getStudentData();
    const notice = { ...task(ctx.cls.id), id: 'n1', authorId: 'teacher', createdAt: '2026-12-01T00:00:00Z', assignment: { lessonIds: ['t6-c1-b1'], assessmentIds: [], dueAt: '2026-12-02T00:00:00Z' } };
    expect(assignmentProgress(notice, data, new Date('2026-12-03')).overdue).toBe(true);
    const p = await api.saveMyProgress('t6-c1-b1', { viewedSections: ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'], selfRating: 'da-hieu' });
    p.completedAt = '2026-12-01T10:00:00Z'; data.progress = [p];
    expect(assignmentProgress(notice, data, new Date('2026-12-03')).overdue).toBe(false);
    p.completedAt = '2026-12-02T10:00:00Z';
    expect(assignmentProgress(notice, data, new Date('2026-12-03')).overdue).toBe(true);
  });
});

it('CSV giữ tiếng Việt, dấu phẩy và xử lý tên bắt đầu bằng công thức', () => {
  const csv = toCsv([['Tên', 'Điểm'], ['Nguyễn An, lớp 6', 8], ['=SUM(1,2)', -1], ['@ten', 0]]);
  expect(csv.startsWith('\uFEFF')).toBe(true);
  expect(csv).toContain('"Nguyễn An, lớp 6",8');
  expect(csv).toContain('"\'=SUM(1,2)",-1');
  expect(csv).toContain("'@ten,0");
});
