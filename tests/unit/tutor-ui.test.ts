// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { TutorPanel, type TutorContextValue } from '../../src/components/Tutor';
import { TutorText } from '../../src/components/TutorText';
import { buildTutorKnowledge } from '../../src/tutor/knowledge';
import type { Curriculum, Lesson, Question } from '../../src/domain/types';

const api = vi.hoisted(() => ({ getCurriculum: vi.fn(), listQuestions: vi.fn(), listAssessments: vi.fn(), sendTeacherMessage: vi.fn(), logTutorEvent: vi.fn() }));
vi.mock('../../src/data', () => ({ api }));
vi.mock('../../src/lib/mathjax', () => ({ typeset: () => () => {} }));
const lesson: Lesson = { id: 't6-c6-b23', kind: 'lesson', chapterId: 'chuong-6', number: 23, title: 'Mở rộng phân số. Phân số bằng nhau', kicker: '', chips: [], status: 'published', objectives: '', expansion: [], expansionEnabled: false, parts: [
  { kind: 'core', title: 'Kiến thức trọng tâm', blocks: [{ t: 'p', text: 'Phân số $a/b$ có mẫu số khác 0.' }, { t: 'math', tex: '\\frac{1}{2}=\\frac{2}{4}' }] },
  { kind: 'example', title: 'Ví dụ', blocks: [{ t: 'p', text: 'Chia chiếc bánh thành hai phần bằng nhau.' }] },
  { kind: 'summary', title: 'Tổng kết', blocks: [{ t: 'p', text: 'Mẫu số của phân số phải khác 0.' }] },
] };
const midpoint: Lesson = { ...lesson, id: 't6-c8-b35', chapterId: 'chuong-8', number: 35, title: 'Trung điểm của đoạn thẳng', parts: [{ kind: 'core', title: 'Trọng tâm', blocks: [{ t: 'p', text: 'I nằm giữa A và B, đồng thời AI = IB.' }] }] };
const cur: Curriculum = { subject: 'Toán', grade: 6, book: 'Kết nối tri thức', semesters: [], chapters: [{ id: 'chuong-6', roman: 'VI', short: 'Chương VI', title: 'Phân số', semesterId: 'hk2', lessonIds: [lesson.id] }, { id: 'chuong-8', roman: 'VIII', short: 'Chương VIII', title: 'Hình học', semesterId: 'hk2', lessonIds: [midpoint.id] }], lessons: [lesson, midpoint] };
const q: Question = { id: 'q-fraction', chapter: 6, lessonId: lesson.id, type: 'short', stem: [{ t: 'p', text: 'Một nửa viết thành phân số nào?' }], answer: '1/2', hints: ['Mẫu số là 2.', 'Tử số là 1.'], solution: [{ t: 'p', text: 'Lời giải: đáp số là $1/2$.' }], version: 1, status: 'published', gameEligible: true, difficulty: 'co-ban' };
let host: HTMLDivElement, root: Root;
let fetchMock: ReturnType<typeof vi.fn>;
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true); sessionStorage.clear();
  api.getCurriculum.mockReset().mockResolvedValue(cur); api.listQuestions.mockReset().mockResolvedValue([q]); api.listAssessments.mockReset().mockResolvedValue([]);
  api.sendTeacherMessage.mockReset().mockResolvedValue(undefined); api.logTutorEvent.mockReset().mockResolvedValue(undefined);
  fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ configured: false }), { headers: { 'Content-Type': 'application/json' } }));
  vi.stubGlobal('fetch', fetchMock);
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });
async function mount(ctx: TutorContextValue = { lesson }) {
  await act(async () => root.render(createElement(MemoryRouter, { future: { v7_startTransition: true, v7_relativeSplatPath: true } }, createElement(TutorPanel, { ctx, key: ctx.lesson?.id ?? ctx.question?.id ?? 'general' }))));
}
async function clickText(label: string) {
  const button = [...host.querySelectorAll<HTMLButtonElement>('button')].find(b => b.textContent?.trim() === label)!;
  expect(button, label).toBeTruthy(); await act(async () => button.click());
}
async function type(text: string) {
  await act(async () => {
    const input = host.querySelector<HTMLTextAreaElement>('#tutor-text')!;
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(input, text);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
async function ask(text: string) { await type(text); await clickText('Gửi'); }

describe('TMATH AI TUTOR hoạt động và báo đúng trạng thái', () => {
  it('đúng thương hiệu, nhận bài hiện tại và chưa báo AI trực tuyến chỉ vì mở panel', async () => {
    await mount();
    expect(host.textContent).toContain('TMATH AI TUTOR'); expect(host.textContent).toContain('Gia sư Toán học cá nhân');
    expect(host.textContent).toContain('Chương VI'); expect(host.textContent).toContain('Tra cứu học liệu'); expect(host.textContent).not.toContain('AI đang trực tuyến');
    expect(host.textContent).not.toContain('theo kịch bản'); expect(host.querySelector('textarea')).not.toBeNull();
    expect(host.querySelector('.tutor-lab-link a')?.getAttribute('href')).toBe('/xuong-phan-so/?bai=23');
  });
  it('gửi câu hỏi, truy xuất học liệu giáo viên và có nguồn đúng đường dẫn', async () => {
    await mount(); await ask('Mẫu số của phân số có thể bằng 0 không?');
    expect(host.querySelectorAll('.tutor-msg')).toHaveLength(2);
    expect(host.querySelector('.tutor-msg.tutor')?.textContent).toContain('Phân số');
    expect(host.querySelector('.tutor-source-content a')?.getAttribute('href')).toContain('/#/tu-hoc/t6-c6-b23?muc=trong-tam');
    expect(fetchMock.mock.calls.some(call => String(call[0]).includes('/chat'))).toBe(false);
  });
  it('gợi ý theo từng bước, không đưa lời giải cho tới khi yêu cầu', async () => {
    await mount({ question: q }); await clickText('Gợi ý từng bước');
    expect(host.querySelector('.tutor-msg.tutor')?.textContent).toContain('Mẫu số là 2');
    expect(host.textContent).not.toContain('Lời giải: đáp số');
    await clickText('Gợi ý từng bước'); expect(host.textContent).toContain('Tử số là 1');
    await clickText('Xem lời giải đầy đủ'); expect(host.textContent).toContain('Lời giải: đáp số');
  });
  it('kiểm tra đáp số thật theo câu đang làm và không giả chấm bài tự luận', async () => {
    await mount({ question: q }); await clickText('Kiểm tra bài làm của em'); await ask('1/2');
    expect(host.textContent).toContain('khớp đáp án của giáo viên');
    await clickText('Kiểm tra bài làm của em'); await ask('2/3'); expect(host.textContent).toContain('chưa khớp đáp án');
  });
  it('có đủ 10 chế độ gọn trong menu và tra cứu ví dụ khác với tóm tắt', async () => {
    await mount(); expect(host.querySelectorAll('.ai-tutor-actions button')).toHaveLength(11);
    await clickText('Cho em ví dụ thực tế'); expect(host.textContent).toContain('Chia chiếc bánh');
    await clickText('Tóm tắt bài học'); expect(host.textContent).toContain('Mẫu số của phân số phải khác 0');
  });
  it('khóa hoàn toàn trong bài kiểm tra và không tải hay gửi câu hỏi', async () => {
    await mount({ locked: true, lesson });
    expect(host.textContent).toContain('Gia sư tạm nghỉ'); expect(host.querySelector('textarea')).toBeNull();
    expect(api.getCurriculum).not.toHaveBeenCalled(); expect(fetchMock).not.toHaveBeenCalled();
  });
  it('Enter gửi, Shift+Enter xuống dòng và hội thoại mới xóa lịch sử hiện tại', async () => {
    await mount(); await type('Phân số là gì?');
    await act(async () => host.querySelector('textarea')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true, cancelable: true })));
    expect(host.querySelectorAll('.tutor-msg')).toHaveLength(0);
    await act(async () => host.querySelector('textarea')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })));
    expect(host.querySelectorAll('.tutor-msg')).toHaveLength(2);
    await clickText('Hội thoại mới'); expect(host.querySelectorAll('.tutor-msg')).toHaveLength(0);
  });
  it('khôi phục đúng hội thoại của bài, không trộn sang bài khác', async () => {
    await mount(); await ask('Nhớ câu hỏi riêng của bài phân số');
    await mount({ lesson: midpoint }); expect(host.querySelectorAll('.tutor-msg')).toHaveLength(0);
    expect(host.querySelector('.tutor-lab-link a')?.getAttribute('href')).toBe('/xuong-hinh-hoc/?bai=35');
    await mount(); expect(host.querySelector('.tutor-msg.me')?.textContent).toContain('Nhớ câu hỏi riêng');
  });
  it('chỉ báo trực tuyến sau phản hồi AI thực, giữ nguồn đã xác minh và bỏ nguồn lạ', async () => {
    const source = buildTutorKnowledge(cur, [q]).items[0];
    fetchMock.mockImplementation((url: string) => Promise.resolve(new Response(JSON.stringify(url.includes('/status') ? { configured: true } : { origin: 'ai', text: 'Em nhớ $b \\ne 0$.', sources: [source, { ...source, id: 'fake', href: 'javascript:alert(1)' }], supplemental: true }), { headers: { 'Content-Type': 'application/json' } })));
    await mount(); expect(host.textContent).not.toContain('AI đang trực tuyến');
    await ask('Mẫu số bằng 0 được không?'); expect(host.textContent).toContain('AI đang trực tuyến'); expect(host.textContent).toContain('bổ sung do AI tạo');
    expect(host.querySelector('.katex')).not.toBeNull(); expect(host.querySelector('a[href^="javascript:"]')).toBeNull();
    expect(host.querySelectorAll('.tutor-source')).toHaveLength(1);
  });
  it('chuyển sang học liệu khi API lỗi và không đánh dấu AI trực tuyến', async () => {
    fetchMock.mockImplementation((url: string) => Promise.resolve(url.includes('/status') ? new Response('{"configured":true}', { headers: { 'Content-Type': 'application/json' } }) : new Response('{"code":"rate_limited"}', { status: 429, headers: { 'Content-Type': 'application/json' } })));
    await mount(); await ask('Mẫu số là gì?');
    expect(host.textContent).toContain('giới hạn hỏi AI'); expect(host.textContent).toContain('Tra cứu học liệu'); expect(host.textContent).not.toContain('AI đang trực tuyến');
    expect(host.querySelector('.tutor-source')).not.toBeNull();
  });
  it('báo cáo cần đăng nhập, không tự gửi tin cho giáo viên', async () => {
    await mount(); await ask('Mẫu số là gì?'); await clickText('Báo chưa chính xác');
    expect(host.textContent).toContain('đăng nhập'); expect(api.sendTeacherMessage).not.toHaveBeenCalled();
  });
  it('sao chép nội dung câu trả lời khi trình duyệt hỗ trợ', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    await mount(); await ask('Mẫu số là gì?'); await clickText('Sao chép');
    expect(writeText).toHaveBeenCalledTimes(1); expect(host.textContent).toContain('Đã sao chép');
  });
  it('hiển thị công thức, bảng và văn bản HTML như chữ an toàn', async () => {
    await act(async () => root.render(createElement(TutorText, { text: '**Quy tắc** $\\frac{1}{2}$\n$$\n\\frac{2}{4}\n$$\n| A | B |\n|---|---|\n| 1 | 2 |\n<img src=x onerror=alert(1)>' })));
    expect(host.querySelector('.katex')).not.toBeNull(); expect(host.querySelector('table')).not.toBeNull(); expect(host.querySelector('img')).toBeNull(); expect(host.textContent).toContain('<img');
    expect(host.querySelector('.katex-display')).not.toBeNull();
  });
});
