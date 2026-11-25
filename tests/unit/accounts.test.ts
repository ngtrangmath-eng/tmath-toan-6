// Kiểm thử mô hình tài khoản mới: HỌC SINH TỰ ĐĂNG KÝ – HỆ THỐNG TỰ CẤP MÃ – TỰ ĐỘNG KHỞI TẠO HỒ SƠ.
import { beforeEach, describe, expect, it } from 'vitest';
import { LocalApi, memoryStore, migrateDb, type KeyValueStore } from '../../src/data/local';

const DB_KEY = 'tmath.v1.db';
let store: KeyValueStore;
let api: LocalApi;
const reg = (username: string, extra: Record<string, unknown> = {}) =>
  api.register({ username, password: 'matkhau1', displayName: username, guardianConsent: true, grade: 6, ...extra });

async function base() {
  store = memoryStore();
  api = new LocalApi(store);
  await api.setupFirstAdmin({ username: 'quantri', password: 'matkhau1', displayName: 'Quản trị' });
  await api.createTeacher({ username: 'gv.a', password: 'matkhau1', displayName: 'Cô A' });
  await api.createTeacher({ username: 'gv.b', password: 'matkhau1', displayName: 'Thầy B' });
  await api.login('gv.a', 'matkhau1');
  const lopA = await api.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 7 });
  await api.login('gv.b', 'matkhau1');
  const lopB = await api.createClass({ name: '6A2', schoolYear: '2026–2027', validDays: 7 });
  await api.logout();
  return { lopA, lopB };
}

describe('Đăng ký không cần mã lớp và cấp mã TM.HS', () => {
  beforeEach(base);

  it('tạo tài khoản, cấp TM.HS.001, khởi tạo hồ sơ rỗng, chưa thuộc lớp nào', async () => {
    const { user, recoveryCode } = await reg('hs.an');
    expect(user.studentCode).toBe('TM.HS.001');
    expect(user.role).toBe('student');
    expect(user.classId).toBeNull();
    expect(user.grade).toBe(6);
    expect(user.consentAt).not.toBeNull();
    expect(user.id).not.toContain('TM.HS'); // khóa chính là định danh nội bộ, không phải mã hiển thị
    expect(recoveryCode).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    const d = await api.getStudentData();
    expect(d.user.studentCode).toBe('TM.HS.001');
    expect(d.progress).toEqual([]);
    // Tự học ngay, kết quả tự cập nhật vào hồ sơ
    await api.saveMyProgress('t6-c1-b1', { status: 'completed' });
    expect((await api.getStudentData()).progress.map((p) => p.lessonId)).toEqual(['t6-c1-b1']);
  });

  it('mã tăng dần, duy nhất; không lưu mã khôi phục dạng rõ', async () => {
    const a = (await reg('hs.a')).user; await api.logout();
    const b = (await reg('hs.b')).user; await api.logout();
    const c = (await reg('hs.c')).user;
    expect([a.studentCode, b.studentCode, c.studentCode]).toEqual(['TM.HS.001', 'TM.HS.002', 'TM.HS.003']);
    const raw = store.get(DB_KEY)!;
    expect(raw).not.toContain('recoveryCode');
  });

  it('bắt buộc xác nhận đồng ý của bố mẹ; chặn ô bẫy chống máy; khối lớp hợp lệ', async () => {
    await expect(api.register({ username: 'hs.x', password: 'matkhau1', displayName: 'X', guardianConsent: false })).rejects.toThrow(/bố mẹ/);
    await expect(reg('hs.y', { website: 'http://spam' })).rejects.toThrow();
    await expect(reg('hs.z', { grade: 12 })).rejects.toThrow(/Khối lớp/);
  });

  it('đăng ký đồng thời từ nhiều "thiết bị" dùng chung dữ liệu: không trùng mã, không mất tài khoản', async () => {
    const apis = Array.from({ length: 6 }, () => new LocalApi(store));
    const results = await Promise.all(apis.map((x, i) => x.register({ username: `hs.dongthoi${i}`, password: 'matkhau1', displayName: `HS ${i}`, guardianConsent: true })));
    const codes = results.map((r) => r.user.studentCode).sort();
    expect(new Set(codes).size).toBe(6);
    expect(codes).toEqual(['TM.HS.001', 'TM.HS.002', 'TM.HS.003', 'TM.HS.004', 'TM.HS.005', 'TM.HS.006']);
    const fresh = new LocalApi(store);
    await fresh.login('quantri', 'matkhau1');
    const students = (await fresh.listUsers()).filter((u) => u.role === 'student');
    expect(students.length).toBe(6);
  });

  it('quá 999 học sinh: mã tiếp tục TM.HS.1000; mã không tái sử dụng sau khi xóa dữ liệu minh họa', async () => {
    const parsed = JSON.parse(store.get(DB_KEY)!);
    parsed.counters.studentCode = 999;
    store.set(DB_KEY, JSON.stringify(parsed));
    api = new LocalApi(store);
    expect((await reg('hs.nghin')).user.studentCode).toBe('TM.HS.1000');
    await api.login('gv.a', 'matkhau1');
    const demo = await api.createDemoData();
    const users = await (async () => { await api.login('quantri', 'matkhau1'); return api.listUsers(); })();
    const demoCodes = users.filter((u) => u.isDemo).map((u) => u.studentCode);
    expect(demoCodes.every((c) => c?.startsWith('TM.MH.'))).toBe(true); // dữ liệu minh họa không chiếm mã thật
    expect(demo.students.length).toBe(3);
    await api.login('gv.a', 'matkhau1');
    await api.clearDemoData();
    await api.logout();
    expect((await reg('hs.sau')).user.studentCode).toBe('TM.HS.1001');
  });

  it('chỉ đăng ký được vai trò học sinh – không có đường tự cấp quyền giáo viên', async () => {
    const { user } = await reg('hs.thu', { role: 'admin' });
    expect(user.role).toBe('student');
    await expect(api.listClasses()).rejects.toThrow(/quyền/);
    await expect(api.createTeacher({ username: 'gv.gia', password: 'matkhau1', displayName: 'Giả' })).rejects.toThrow(/quyền/);
  });
});

