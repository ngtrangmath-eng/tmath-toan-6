// GasApi (website ↔ máy chủ Apps Script) chạy với đúng mã máy chủ tmath-gas/core và học liệu thật.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe as baseDescribe, expect, it } from 'vitest';
import { GasApi, type SimpleStore } from '../../src/data/gas';
import { memoryCache } from '../../src/data/remote/cache';
import { figureOf } from '../../src/content/registry';
import { getSyncState } from '../../src/data/sync-status';
import { fakeServer, type FakeServer } from './gas-server';

// Cần tmath-gas và TMath-Data bên cạnh (thư mục dự án đầy đủ); kho mã chỉ có website thì bỏ qua.
const describe = baseDescribe.skipIf(!existsSync(resolve(__dirname, '../../../tmath-gas/core/server.js')) || !existsSync(resolve(__dirname, '../../../TMath-Data/content')));

function memStore(): SimpleStore {
  const m = new Map<string, string>();
  return { get: (k) => m.get(k) ?? null, set: (k, v) => { m.set(k, v); }, remove: (k) => { m.delete(k); } };
}

/** Một thiết bị (trình duyệt) nối với máy chủ chung. */
const device = (srv: FakeServer) => new GasApi('https://script.google.com/macros/s/thu/exec', srv.transport, memoryCache(), memStore(), false);

async function student(srv: FakeServer, username: string, extra: { joinCode?: string } = {}) {
  const api = device(srv);
  const r = await api.register({ username, password: 'matkhau-' + username, displayName: 'HS ' + username, guardianConsent: true, grade: 6, ...extra });
  return { api, ...r };
}

describe('GasApi – tài khoản', () => {
  it('đăng ký, đăng nhập trên thiết bị khác; mật khẩu không gửi lên máy chủ', async () => {
    const srv = fakeServer();
    const { api, user, recoveryCode } = await student(srv, 'an.nguyen');
    expect(user.studentCode).toBe('TM.HS.001');
    expect(recoveryCode).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    expect(await api.getSession()).toMatchObject({ username: 'an.nguyen' });
    const all = [...srv.files.values()].join('');
    expect(all).not.toContain('matkhau-an.nguyen');
    const other = device(srv);
    await expect(other.login('an.nguyen', 'sai')).rejects.toMatchObject({ code: 'unauthenticated' });
    expect((await other.login('an.nguyen', 'matkhau-an.nguyen')).id).toBe(user.id);
  });

  it('đổi mật khẩu: phiên trên thiết bị khác hết hiệu lực; khôi phục bằng mã khôi phục', async () => {
    const srv = fakeServer();
    const { api: a, recoveryCode } = await student(srv, 'doi.mk');
    const b = device(srv);
    await b.login('doi.mk', 'matkhau-doi.mk');
    await a.changePassword('matkhau-doi.mk', 'moi-123456');
    expect(await b.getSession()).toBeNull();
    const c = device(srv);
    const r = await c.recoverAccount({ username: 'doi.mk', recoveryCode: recoveryCode.toLowerCase(), newPassword: 'khoiphuc-1' });
    expect(r.recoveryCode).not.toBe(recoveryCode);
    await expect(device(srv).login('doi.mk', 'khoiphuc-1')).resolves.toMatchObject({ username: 'doi.mk' });
  });
});

describe('GasApi – học liệu', () => {
  it('tải học liệu schema 3; câu luyện tập có đáp án để chấm ngay; hình TikZ sẵn sàng', async () => {
    const srv = fakeServer();
    const api = device(srv);
    const cur = await api.getCurriculum();
    expect(cur.lessons).toHaveLength(26);
    expect(cur.lessons[0].parts.length).toBeGreaterThan(0);
    const qs = await api.listQuestions();
    expect(qs.length).toBeGreaterThan(50);
    expect(qs.every((q) => q.status === 'published')).toBe(true);
    expect(qs.find((q) => q.id === 't6-c1-on-tap-c1')?.answer).toBe(0);
    expect(figureOf('t6-c1-b1-h1')?.engine).toBe('tikzjax');
    // Lần mở sau: học liệu chưa đổi → chỉ hỏi phiên bản.
    srv.calls.length = 0;
    await device(srv).getCurriculum();
    expect(srv.calls.filter((c) => c === 'getContent').length).toBe(1); // thiết bị mới (bộ nhớ trống)
  });

  it('đề chính thức: website không bao giờ nhận đáp án', async () => {
    const srv = fakeServer();
    const list = srv.read<{ id: string; mode: string }[]>('content/assessments.json');
    const gk = list.find((a) => a.id === 'gk1-a')!;
    list.push({ ...gk, id: 'gk1-ct', mode: 'chinh-thuc' });
    srv.files.set('content/assessments.json', JSON.stringify(list));
    const { api } = await student(srv, 'thi.that');
    const qs = await api.listQuestions();
    const exam = (gk as unknown as { questionIds: string[] }).questionIds;
    expect(qs.filter((q) => exam.includes(q.id)).every((q) => q.answer === undefined && q.solution === undefined)).toBe(true);
    const { questions } = await api.startAssessment('gk1-ct');
    expect(JSON.stringify(questions)).not.toMatch(/"(answer|solution|hints)"/);
  });
});

