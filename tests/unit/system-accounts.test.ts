import { beforeEach, describe, expect, it } from 'vitest';
import { LocalApi, memoryStore } from '../../src/data/local';
let api: LocalApi;
beforeEach(async () => { api = new LocalApi(memoryStore()); await api.setupFirstAdmin({ username: 'admin', displayName: 'Quản trị', password: 'matkhau1' }); });
describe('Quản lý toàn hệ thống', () => {
  it('tạo học sinh đúng lớp, cấp mã duy nhất và không công khai mật khẩu', async () => {
    const cls = await api.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 14 });
    await expect(api.createManagedUser({ username: 'hs.an', displayName: 'An', password: 'matkhau1', role: 'student' })).rejects.toThrow(/đồng ý/);
    const user = await api.createManagedUser({ username: 'hs.an', displayName: 'An', password: 'matkhau1', role: 'student', guardianConsent: true, classId: cls.id, grade: 6 });
    expect(user.studentCode).toBe('TM.HS.001'); expect(user.classId).toBe(cls.id); expect(user.mustChangePassword).toBe(true); expect(user).not.toHaveProperty('passwordHash');
    await expect(api.createManagedUser({ username: 'hs.an', displayName: 'Trùng', password: 'matkhau1', role: 'teacher' })).rejects.toThrow(/đã/);
  });
  it('bàn giao lớp thay quyền truy cập ngay và giữ mã lớp, học sinh', async () => {
    const a = await api.createTeacher({ username: 'gv.an', displayName: 'GV An', password: 'matkhau1' });
    const b = await api.createTeacher({ username: 'gv.binh', displayName: 'GV Bình', password: 'matkhau1' });
    await api.login('gv.an', 'matkhau1'); const cls = await api.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 14 });
    await api.register({ username: 'hs.an', displayName: 'An', password: 'matkhau1', guardianConsent: true, joinCode: cls.joinCode });
    await api.login('admin', 'matkhau1'); const updated = await api.updateClass(cls.id, { name: '6A1 mới', schoolYear: '2026–2027', teacherId: b.id });
    expect(updated.joinCode).toBe(cls.joinCode);
    await api.login('gv.an', 'matkhau1'); await expect(api.listStudents(cls.id)).rejects.toThrow();
    await expect(api.updateClass(cls.id, { name: 'X', schoolYear: '2026–2027', teacherId: a.id })).rejects.toThrow();
    await api.login('gv.binh', 'matkhau1'); expect((await api.listStudents(cls.id))).toHaveLength(1);
    await expect(api.createManagedUser({ username: 'x', displayName: 'X', password: 'matkhau1', role: 'admin' })).rejects.toThrow(/quyền/);
  });
  it('chuyển lớp giữ mã, hồ sơ và ghi lịch sử; không tự hạ quyền hoặc khóa quản trị', async () => {
    const admin = (await api.getSession())!;
    const a = await api.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 14 });
    const b = await api.createClass({ name: '6A2', schoolYear: '2026–2027', validDays: 14 });
    const user = await api.createManagedUser({ username: 'hs.an', displayName: 'An', password: 'matkhau1', role: 'student', guardianConsent: true, classId: a.id });
    const next = await api.updateManagedUser(user.id, { displayName: 'An mới', role: 'student', classId: b.id, grade: 6 });
    expect(next.id).toBe(user.id); expect(next.studentCode).toBe(user.studentCode); expect(next.classHistory).toHaveLength(2); expect(next.classHistory[0].leftAt).toBeTruthy();
    await expect(api.updateManagedUser(admin.id, { displayName: 'Admin', role: 'teacher', classId: null, grade: null })).rejects.toThrow(/tự hạ/);
    await expect(api.setUserStatus(admin.id, 'locked')).rejects.toThrow(/tự khóa/);
    expect((await api.listAudit()).some(a => a.action === 'cap-nhat-tai-khoan')).toBe(true);
  });
});