describe('Tham gia lớp, chuyển lớp và phân quyền', () => {
  let ctx: Awaited<ReturnType<typeof base>>;
  beforeEach(async () => { ctx = await base(); });

  it('xem trước lớp → tham gia → giáo viên lớp đó mới xem được; không tạo tài khoản/mã mới', async () => {
    const { user } = await reg('hs.an');
    await api.saveMyProgress('t6-c1-b1', { status: 'completed' });
    const pv = await api.previewClass(ctx.lopA.joinCode.toLowerCase());
    expect(pv).toMatchObject({ name: '6A1', teacherName: 'Cô A', isCurrent: false, hasCurrentClass: false });
    const joined = await api.joinClass(ctx.lopA.joinCode);
    expect(joined.id).toBe(user.id);
    expect(joined.studentCode).toBe('TM.HS.001');
    expect(joined.classId).toBe(ctx.lopA.id);
    await api.login('quantri', 'matkhau1');
    expect((await api.listUsers()).filter((u) => u.role === 'student').length).toBe(1);
    await api.login('gv.a', 'matkhau1');
    expect((await api.listStudents(ctx.lopA.id)).map((s) => s.studentCode)).toEqual(['TM.HS.001']);
    expect((await api.getStudentData(user.id)).progress.length).toBe(1);
    await api.login('gv.b', 'matkhau1');
    await expect(api.getStudentData(user.id)).rejects.toThrow(/quyền/);
  });

  it('chuyển lớp: giữ mã và lịch sử học tập; giáo viên cũ mất quyền, giáo viên mới có quyền', async () => {
    const { user } = await reg('hs.an', { joinCode: ctx.lopA.joinCode });
    expect(user.classId).toBe(ctx.lopA.id);
    await api.saveMyProgress('t6-c1-b1', { status: 'completed' });
    await api.saveJournal({ learned: 'Tập hợp', confidence: 'da-hieu' });
    const moved = await api.joinClass(ctx.lopB.joinCode);
    expect(moved.studentCode).toBe('TM.HS.001');
    expect(moved.classHistory.map((m) => [m.className, m.leftAt === null])).toEqual([['6A1', false], ['6A2', true]]);
    await expect(api.joinClass(ctx.lopB.joinCode)).rejects.toThrow(/lớp này/);
    await api.login('gv.a', 'matkhau1');
    await expect(api.getStudentData(user.id)).rejects.toThrow(/quyền/);
    expect(await api.listStudents(ctx.lopA.id)).toEqual([]);
    await api.login('gv.b', 'matkhau1');
    const d = await api.getStudentData(user.id);
    expect(d.progress.length).toBe(1);
    expect(d.journals.length).toBe(1);
    // giáo viên đưa học sinh ra khỏi lớp: tài khoản, mã, lịch sử giữ nguyên
    await api.removeStudentFromClass(user.id);
    await expect(api.getStudentData(user.id)).rejects.toThrow(/quyền/);
    await api.login('hs.an', 'matkhau1');
    const self = await api.getStudentData();
    expect(self.user.classId).toBeNull();
    expect(self.user.studentCode).toBe('TM.HS.001');
    expect(self.progress.length).toBe(1);
  });

  it('học sinh không xem được hồ sơ người khác bằng cách đổi định danh; dò mã lớp bị chặn', async () => {
    const a = (await reg('hs.a')).user; await api.logout();
    await reg('hs.b');
    await expect(api.getStudentData(a.id)).rejects.toThrow(/quyền/);
    await expect(api.getStudentData('TM.HS.001')).rejects.toThrow(/quyền/);
    for (let i = 0; i < 5; i++) await expect(api.previewClass('SAI' + i)).rejects.toThrow(/Mã lớp/);
    await expect(api.previewClass(ctx.lopA.joinCode)).rejects.toThrow(/nhiều lần/);
  });

  it('học sinh chưa có lớp không gửi câu hỏi cho giáo viên được (báo rõ cách tham gia lớp)', async () => {
    await reg('hs.an');
    await expect(api.sendTeacherMessage({ kind: 'cau-hoi', text: 'Cô ơi', lessonId: null, questionId: null } as never)).rejects.toThrow(/Tham gia lớp học/);
  });

  it('không sửa được mã học sinh qua cập nhật hồ sơ', async () => {
    await reg('hs.an');
    const u = await api.updateMyProfile({ displayName: 'An Nhiên', grade: 7, avatar: 'cube', studentCode: 'TM.HS.999' } as never);
    expect(u.studentCode).toBe('TM.HS.001');
    expect(u.grade).toBe(7);
    expect(u.avatar).toBe('cube');
  });
});

