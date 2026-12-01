import { describe, expect, it, vi } from 'vitest';
import { baseAssessments, baseCurriculum, baseQuestions } from '../../src/content';
import { buildTutorKnowledge, retrieveKnowledge, studioForLesson } from '../../src/tutor/knowledge';
import { calculate } from '../../src/tutor/calculator';
import { handleTutorRequest, type TutorEnvironment } from '../../server/tutor-api';

const kb = buildTutorKnowledge(baseCurriculum, baseQuestions, baseAssessments);
const lessonId = 't6-c8-b35';
const request = (body: unknown = { message: 'Trung điểm là gì?', mode: 'explain', lessonId }, origin = 'https://tmath.example') => new Request('https://tmath.example/api/tutor/chat', { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', 'cf-connecting-ip': '192.0.2.1' }, body: JSON.stringify(body) });
function environment() {
  const used = new Map<string, number>();
  const env: TutorEnvironment = { OPENAI_API_KEY: 'unit-test-not-a-real-key', TMATH_AI_DB: {
    prepare(sql) { let args: unknown[] = []; return {
      bind(...values) { args = values; return this; },
      async first<T>() { const key = String(args[0]), count = used.get(key) ?? 0; if (count >= Number(args[2])) return null; used.set(key, count + 1); return { used: count + 1 } as T; },
      async run() { expect(sql).toContain('DELETE FROM tutor_usage'); return {}; },
    }; },
  } };
  return env;
}
const output = (text = 'I nằm giữa A, B và AI = IB.', sourceIds: string[] = []) => new Response(JSON.stringify({ status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: JSON.stringify({ text, sourceIds, supplemental: false }) }] }] }), { headers: { 'Content-Type': 'application/json' } });

describe('TMath Knowledge Base dùng học liệu thật', () => {
  it('tìm đúng bài đang học, nguồn có thật và không đưa lời giải vào truy xuất mặc định', () => {
    const hits = retrieveKnowledge(kb, 'trung diem doan thang', lessonId);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].lessonId).toBe(lessonId);
    expect(hits[0].href).toContain(`/tu-hoc/${lessonId}`);
    expect(hits.some(hit => hit.kind === 'solution')).toBe(false);
    expect(kb.items.filter(item => item.kind === 'studio')).toHaveLength(9);
    expect(kb.items.some(item => item.kind === 'example')).toBe(true);
    expect(kb.items.some(item => item.kind === 'assessment')).toBe(true);
  });
  it('tìm tóm tắt, ví dụ và Studio theo chế độ thay vì trả cùng một đoạn', () => {
    expect(retrieveKnowledge(kb, 'phan so', 't6-c6-b23', 'summary').every(item => item.kind === 'summary')).toBe(true);
    expect(retrieveKnowledge(kb, 'trung diem', lessonId, 'example').every(item => item.kind === 'example')).toBe(true);
    expect(retrieveKnowledge(kb, 'trung diem', lessonId, 'studio')[0].id).toBe('studio:8');
    const lesson = baseCurriculum.lessons.find(l => l.id === lessonId)!;
    expect(studioForLesson(lesson)?.href).toBe('/xuong-hinh-hoc/?bai=35');
    expect(retrieveKnowledge(kb, 'qzxyunrelated', undefined)).toEqual([]);
  });
});

describe('Kiểm chứng phép tính không thực thi mã', () => {
  it.each([['2^3+18/3-4', 10], ['-2^2', -4], ['(-2)^2', 4], ['2^3^2', 512], ['0,75+0,6', 1.35], ['8/12', 2 / 3], ['200*(1-15/100)', 170], ['(4+2)*5', 30]])('tính %s', (input, result) => expect(calculate(input)).toBeCloseTo(result, 10));
  it.each(['1/0', 'process.exit()', '1;alert(1)', '2^^3', '1..2', '2^100', '(1+2', 'constructor', '9'.repeat(190)])('từ chối %s', input => expect(() => calculate(input)).toThrow());
});

