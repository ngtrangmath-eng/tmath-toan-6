import { beforeEach, describe, expect, it } from 'vitest';
import { LocalApi, memoryStore, type KeyValueStore } from '../../src/data/local';
import { baseQuestions } from '../../src/content';

// Mỗi "thiết bị" dùng chung kho dữ liệu nhưng có phiên đăng nhập riêng được mô phỏng bằng đăng nhập lại.
let store: KeyValueStore;
let api: LocalApi;

async function setup() {
  store = memoryStore();
  api = new LocalApi(store);
  await api.setupFirstAdmin({ username: 'admin', password: 'matkhau1', displayName: 'Quản trị' });
  await api.createTeacher({ username: 'gv.trang', password: 'matkhau1', displayName: 'Cô Trang' });
  await api.createTeacher({ username: 'gv.khac', password: 'matkhau1', displayName: 'Thầy Khác' });
  await api.login('gv.trang', 'matkhau1');
  const cls = await api.createClass({ name: '6A1', schoolYear: '2026–2027', validDays: 7 });
  await api.login('gv.khac', 'matkhau1');
  const cls2 = await api.createClass({ name: '6A2', schoolYear: '2026–2027', validDays: 7 });
  await api.logout();
  const a = (await api.register({ username: 'hs.an', password: 'matkhau1', displayName: 'An', joinCode: cls.joinCode, guardianConsent: true })).user;
  await api.logout();
  const b = (await api.register({ username: 'hs.binh', password: 'matkhau1', displayName: 'Bình', joinCode: cls.joinCode.toLowerCase(), guardianConsent: true })).user;
  await api.logout();
  return { cls, cls2, a, b };
}

describe('LocalApi – tài khoản và phân quyền', () => {
  let ctx: Awaited<ReturnType<typeof setup>>;
  beforeEach(async () => { ctx = await setup(); });

  it('không cho khởi tạo quản trị lần hai, không cho đăng ký sai mã lớp', async () => {
    await expect(api.setupFirstAdmin({ username: 'x', password: 'matkhau1', displayName: 'X' })).rejects.toThrow();
    await expect(api.register({ username: 'hs.c', password: 'matkhau1', displayName: 'C', joinCode: 'SAIMA1', guardianConsent: true })).rejects.toThrow(/Mã lớp/);
  });

  it('học sinh không đăng ký trùng tên và không tự có quyền giáo viên', async () => {
    await expect(api.register({ username: 'hs.an', password: 'matkhau1', displayName: 'An 2', joinCode: ctx.cls.joinCode, guardianConsent: true })).rejects.toThrow(/đã có/);
    await api.login('hs.an', 'matkhau1');
    expect((await api.getSession())?.role).toBe('student');
    await expect(api.listClasses()).rejects.toThrow(/quyền/);
    await expect(api.saveQuestion({ ...baseQuestions[0] })).rejects.toThrow(/quyền/);
  });

  it('học sinh A không xem được dữ liệu của học sinh B', async () => {
    await api.login('hs.an', 'matkhau1');
    await expect(api.getStudentData(ctx.b.id)).rejects.toThrow(/quyền/);
    const mine = await api.getStudentData();
    expect(mine.user.id).toBe(ctx.a.id);
  });

  it('giáo viên chỉ xem học sinh lớp mình phụ trách', async () => {
    await api.login('gv.trang', 'matkhau1');
    expect((await api.getStudentData(ctx.a.id)).user.username).toBe('hs.an');
    await api.login('gv.khac', 'matkhau1');
    await expect(api.getStudentData(ctx.a.id)).rejects.toThrow(/quyền/);
    await expect(api.classReport(ctx.cls.id)).rejects.toThrow(/không do/);
    expect((await api.listClasses()).map((c) => c.name)).toEqual(['6A2']);
  });

  it('sai mật khẩu bị từ chối; khóa tài khoản thì không đăng nhập được', async () => {
    await expect(api.login('hs.an', 'saimatkhau')).rejects.toThrow();
    await api.login('gv.trang', 'matkhau1');
    await api.setUserStatus(ctx.a.id, 'locked');
    await expect(api.login('hs.an', 'matkhau1')).rejects.toThrow(/khóa/);
  });
});