describe('Khôi phục tài khoản không cần email', () => {
  beforeEach(base);

  it('đúng mã khôi phục → đặt mật khẩu mới, mã cũ hết hiệu lực, phiên cũ bị đăng xuất', async () => {
    const { recoveryCode } = await reg('hs.an');
    await expect(api.recoverAccount({ username: 'hs.an', recoveryCode: 'AAAA-BBBB-CCCC', newPassword: 'moi12345' })).rejects.toThrow(/chưa đúng/);
    const r = await api.recoverAccount({ username: 'HS.AN', recoveryCode: recoveryCode.toLowerCase().replace(/-/g, ' '), newPassword: 'moi12345' });
    expect(r.recoveryCode).not.toBe(recoveryCode);
    expect(await api.getSession()).toBeNull();
    await expect(api.login('hs.an', 'matkhau1')).rejects.toThrow();
    await api.login('hs.an', 'moi12345');
    await api.logout();
    await expect(api.recoverAccount({ username: 'hs.an', recoveryCode, newPassword: 'khac1234' })).rejects.toThrow(/chưa đúng/);
    await api.recoverAccount({ username: 'hs.an', recoveryCode: r.recoveryCode, newPassword: 'khac1234' });
    await api.login('hs.an', 'khac1234');
  });

  it('chặn dò mã khôi phục sau 5 lần sai', async () => {
    const { recoveryCode } = await reg('hs.an');
    await api.logout();
    for (let i = 0; i < 5; i++) await expect(api.recoverAccount({ username: 'hs.an', recoveryCode: 'AAAA-BBBB-CCC' + i, newPassword: 'moi12345' })).rejects.toThrow(/chưa đúng/);
    await expect(api.recoverAccount({ username: 'hs.an', recoveryCode, newPassword: 'moi12345' })).rejects.toThrow(/quá nhiều/);
  });

  it('tạo lại mã khôi phục cần mật khẩu', async () => {
    await reg('hs.an');
    await expect(api.regenerateRecoveryCode('sai')).rejects.toThrow(/Mật khẩu/);
    const r = await api.regenerateRecoveryCode('matkhau1');
    await api.logout();
    await api.recoverAccount({ username: 'hs.an', recoveryCode: r.recoveryCode, newPassword: 'moi12345' });
  });
});