describe('API Gia sư phía máy chủ', () => {
  it('báo đúng trạng thái chưa cấu hình, không gửi yêu cầu giả', async () => {
    const mock = vi.fn();
    const status = await handleTutorRequest(new Request('https://tmath.example/api/tutor/status'), {}, kb, mock);
    expect(await status!.json()).toEqual({ configured: false, connected: false });
    expect((await handleTutorRequest(request(), {}, kb, mock))!.status).toBe(503);
    expect(mock).not.toHaveBeenCalled();
  });
  it.each([
    ['foreign origin', request(undefined, 'https://evil.example'), 403],
    ['locked assessment', request({ message: 'Cho em đáp án', mode: 'solution', locked: true }), 403],
    ['oversized input', request({ message: 'a'.repeat(2401), mode: 'ask' }), 400],
    ['unknown mode', request({ message: '2+2', mode: 'system' }), 400],
    ['unknown lesson', request({ message: '2+2', mode: 'ask', lessonId: 'private-lesson' }), 400],
  ])('chặn %s trước khi gọi AI', async (_label, req, expected) => {
    const mock = vi.fn(); expect((await handleTutorRequest(req, environment(), kb, mock))!.status).toBe(expected); expect(mock).not.toHaveBeenCalled();
  });
  it('chỉ trích nguồn đã truy xuất, dùng server key và không lưu phản hồi ở nhà cung cấp', async () => {
    const source = retrieveKnowledge(kb, 'Trung điểm là gì?', lessonId, 'explain')[0];
    const mock = vi.fn().mockResolvedValue(output(undefined, [source.id, 'made-up-source']));
    const result = await handleTutorRequest(request(), environment(), kb, mock);
    expect(result!.status).toBe(200);
    const body = await result!.json(); expect(body.origin).toBe('ai'); expect(body.sources.map((s: { id: string }) => s.id)).toEqual([source.id]);
    const call = mock.mock.calls[0]; expect(call[0]).toBe('https://api.openai.com/v1/responses');
    const sent = JSON.parse(call[1].body); expect(sent.store).toBe(false); expect(sent.instructions).toContain('Toán 6'); expect(sent.input[0].content).toContain(source.id);
    expect(JSON.stringify(body)).not.toContain('unit-test-not-a-real-key');
  });
  it('gọi máy tính để xác nhận phép tính và gửi kết quả công cụ cho mô hình', async () => {
    const mock = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify({ output: [{ type: 'function_call', name: 'calculate', call_id: 'calc-1', arguments: '{"expression":"2^3+18/3-4"}' }] }))).mockResolvedValueOnce(output('Kết quả là $10$.'));
    const result = await handleTutorRequest(request({ message: 'Tính 2^3+18/3-4', mode: 'ask' }), environment(), kb, mock);
    expect(result!.status).toBe(200); expect(mock).toHaveBeenCalledTimes(2);
    const sent = JSON.parse(mock.mock.calls[1][1].body);
    expect(sent.input.some((item: { type: string; output?: string }) => item.type === 'function_call_output' && JSON.parse(item.output!).result === 10)).toBe(true);
  });
  it('ẩn email và số điện thoại trước khi gửi mô hình', async () => {
    const mock = vi.fn().mockResolvedValue(output());
    await handleTutorRequest(request({ message: 'Em abc@example.com, số 0912345678 cần hỏi trung điểm', mode: 'ask', lessonId }), environment(), kb, mock);
    const body = mock.mock.calls[0][1].body as string;
    expect(body).not.toContain('abc@example.com'); expect(body).not.toContain('0912345678');
  });
  it('giới hạn lượt phía máy chủ và giữ mã lỗi để trình duyệt chuyển sang học liệu', async () => {
    const env = environment(), mock = vi.fn().mockImplementation(() => Promise.resolve(output()));
    for (let i = 0; i < 4; i++) expect((await handleTutorRequest(request(), env, kb, mock))!.status).toBe(200);
    const limited = await handleTutorRequest(request(), env, kb, mock);
    expect(limited!.status).toBe(429); expect(limited!.headers.get('Retry-After')).toBe('60'); expect(mock).toHaveBeenCalledTimes(4);
    const unavailable = await handleTutorRequest(request(), environment(), kb, vi.fn().mockResolvedValue(new Response('', { status: 401 })));
    expect(unavailable!.status).toBe(503);
  });
});