describe('LocalApi – kiểm tra và lưu dữ liệu', () => {
  beforeEach(async () => { await setup(); });

  it('không trả đáp án khi đang làm, nộp lặp không tạo bản ghi mới', async () => {
    await api.login('hs.an', 'matkhau1');
    const { attempt, questions } = await api.startAssessment('gk1-a');
    expect(questions.length).toBeGreaterThan(5);
    for (const q of questions) {
      expect(q).not.toHaveProperty('answer');
      expect(q).not.toHaveProperty('solution');
    }
    await expect(api.getAttemptReview(attempt.id)).rejects.toThrow(/chưa nộp/);
    const first = questions.find((q) => q.type === 'single')!;
    const r1 = await api.submitAssessment(attempt.id, { [first.id]: 0 });
    const r2 = await api.submitAssessment(attempt.id, { [first.id]: 1 });
    expect(r2.submittedAt).toBe(r1.submittedAt);
    expect(r2.score).toBe(r1.score);
    expect((await api.listMyAttempts()).filter((x) => x.activityId === 'gk1-a')).toHaveLength(1);
  });

  it('bài làm dở được khôi phục khi mở lại', async () => {
    await api.login('hs.an', 'matkhau1');
    const s1 = await api.startAssessment('kttx-1-a');
    await api.saveAssessmentDraft(s1.attempt.id, { [s1.questions[0].id]: 'bài làm nháp' });
    const reopened = new LocalApi(store); // giống tải lại trang
    const s2 = await reopened.startAssessment('kttx-1-a');
    expect(s2.attempt.id).toBe(s1.attempt.id);
    expect(s2.attempt.answers[0].response).toBe('bài làm nháp');
  });

  it('sửa câu hỏi tạo phiên bản mới, kết quả cũ vẫn tham chiếu phiên bản đã làm', async () => {
    await api.login('hs.an', 'matkhau1');
    const q = baseQuestions.find((x) => x.type === 'single')!;
    const at = await api.savePracticeAttempt({ activityId: 'x', title: 'Luyện', questionIds: [q.id], answers: [{ questionId: q.id, version: 1, response: q.answer as number, correct: false, earned: 0, max: 1, usedHints: 0 }], startedAt: new Date().toISOString() });
    expect(at.answers[0].correct).toBe(true); // chấm lại, không tin giá trị gửi lên
    await api.login('gv.trang', 'matkhau1');
    const edited = await api.saveQuestion({ ...q, options: ['A', 'B', 'C', 'D'] });
    expect(edited.version).toBe(2);
    await api.login('hs.an', 'matkhau1');
    const review = await api.getAttemptReview(at.id);
    expect(review.questions[0].version).toBe(1);
    expect(review.questions[0].options).toEqual(q.options);
  });

  it('tiến độ chỉ hoàn thành khi đã xem các mục bắt buộc và tự đánh giá; mở rộng là tự chọn', async () => {
    await api.login('hs.an', 'matkhau1');
    let p = await api.saveMyProgress('t6-c1-b1', { viewedSections: ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'] });
    expect(p.status).toBe('in_progress');
    p = await api.saveMyProgress('t6-c1-b1', { selfRating: 'da-hieu' });
    expect(p.status).toBe('completed');
    expect(p.viewedSections).not.toContain('mo-rong');
  });

  it('dữ liệu minh họa tách biệt và xóa được', async () => {
    await api.login('gv.trang', 'matkhau1');
    const demo = await api.createDemoData();
    expect(demo.students).toHaveLength(3);
    await api.login(demo.students[0].username, demo.students[0].password);
    expect((await api.getSession())?.isDemo).toBe(true);
    await api.login('gv.trang', 'matkhau1');
    expect(await api.clearDemoData()).toBe(3);
    await expect(api.login(demo.students[0].username, demo.students[0].password)).rejects.toThrow();
    expect((await api.listClasses()).map((c) => c.name)).toEqual(['6A1']);
  });
});
