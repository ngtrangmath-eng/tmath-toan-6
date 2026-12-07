import { beforeEach, describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
import { handleSchoolRequest, type SchoolEnvironment } from '../../server/school-api';
import { LocalApi, memoryStore } from '../../src/data/local';
import { encodeSchoolState, loadSchoolState, saveSchoolState, type D1Result, type D1Statement, type SchoolDatabase } from '../../server/school-store';
const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite') as typeof import('node:sqlite');

class Database implements SchoolDatabase {
  sqlite = new DatabaseSync(':memory:');
  constructor() {
    for (const file of readdirSync(new URL('../../drizzle', import.meta.url)).filter(f => f.endsWith('.sql')).sort()) this.sqlite.exec(readFileSync(new URL(`../../drizzle/${file}`, import.meta.url), 'utf8'));
  }
  prepare(sql: string): D1Statement {
    const execute = (values: unknown[]): D1Result => {
      const args = values as (string | number | null)[], stmt = this.sqlite.prepare(sql);
      if (/^\s*SELECT|\bRETURNING\b/i.test(sql)) {
        const results = stmt.all(...args) as Record<string, unknown>[];
        return { results, success: true, meta: { changes: /RETURNING/i.test(sql) ? Number((this.sqlite.prepare('SELECT changes() AS n').get() as { n: number }).n) : 0 } };
      }
      const r = stmt.run(...args);
      return { results: [], success: true, meta: { changes: Number(r.changes) } };
    };
    const statement = (values: unknown[]): D1Statement & { execute(): D1Result } => ({ bind: (...v) => statement(v), run: async () => execute(values), all: async () => execute(values), first: async <T>() => (execute(values).results[0] as T) ?? null, execute: () => execute(values) });
    return statement([]);
  }
  async batch(statements: D1Statement[]) {
    await Promise.resolve();
    this.sqlite.exec('BEGIN IMMEDIATE');
    try { const results = statements.map(s => (s as D1Statement & { execute(): D1Result }).execute()); this.sqlite.exec('COMMIT'); return results; }
    catch (error) { this.sqlite.exec('ROLLBACK'); throw error; }
  }
}
let database: Database, env: SchoolEnvironment;
class Browser {
  token = `g-${crypto.randomUUID()}`;
  constructor(readonly owner = false) {}
  async call(method: string, ...args: unknown[]) {
    const request = new Request('https://school.example/api/school', { method: 'POST', headers: { Origin: 'https://ngtrangmath-eng.github.io', 'Content-Type': 'application/json', Authorization: `Bearer ${this.token}`, 'CF-Connecting-IP': '192.0.2.1', ...(this.owner ? { 'oai-authenticated-user-email': 'owner@example.test' } : {}) }, body: JSON.stringify({ method, args }) });
    const response = (await handleSchoolRequest(request, env))!;
    const body = await response.json();
    if (body.token) this.token = body.token;
    return { status: response.status, ...body };
  }
}
beforeEach(() => { database = new Database(); env = { TMATH_AI_DB: database, TMATH_OWNER_EMAIL: 'owner@example.test', TMATH_ALLOWED_ORIGINS: 'https://ngtrangmath-eng.github.io' }; });
const adminInput = { username: 'admin', password: 'matkhau1', displayName: 'Quản trị' };

describe('Máy chủ tài khoản dùng chung với SQLite thật', () => {
  it('chấm đáp số có kèm bài làm, lưu cả cách làm và đọc lại được trên thiết bị khác', async () => {
    const student = new Browser();
    await student.call('register', { username: 'inline.student', displayName: 'An', password: 'password1', guardianConsent: true });
    const response = { work: '125 - 78 = 47, lấy dấu âm.', final: '-47' };
    const saved = await student.call('savePracticeAttempt', { activityId: 'on-gk1-2026-cd1', title: 'Ôn tập giữa kì I', questionIds: ['on-gk1-2026-cd1-c1'], answers: [{ questionId: 'on-gk1-2026-cd1-c1', version: 1, response, usedHints: 0, correct: false, earned: 0, max: 1 }], startedAt: new Date().toISOString() });
    expect(saved.status).toBe(200); expect(saved.data.score).toBe(1);
    const anotherDevice = new Browser();
    await anotherDevice.call('login', 'inline.student', 'password1');
    const attempts = await anotherDevice.call('listMyAttempts');
    expect(attempts.data[0].answers[0].response).toEqual(response);
    expect(attempts.data[0].answers[0].correct).toBe(true);
  });
  it('mã lớp cố định nhận cả chữ hoa và chữ thường; học sinh tự do và cũ đều thuộc quản lý của admin', async () => {
    const admin = new Browser(true); await admin.call('setupFirstAdmin', adminInput);
    env.TMATH_ENROLLMENT_CLASS = JSON.stringify({ id: 'c-trang-01', ownerUsername: 'admin', name: 'Lớp Toán của Cô Trang', schoolYear: '2026–2027', joinCode: 'msTrang01' });
    const student = new Browser();
    const joined = await student.call('register', { username: 'in.class', displayName: 'Trong lớp', password: 'matkhau1', guardianConsent: true, joinCode: '  MSTRANG01  ' });
    expect(joined.status).toBe(200); expect(joined.data.user.classId).toBe('c-trang-01');
    const free = new Browser();
    const independent = await free.call('register', { username: 'free.student', displayName: 'Tự học', password: 'matkhau1', guardianConsent: true });
    expect(independent.status).toBe(200); expect(independent.data.user.classId).toBeNull();
    await free.call('saveMyProgress', 't6-c1-b1', { lastSection: 'vi-du' });
    expect((await free.call('joinClass', 'msTrang01')).status).toBe(200);
    expect((await free.call('getMyProgress', 't6-c1-b1')).data.lastSection).toBe('vi-du');
    const oldStore = memoryStore(), old = new LocalApi(oldStore);
    await old.register({ username: 'old.free', displayName: 'Học sinh cũ', password: 'old-password', guardianConsent: true });
    const account = JSON.parse(oldStore.get('tmath.v1.db')!).users[0];
    expect((await new Browser().call('importLegacyStudents', [account])).data.imported).toBe(1);
    expect((await new Browser().call('login', 'old.free', 'old-password')).status).toBe(200);
    const users = (await admin.call('listUsers')).data;
    expect(users.filter((u: { role: string }) => u.role === 'student')).toHaveLength(3);
    expect(users.find((u: { username: string }) => u.username === 'old.free').classId).toBeNull();
    const classes = (await admin.call('listClasses')).data;
    expect(classes).toHaveLength(1); expect(classes[0]).toMatchObject({ joinCode: 'msTrang01', joinCodePermanent: true });
    expect((await admin.call('listClasses')).data).toHaveLength(1);
    const invalid = await new Browser().call('register', { username: 'bad.code', displayName: 'Sai mã', password: 'matkhau1', guardianConsent: true, joinCode: 'wrong-code' });
    expect(invalid.status).toBe(404); expect((await admin.call('listUsers')).data).toHaveLength(4);
    await admin.call('regenerateJoinCode', 'c-trang-01', 14);
    const changed = (await admin.call('listClasses')).data[0];
    expect(changed.joinCodePermanent).toBe(false); expect(changed.joinCode).not.toBe('msTrang01');
    expect((await admin.call('listClasses')).data[0].joinCode).toBe(changed.joinCode);
  });
  it('không cho khách khởi tạo quản trị, gọi phương thức riêng hoặc đọc danh sách người dùng', async () => {
    const guest = new Browser();
    expect((await guest.call('setupFirstAdmin', adminInput)).status).toBe(403);
    expect((await guest.call('persist')).status).toBe(400);
    expect((await guest.call('listUsers')).status).toBe(401);
    const owner = new Browser(true);
    expect((await owner.call('setupFirstAdmin', adminInput)).status).toBe(200);
    const other = new Browser(true);
    expect((await other.call('setupFirstAdmin', adminInput)).status).toBe(400);
  });
  it('giữ tiến độ từ hai thiết bị, phân quyền theo lớp và vô hiệu phiên khi khóa tài khoản', async () => {
    const admin = new Browser(true); await admin.call('setupFirstAdmin', adminInput);
    const teacher = (await admin.call('createTeacher', { username: 'teacher', password: 'matkhau1', displayName: 'Cô Trang' })).data;
    const t1 = new Browser(); await t1.call('login', 'teacher', 'matkhau1');
    const cls = (await t1.call('createClass', { name: '6A1', schoolYear: '2026–2027', validDays: 14 })).data;
    const student = new Browser(); const registered = await student.call('register', { username: 'student', password: 'matkhau1', displayName: 'An', guardianConsent: true, joinCode: cls.joinCode });
    expect(registered.status).toBe(200);
    const secondDevice = new Browser(); expect((await secondDevice.call('login', 'student', 'matkhau1')).status).toBe(200);
    expect((await student.call('saveMyProgress', 't6-c1-b1', { lastSection: 'vi-du', viewedSections: ['muc-tieu', 'trong-tam', 'vi-du'] })).status).toBe(200);
    const reopened = await secondDevice.call('getMyProgress', 't6-c1-b1'); expect(reopened.data.lastSection).toBe('vi-du');
    expect((await student.call('listUsers')).status).toBe(403);
    const roster = await t1.call('listStudents', cls.id); expect(roster.data[0].id).toBe(registered.data.user.id);
    const report = await t1.call('getStudentData', registered.data.user.id); expect(report.data.progress[0].lastSection).toBe('vi-du');
    expect(JSON.stringify(roster.data)).not.toContain('passwordHash'); expect(JSON.stringify(report.data)).not.toContain('salt');
    expect((await admin.call('setUserStatus', registered.data.user.id, 'locked')).status).toBe(200);
    expect((await secondDevice.call('getMyProgress', 't6-c1-b1')).data).toBeNull();
    expect((await secondDevice.call('getStudentData')).status).toBe(401);
    expect(teacher.role).toBe('teacher');
  });
  it('không mất tài khoản hoặc cấp trùng mã khi đăng ký đồng thời', async () => {
    const owner = new Browser(true); await owner.call('setupFirstAdmin', adminInput);
    const browsers = Array.from({ length: 4 }, () => new Browser());
    const responses = await Promise.all(browsers.map((browser, i) => browser.call('register', { username: `parallel.${i}`, password: 'matkhau1', displayName: `HS ${i}`, guardianConsent: true })));
    expect(responses.map(r => r.status)).toEqual([200, 200, 200, 200]);
    expect(new Set(responses.map(r => r.data.user.studentCode)).size).toBe(4);
    expect((await owner.call('listUsers')).data).toHaveLength(5);
  });
  it('không cho học sinh giả mạo chủ sở hữu bản ghi tiến độ', async () => {
    const student = new Browser(); await student.call('register', { username: 'student', password: 'matkhau1', displayName: 'An', guardianConsent: true });
    const response = await student.call('saveMyProgress', 't6-c1-b1', { userId: 'victim', lessonId: 'other', status: 'completed', completedAt: '2000-01-01', studyDates: ['2000-01-01'], lastSection: 'vi-du' });
    expect(response.status).toBe(200); expect(response.data.userId).not.toBe('victim'); expect(response.data.lessonId).toBe('t6-c1-b1'); expect(response.data.status).toBe('in_progress'); expect(response.data.studyDates).not.toContain('2000-01-01');
  });
  it('tài khoản tạm bắt buộc đổi mật khẩu, sau đó dùng được từ thiết bị mới', async () => {
    const admin = new Browser(true); await admin.call('setupFirstAdmin', adminInput);
    const created = await admin.call('createManagedUser', { username: 'gv.moi', password: 'matkhau1', displayName: 'Giáo viên', role: 'teacher' }); expect(created.status).toBe(200);
    const teacher = new Browser(); const login = await teacher.call('login', 'gv.moi', 'matkhau1'); expect(login.data.mustChangePassword).toBe(true);
    expect((await teacher.call('listClasses')).status).toBe(403);
    expect((await teacher.call('changePassword', 'matkhau1', 'matkhau2')).status).toBe(200);
    expect((await teacher.call('listClasses')).status).toBe(200);
    const another = new Browser(); expect((await another.call('login', 'gv.moi', 'matkhau2')).status).toBe(200);
  });
  it('không nhận Origin ngoài danh sách và không rò rỉ chi tiết lỗi cơ sở dữ liệu', async () => {
    const response = await handleSchoolRequest(new Request('https://school.example/api/school', { method: 'OPTIONS', headers: { Origin: 'https://attacker.example' } }), env);
    expect(response!.status).toBe(403); expect(response!.headers.get('Access-Control-Allow-Origin')).toBeNull();
    const missing = await handleSchoolRequest(new Request('https://school.example/api/school', { method: 'POST' }), {}); expect(missing!.status).toBe(503);
  });
  it('khách chơi tiếp được qua nhiều yêu cầu nhưng khách khác không mở được lượt chơi', async () => {
    const guest = new Browser();
    const started = await guest.call('startGameRun', { gameId: 'me-cung', grade: 6, lessonIds: ['t6-c1-b6'], level: 'co-ban' });
    expect(started.status).toBe(200);
    const reopened = await guest.call('getGameRun', started.data.id);
    expect(reopened.status).toBe(200); expect(reopened.data.id).toBe(started.data.id);
    expect((await new Browser().call('getGameRun', started.data.id)).status).toBe(404);
  });
  it('nhập tài khoản cũ giữ mật khẩu, tiến độ và lớp; quản trị cũ không tự nhận quyền quản trị chung', async () => {
    const local = new LocalApi(memoryStore());
    await local.setupFirstAdmin({ username: 'old.admin', password: 'matkhau1', displayName: 'Cô Trang' });
    const cls = await local.createClass({ name: 'Lớp cũ', schoolYear: '2026–2027', validDays: 14 });
    await local.register({ username: 'old.student', password: 'matkhau1', displayName: 'An', guardianConsent: true, joinCode: cls.joinCode });
    await local.saveMyProgress('t6-c1-b1', { lastSection: 'vi-du', viewedSections: ['muc-tieu', 'trong-tam', 'vi-du'] });
    await local.login('old.admin', 'matkhau1'); const backup = await local.exportBackup();
    const admin = new Browser(true); await admin.call('setupFirstAdmin', adminInput);
    const newer = new Browser(); await newer.call('register', { username: 'new.student', password: 'matkhau1', displayName: 'Bình', guardianConsent: true });
    const preview = await admin.call('previewLegacyImport', backup);
    expect(preview.data).toMatchObject({ users: 2, students: 1, teachers: 1, classes: 1, recoded: 1, conflicts: [] });
    expect((await admin.call('listUsers')).data).toHaveLength(2);
    expect((await admin.call('importLegacyData', backup)).status).toBe(200);
    const oldStudent = new Browser(); expect((await oldStudent.call('login', 'old.student', 'matkhau1')).status).toBe(200);
    expect((await oldStudent.call('getMyProgress', 't6-c1-b1')).data.lastSection).toBe('vi-du');
    const users = (await admin.call('listUsers')).data;
    expect(users.find((u: { username: string }) => u.username === 'old.admin').role).toBe('teacher');
    expect(new Set(users.filter((u: { role: string }) => u.role === 'student').map((u: { studentCode: string }) => u.studentCode)).size).toBe(2);
    const duplicate = await admin.call('previewLegacyImport', backup); expect(duplicate.data.conflicts.length).toBeGreaterThan(0);
    expect((await admin.call('importLegacyData', backup)).status).toBe(400);
    expect((await oldStudent.call('previewLegacyImport', backup)).status).toBe(403);
  });
  it('khởi tạo quản trị từ cấu hình máy chủ, không lộ bản băm và yêu cầu đổi mật khẩu tạm', async () => {
    const local = new LocalApi(memoryStore()); await local.setupFirstAdmin(adminInput);
    const backup = JSON.parse(await local.exportBackup());
    env.TMATH_BOOTSTRAP_ACCOUNT = JSON.stringify({ ...backup.data.users[0], mustChangePassword: true });
    const browser = new Browser(); expect((await browser.call('needsSetup')).data).toBe(false);
    const login = await browser.call('login', 'admin', 'matkhau1'); expect(login.status).toBe(200); expect(login.data.mustChangePassword).toBe(true);
    expect(JSON.stringify(login)).not.toContain('passwordHash');
    expect((await browser.call('listUsers')).status).toBe(403);
    expect((await browser.call('changePassword', 'matkhau1', 'matkhau2')).status).toBe(200);
    expect((await browser.call('listUsers')).status).toBe(200);
  });
});

describe('Ghi đồng thời và phân mảnh trạng thái', () => {
  it('xung đột không ghi đè dữ liệu đã lưu; có thể đọc, cập nhật và xóa nhiều phân mảnh', async () => {
    const a = await loadSchoolState(database), b = await loadSchoolState(database);
    const state = { users: Array.from({ length: 200 }, (_, i) => ({ id: i, text: 'Tiếng Việt '.repeat(200) })) };
    expect(encodeSchoolState(state).size).toBeGreaterThan(3);
    expect(await saveSchoolState(database, a, state)).toBe(true);
    expect(await saveSchoolState(database, b, { users: [] })).toBe(false);
    const saved = await loadSchoolState(database); expect(saved.state).toEqual(state);
    expect(await saveSchoolState(database, saved, { users: [], schema: 2 })).toBe(true);
    expect((await loadSchoolState(database)).state).toEqual({ users: [], schema: 2 });
  });
});

describe('Tài khoản cũ từ trình duyệt', () => {
  async function legacy(username: string) {
    const store = memoryStore(), old = new LocalApi(store);
    await old.register({ username, displayName: 'Học sinh cũ', password: 'matkhau1', guardianConsent: true });
    return JSON.parse(store.get('tmath.v1.db')!).users[0];
  }
  it('chuyển từ hai máy, giữ mật khẩu và không nhân bản khi mở lại', async () => {
    const owner = new Browser(true); await owner.call('setupFirstAdmin', adminInput);
    const a = await legacy('may.mot'), b = await legacy('may.hai');
    expect(a.studentCode).toBe(b.studentCode);
    expect((await new Browser().call('importLegacyStudents', [a, b])).data).toEqual({ imported: 2, already: 0, conflicts: [] });
    const users = (await owner.call('listUsers')).data;
    expect(users.filter((u: { role: string }) => u.role === 'student')).toHaveLength(2);
    expect(new Set(users.map((u: { studentCode: string }) => u.studentCode)).size).toBe(3);
    expect((await new Browser().call('login', 'may.mot', 'matkhau1')).status).toBe(200);
    const repeat = await new Browser().call('importLegacyStudents', [a, b]);
    expect(repeat.data).toEqual({ imported: 0, already: 2, conflicts: [] });
    expect((await owner.call('listUsers')).data).toHaveLength(3);
    expect(JSON.stringify(users)).not.toMatch(/passwordHash|recoveryHash|salt/);
  });
  it('không nhận quyền quản trị hoặc ghi đè tài khoản có cùng tên', async () => {
    const owner = new Browser(true); await owner.call('setupFirstAdmin', adminInput);
    const a = await legacy('admin');
    const guest = new Browser();
    expect((await guest.call('importLegacyStudents', [{ ...a, role: 'admin' }])).status).toBe(400);
    expect((await guest.call('importLegacyStudents', [a])).data.conflicts).toEqual(['admin']);
    expect((await owner.call('listUsers')).data).toHaveLength(1);
    expect((await guest.call('listUsers')).status).toBe(401);
  });
  it('giữ tài khoản quản trị đã có mật khẩu riêng khi chuyển máy chủ', async () => {
    const old = new LocalApi(memoryStore()); await old.setupFirstAdmin(adminInput);
    const account = JSON.parse(await old.exportBackup()).data.users[0];
    env.TMATH_BOOTSTRAP_ACCOUNT = JSON.stringify({ ...account, mustChangePassword: false });
    const browser = new Browser(); expect((await browser.call('login', 'admin', 'matkhau1')).status).toBe(200);
    expect((await browser.call('listUsers')).data[0].id).toBe(account.id);
  });
});