describe('GasApi – dữ liệu học tập', () => {
  it('đăng nhập trên 2 thiết bị thấy cùng tiến độ, mục tiêu, nhật ký', async () => {
    const srv = fakeServer();
    const { api: phone } = await student(srv, 'hai.may');
    await phone.saveMyProgress('t6-c1-b1', { viewedSections: ['muc-tieu', 'trong-tam', 'vi-du', 'tong-ket'], selfRating: 'da-hieu' });
    await phone.saveGoal({ text: 'Học xong Chương I', dueDate: '2026-11-09' });
    await phone.saveJournal({ learned: 'Viết tập hợp hai cách', confidence: 'da-hieu' });
    expect(getSyncState()).toBe('saving');
    await phone.flush();
    expect(getSyncState()).toBe('saved');
    const pc = device(srv);
    await pc.login('hai.may', 'matkhau-hai.may');
    expect((await pc.getMyProgress('t6-c1-b1'))?.status).toBe('completed');
    expect((await pc.listMyGoals()).map((g) => g.text)).toEqual(['Học xong Chương I']);
    expect((await pc.listMyJournals())[0].learned).toBe('Viết tập hợp hai cách');
  });

  it('mất mạng: vẫn ghi trên máy, có mạng lại thì gửi; gửi lặp không tạo bản trùng', async () => {
    const srv = fakeServer();
    const { api, user } = await student(srv, 'mat.mang');
    await api.listMyGoals();
    srv.online.value = false;
    const g = await api.saveGoal({ text: 'Ôn lũy thừa', dueDate: '2026-11-10' });
    await api.saveMyProgress('t6-c1-b6', { viewedSections: ['muc-tieu'] });
    await api.flush();
    expect(getSyncState()).toBe('offline');
    expect((await api.listMyGoals()).map((x) => x.id)).toEqual([g.id]);
    srv.online.value = true;
    await api.flush();
    await api.flush();
    const file = srv.read<{ goals: { id: string }[]; progress: Record<string, unknown> }>(`students/${user.id}.json`);
    expect(file.goals.map((x) => x.id)).toEqual([g.id]);
    expect(Object.keys(file.progress)).toEqual(['t6-c1-b6']);
  });

  it('làm đề: máy chủ chấm; xem lại có lời giải; luyện tập được máy chủ chấm lại', async () => {
    const srv = fakeServer();
    const { api } = await student(srv, 'lam.de');
    const keys = srv.read<Record<string, { answer: unknown }>>('private/answer-keys.json');
    const { attempt, questions } = await api.startAssessment('gk1-a');
    const responses = Object.fromEntries(questions.map((q) => [q.id, keys[q.id].answer as never]));
    const done = await api.submitAssessment(attempt.id, responses);
    expect(done.status).toBe('submitted');
    expect(done.score).toBeGreaterThan(0);
    const review = await api.getAttemptReview(attempt.id);
    expect(review.questions.every((q) => Array.isArray(q.solution))).toBe(true);
    const p = await api.savePracticeAttempt({ activityId: 'luyen-chuong-1', title: 'Luyện', questionIds: ['t6-c1-on-tap-c1'], startedAt: new Date().toISOString(),
      answers: [{ questionId: 't6-c1-on-tap-c1', version: 1, response: 0, correct: false, earned: 0, max: 1, usedHints: 0 }] });
    expect(p.answers[0].correct).toBe(true);
    expect((await api.listMyAttempts()).length).toBe(2);
  });

  it('trò chơi: máy chủ tạo màn, chấm từng câu; hồ sơ có lượt chơi', async () => {
    const srv = fakeServer();
    const { api, user } = await student(srv, 'choi.game');
    const run = await api.startGameRun({ gameId: 'thap-thu-thach', grade: 6, lessonIds: ['t6-c1-b6'], level: 'co-ban' });
    expect(JSON.stringify(run.items)).not.toMatch(/"(answer|explanation|hint)"/);
    const full = srv.read<{ gameRuns: { items: { id: string; slot: number; answer: unknown }[] }[] }>(`students/${user.id}.json`).gameRuns[0];
    const first = full.items.find((x) => x.slot === 0)!;
    const fb = await api.answerGameItem(run.id, first.id, first.answer as number);
    expect(fb.correct).toBe(true);
    const end = await api.finishGameRun(run.id, { abandon: true });
    expect(end.outcome).toBe('chua-hoan-thanh');
    expect((await api.getStudentData()).gameRuns).toHaveLength(1);
  });
});