describe('Chuyển đổi dữ liệu cũ (schema 1 → 2)', () => {
  function oldDb() {
    const t = (d: number) => new Date(Date.UTC(2026, 9, d)).toISOString();
    const u = (id: string, username: string, role: string, createdAt: string, classId: string | null, isDemo = false) =>
      ({ id, username, displayName: username, role, classId, createdAt, isDemo, status: 'active', salt: 's', passwordHash: 'h' });
    return {
      schema: 1,
      users: [
        u('u-admin', 'quantri', 'admin', t(1), null),
        u('u-2', 'hs.sau', 'student', t(5), 'c-1'),
        u('u-1', 'hs.truoc', 'student', t(3), 'c-1'),
        u('u-3', 'minhhoa.1', 'student', t(4), 'c-1', true),
      ],
      sessions: [], classes: [{ id: 'c-1', name: '6A1', schoolYear: '2026–2027', teacherId: 'u-admin', joinCode: 'ABCDEF', joinCodeExpiresAt: t(30), createdAt: t(1), isDemo: false }],
      progress: [{ userId: 'u-1', lessonId: 't6-c1-b1', status: 'completed' }],
      attempts: [{ id: 'a-1', userId: 'u-2', activityType: 'practice', status: 'submitted' }],
      goals: [], journals: [{ id: 'j-1', userId: 'u-1' }], games: [], tutor: [], messages: [], notices: [], audit: [],
      lessonOverrides: {}, customLessons: [], questionEdits: {}, questionHistory: [], assessmentEdits: {}, keywordEdits: {}, gameSets: [], gameDrafts: [],
    };
  }

  it('cấp mã theo thứ tự ngày tạo, giữ nguyên lớp/tiến độ/bài làm, có sao lưu, chạy lại không đổi', () => {
    store = memoryStore();
    const raw = JSON.stringify(oldDb());
    store.set(DB_KEY, raw);
    new LocalApi(store);
    const db = JSON.parse(store.get(DB_KEY)!);
    const byName = Object.fromEntries(db.users.map((x: { username: string; studentCode: string | null }) => [x.username, x.studentCode]));
    expect(byName).toEqual({ quantri: null, 'hs.truoc': 'TM.HS.001', 'hs.sau': 'TM.HS.002', 'minhhoa.1': 'TM.MH.001' });
    expect(db.users.find((x: { id: string }) => x.id === 'u-1').classHistory).toEqual([{ classId: 'c-1', className: '6A1', joinedAt: '2026-10-03T00:00:00.000Z', leftAt: null }]);
    expect(db.users.length).toBe(4);
    expect(db.progress.length).toBe(1);
    expect(db.attempts.length).toBe(1);
    expect(db.journals.length).toBe(1);
    expect(db.migrations.length).toBe(1);
    expect(db.migrations[0]).toMatchObject({ from: 1, to: 2, studentsCoded: 2, demoCoded: 1 });
    expect(store.get(db.migrations[0].backupKey)).toBe(raw); // bản sao lưu nguyên vẹn
    // Mở lại: không chuyển đổi lần nữa, không đổi mã
    new LocalApi(store);
    const again = JSON.parse(store.get(DB_KEY)!);
    expect(again.migrations.length).toBe(1);
    expect(again.users.map((x: { studentCode: string }) => x.studentCode)).toEqual(db.users.map((x: { studentCode: string }) => x.studentCode));
  });

  it('migrateDb là hàm thuần, idempotent', () => {
    const first = migrateDb(oldDb());
    const second = migrateDb(JSON.parse(JSON.stringify(first.db)));
    expect(first.changed).toBe(true);
    expect(second.changed).toBe(false);
  });

  it('sau chuyển đổi, đăng ký mới tiếp tục từ mã lớn nhất; tài khoản cũ đăng nhập lại và vẫn ở lớp cũ', async () => {
    await base();
    const s1 = (await reg('hs.mot', { joinCode: '' })).user; await api.logout();
    // mô phỏng dữ liệu tạo bởi bản cũ: xóa trường mới của hs.mot
    const db = JSON.parse(store.get(DB_KEY)!);
    db.schema = 1;
    for (const x of db.users) { delete x.studentCode; delete x.classHistory; }
    delete db.counters;
    store.set(DB_KEY, JSON.stringify(db));
    api = new LocalApi(store);
    const me = await api.login('hs.mot', 'matkhau1');
    expect(me.studentCode).toBe(s1.studentCode);
    await api.logout();
    expect((await reg('hs.hai')).user.studentCode).toBe('TM.HS.002');
  });
});

describe('Sao lưu và phục hồi (quản trị viên)', () => {
  beforeEach(base);

  it('chỉ quản trị viên sao lưu; phục hồi giữ bộ đếm lớn nhất để không tái sử dụng mã', async () => {
    await reg('hs.a');
    await expect(api.exportBackup()).rejects.toThrow(/quyền/);
    await api.login('quantri', 'matkhau1');
    const backup = await api.exportBackup();
    expect(JSON.parse(backup).data.sessions).toEqual([]);
    await api.logout();
    await reg('hs.b'); // TM.HS.002 – sau thời điểm sao lưu
    await api.login('quantri', 'matkhau1');
    const r = await api.restoreBackup(backup);
    expect(store.get(r.savedCurrentAs)).toContain('hs.b'); // bản hiện tại được giữ trước khi phục hồi
    expect((await api.getSystemInfo()).lastStudentCode).toBe('TM.HS.002');
    await api.logout();
    expect((await reg('hs.c')).user.studentCode).toBe('TM.HS.003'); // không cấp lại TM.HS.002
  });
});
