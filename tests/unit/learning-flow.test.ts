// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider, useAuth, useTrial } from '../../src/lib/hooks';
import { LearnIndex } from '../../src/pages/LearnIndex';
import { clearTrial, recordTrialLesson, TRIAL_LESSON_ID } from '../../src/lib/trial';
import type { Curriculum, Lesson, LessonProgress, User } from '../../src/domain/types';

const api = vi.hoisted(() => ({ getSession: vi.fn(), getCurriculum: vi.fn(), listMyProgress: vi.fn() }));
vi.mock('../../src/data', () => ({ api }));

let root: Root;
let host: HTMLDivElement;
const lesson = (id: string, title: string, number: number): Lesson => ({
  id, title, number, kind: 'lesson', chapterId: 'c1', kicker: '', chips: [], parts: [], objectives: '', expansion: [], expansionEnabled: false, status: 'published',
});
const cur: Curriculum = {
  subject: 'Toán', grade: 6, book: 'Kết nối tri thức với cuộc sống',
  semesters: [{ id: 'hk1', title: 'Học kì I', chapterIds: ['c1'] }, { id: 'hk2', title: 'Học kì II', chapterIds: [] }],
  chapters: [{ id: 'c1', roman: 'I', short: 'I', title: 'Số tự nhiên', semesterId: 'hk1', lessonIds: ['b1', 'b2', 'missing'] }],
  lessons: [lesson('b1', 'Ước chung và ước chung lớn nhất', 1), lesson('b2', 'Thứ tự thực hiện phép tính', 2)],
};

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  api.getSession.mockReset().mockResolvedValue(null);
  api.getCurriculum.mockReset().mockResolvedValue(cur);
  api.listMyProgress.mockReset().mockResolvedValue([]);
  clearTrial();
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

async function mountLearn(auth = false) {
  const page = createElement(MemoryRouter, { future: { v7_startTransition: true, v7_relativeSplatPath: true } }, createElement(LearnIndex));
  await act(async () => root.render(auth ? createElement(AuthProvider, null, page) : page));
}
async function search(value: string) {
  await act(async () => {
    const input = host.querySelector<HTMLInputElement>('#tim-bai')!;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

describe('Tìm bài và tiếp tục học', () => {
  it('đặt Number Lab ở Chương I, giữ bài học và tìm được không dấu', async () => {
    const sets = { ...lesson('b1', 'Tập hợp', 1), chapterId: 'chuong-1' };
    api.getCurriculum.mockResolvedValue({
      ...cur,
      semesters: [{ ...cur.semesters[0], chapterIds: ['c1', 'chuong-1'] }, cur.semesters[1]],
      chapters: [...cur.chapters, { id: 'chuong-1', short: 'I', title: 'Tập hợp các số tự nhiên', semesterId: 'hk1', lessonIds: ['b1'] }],
      lessons: [sets, cur.lessons[1]],
    });
    await mountLearn();
    expect(host.querySelector('#chuong-1 .chapter-lab a')?.getAttribute('href')).toMatch(/\/number-lab\/$/);
    expect(host.querySelector('#chuong-1 .lesson-list')?.textContent).toContain('Tập hợp');
    expect(host.querySelector('#c1 .chapter-lab')).toBeNull();
    await search('xuong kham pha so tu nhien');
    expect(host.querySelector('#chuong-1 .chapter-lab')?.textContent).toContain('21 trạm');
    expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
    expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
  });

  it('đặt Prime Lab ở Chương II, giữ bài học và tìm được không dấu', async () => {
    const divisibility = { ...lesson('b8', 'Quan hệ chia hết và tính chất', 8), chapterId: 'chuong-2' };
    api.getCurriculum.mockResolvedValue({
      ...cur,
      semesters: [{ ...cur.semesters[0], chapterIds: ['c1', 'chuong-2'] }, cur.semesters[1]],
      chapters: [...cur.chapters, { id: 'chuong-2', short: 'II', title: 'Tính chia hết trong tập hợp các số tự nhiên', semesterId: 'hk1', lessonIds: ['b8'] }],
      lessons: [...cur.lessons, divisibility],
    });
    await mountLearn();
    expect(host.querySelector('#chuong-2 .chapter-lab a')?.getAttribute('href')).toMatch(/\/prime-lab\/$/);
    expect(host.querySelector('#chuong-2 .lesson-list')?.textContent).toContain('Quan hệ chia hết');
    expect(host.querySelector('#c1 .chapter-lab')).toBeNull();
    await search('xuong kham pha tinh chia het');
    expect(host.querySelector('#chuong-2 .chapter-lab')?.textContent).toContain('15 trạm');
    expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
    expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
  });

  it('đặt Smart Market ở Chương VII, giữ bài học và tìm được không dấu', async () => {
    const decimal = { ...lesson('b28', 'Số thập phân', 28), chapterId: 'chuong-7' };
    api.getCurriculum.mockResolvedValue({
      ...cur,
      semesters: [cur.semesters[0], { ...cur.semesters[1], chapterIds: ['chuong-7'] }],
      chapters: [...cur.chapters, { id: 'chuong-7', short: 'VII', title: 'Số thập phân', semesterId: 'hk2', lessonIds: ['b28'] }],
      lessons: [...cur.lessons, decimal],
    });
    await mountLearn();
    expect(host.querySelector('#chuong-7 .chapter-lab a')?.getAttribute('href')).toMatch(/\/sieu-thi-thong-minh\/$/);
    expect(host.querySelector('#chuong-7 .lesson-list')?.textContent).toContain('Số thập phân');
    expect(host.querySelector('#c1 .chapter-lab')).toBeNull();
    await search('sieu thi thong minh');
    expect(host.querySelector('#chuong-7 .chapter-lab')?.textContent).toContain('13 trạm');
    expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
    expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
  });

  it('đặt Drawing Lab ở Chương VIII, giữ bài học và tìm được bằng từ khóa không dấu', async () => {
    const geometry = { ...lesson('b32', 'Điểm và đường thẳng', 32), chapterId: 'chuong-8' };
    api.getCurriculum.mockResolvedValue({
      ...cur,
      semesters: [cur.semesters[0], { ...cur.semesters[1], chapterIds: ['chuong-8'] }],
      chapters: [...cur.chapters, { id: 'chuong-8', short: 'VIII', title: 'Những hình hình học cơ bản', semesterId: 'hk2', lessonIds: ['b32'] }],
      lessons: [...cur.lessons, geometry],
    });
    await mountLearn();
    expect(host.querySelector('#chuong-8 .chapter-lab a')?.getAttribute('href')).toMatch(/\/xuong-hinh-hoc\/$/);
    expect(host.querySelector('#chuong-8 .lesson-list')?.textContent).toContain('Điểm và đường thẳng');
    expect(host.querySelector('#c1 .chapter-lab')).toBeNull();
    await search('xuong ve va do dac');
    expect(host.querySelector('#chuong-8 .chapter-lab')?.textContent).toContain('12 trạm');
    expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
    expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
  });

  it('mở xưởng phân số ở Chương VI và tìm được bằng từ khóa không dấu', async () => {
    api.getCurriculum.mockResolvedValue({
      ...cur,
      semesters: [cur.semesters[0], { ...cur.semesters[1], chapterIds: ['chuong-6'] }],
      chapters: [...cur.chapters, { id: 'chuong-6', short: 'Chương VI', title: 'Phân số', semesterId: 'hk2', lessonIds: [] }],
    });
    await mountLearn();
    expect(host.querySelector('#chuong-6 .chapter-lab a')?.getAttribute('href')).toMatch(/\/xuong-phan-so\/$/);
    expect(host.querySelector('#chuong-6')?.textContent).toContain('15 trạm');
    await search('xuong thuc nghiem phan so');
    expect(host.querySelector('#chuong-6 .chapter-lab')).not.toBeNull();
    expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
    expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
  });

  it('hiện phòng Dữ liệu và Xác suất ở Chương IX dù chưa có bài lí thuyết riêng', async () => {
    api.getCurriculum.mockResolvedValue({
      ...cur,
      semesters: [cur.semesters[0], { ...cur.semesters[1], chapterIds: ['chuong-9'] }],
      chapters: [...cur.chapters, { id: 'chuong-9', short: 'Chương IX', title: 'Dữ liệu và xác suất thực nghiệm', semesterId: 'hk2', lessonIds: [] }],
    });
    await mountLearn();
    const link = host.querySelector('#chuong-9 .chapter-lab a');
    expect(link?.getAttribute('href')).toMatch(/\/du-lieu-xac-suat\/$/);
    expect(host.querySelector('#chuong-9')?.textContent).not.toContain('chưa có học liệu');
    await search('xac suat');
    expect(host.querySelector('#chuong-9 .chapter-lab')).not.toBeNull();
    expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
    expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
  });

  function includeIntegers() {
    api.getCurriculum.mockResolvedValue({
      ...cur,
      semesters: [{ ...cur.semesters[0], chapterIds: ['c1', 'chuong-3'] }, cur.semesters[1]],
      chapters: [...cur.chapters, { id: 'chuong-3', short: 'Chương III', title: 'Số nguyên', semesterId: 'hk1', lessonIds: [] }],
    });
  }

  it('đặt TMath Studio đúng Chương III và dẫn tới ứng dụng đã đóng gói', async () => {
    includeIntegers();
    await mountLearn();
    expect(host.querySelector('#c1 .chapter-lab')).toBeNull();
    const link = host.querySelector('#chuong-3 .chapter-lab a');
    expect(link?.textContent).toBe('Mở TMath Studio');
    expect(link?.getAttribute('href')).toMatch(/\/studio-so-nguyen\/$/);
    expect(host.querySelector('#chuong-3')?.textContent).toContain('26 trạm');
  });

  it('tìm Studio bằng tên và từ khóa tiếng Việt không dấu', async () => {
    includeIntegers();
    await mountLearn();
    for (const term of ['tmath studio', 'thanh pho so nguyen', 'thang may', 'quy tac dau ngoac']) {
      await search(term);
      expect(host.querySelector('#chuong-3 .chapter-lab')).not.toBeNull();
      expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
      expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
    }
  });

  function includeGeometry() {
    api.getCurriculum.mockResolvedValue({
      ...cur,
      semesters: [{ ...cur.semesters[0], chapterIds: ['c1', 'chuong-4'] }, cur.semesters[1]],
      chapters: [...cur.chapters, { id: 'chuong-4', short: 'Chương IV', title: 'Một số hình phẳng trong thực tiễn', semesterId: 'hk1', lessonIds: ['b18'] }],
      lessons: [...cur.lessons, { ...lesson('b18', 'Tam giác đều. Hình vuông. Hình lục giác đều', 18), chapterId: 'chuong-4' }],
    });
  }

  it('đặt ShapeLab đúng Chương IV và dẫn tới ứng dụng đã đóng gói', async () => {
    includeGeometry();
    await mountLearn();
    expect(host.querySelectorAll('.chapter-lab')).toHaveLength(1);
    expect(host.querySelector('#c1 .chapter-lab')).toBeNull();
    const link = host.querySelector('#chuong-4 .chapter-lab a');
    expect(link?.textContent).toContain('Mở ShapeLab');
    expect(link?.getAttribute('href')).toMatch(/\/shapelab\/$/);
  });

  it('tìm thấy ShapeLab bằng tên hoặc từ khóa không dấu', async () => {
    includeGeometry();
    await mountLearn();
    for (const term of ['shapelab', 'xuong sang tao hinh hoc', 'lap ghep', 'thuoc compa']) {
      await search(term);
      expect(host.querySelector('#chuong-4 .chapter-lab')).not.toBeNull();
      expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
      expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
    }
  });

  function includeSymmetry() {
    includeGeometry();
    const geometry = api.getCurriculum.getMockImplementation()!();
    api.getCurriculum.mockImplementation(async () => {
      const content = await geometry;
      return {
        ...content,
        semesters: [{ ...content.semesters[0], chapterIds: [...content.semesters[0].chapterIds, 'chuong-5'] }, content.semesters[1]],
        chapters: [...content.chapters, { id: 'chuong-5', short: 'Chương V', title: 'Tính đối xứng của hình phẳng trong tự nhiên', semesterId: 'hk1', lessonIds: [] }],
      };
    });
  }

  it('đặt SymmetryLab ở Chương V và giữ ShapeLab tại Chương IV', async () => {
    includeSymmetry();
    await mountLearn();
    expect(host.querySelectorAll('.chapter-lab')).toHaveLength(2);
    expect(host.querySelector('#chuong-4 .chapter-lab a')?.getAttribute('href')).toMatch(/\/shapelab\/$/);
    const link = host.querySelector('#chuong-5 .chapter-lab a');
    expect(link?.textContent).toContain('Mở SymmetryLab');
    expect(link?.getAttribute('href')).toMatch(/\/symmetrylab\/$/);
    expect(host.querySelector('#chuong-5')?.textContent).not.toContain('chưa có học liệu');
  });

  it('tìm được app Chương V không dấu và đếm đúng hai hoạt động', async () => {
    includeSymmetry();
    await mountLearn();
    for (const term of ['symmetrylab', 'xuong sang tao doi xung', 'soi guong', 'truc doi xung']) {
      await search(term);
      expect(host.querySelector('#chuong-5 .chapter-lab')).not.toBeNull();
      expect(host.querySelector('#chuong-4')).toBeNull();
      expect(host.querySelector('[role="status"]')?.textContent).toContain('1 hoạt động thực hành');
      expect(host.textContent).not.toContain('Chưa tìm thấy bài học');
    }
    await search('xuong sang tao');
    expect(host.querySelector('[role="status"]')?.textContent).toContain('2 hoạt động thực hành');
    expect(host.querySelectorAll('.chapter-lab')).toHaveLength(2);
  });

  it('tìm không dấu, bỏ khoảng trắng thừa và không hiển thị học kì rỗng', async () => {
    await mountLearn();
    await search('  UOC   CHUNG  ');
    expect(host.querySelectorAll('.lesson-link')).toHaveLength(1);
    expect(host.querySelector('.lesson-title')?.textContent).toContain('Ước chung');
    expect([...host.querySelectorAll('.semester h2')].map((h) => h.textContent)).toEqual(['Học kì I']);
    expect(host.querySelector('[role="status"]')?.textContent).toContain('1 bài học');
  });

  it('tìm theo số bài và tên bài không dấu', async () => {
    await mountLearn();
    await search('BAI 2');
    expect(host.querySelectorAll('.lesson-link')).toHaveLength(1);
    expect(host.querySelector('.lesson-title')?.textContent).toContain('Thứ tự');
    await search('thu tu');
    expect(host.querySelectorAll('.lesson-link')).toHaveLength(1);
  });

  it('báo khi không có kết quả và khôi phục danh sách bằng một nút', async () => {
    await mountLearn();
    await search('khong co bai nay');
    expect(host.textContent).toContain('Chưa tìm thấy bài học');
    expect(host.querySelectorAll('.semester')).toHaveLength(0);
    await act(async () => {
      [...host.querySelectorAll('button')].find((b) => b.textContent === 'Xem tất cả bài học')!.click();
    });
    expect(host.querySelectorAll('.lesson-link')).toHaveLength(2);
    expect(host.querySelector<HTMLInputElement>('#tim-bai')?.value).toBe('');
  });

  it('lọc theo tiến độ và mở lại bài đang học', async () => {
    api.getSession.mockResolvedValue({ id: 'hs1', displayName: 'Học sinh', role: 'student' } as User);
    api.listMyProgress.mockResolvedValue([{ lessonId: 'b1', status: 'in_progress', lastSection: 'vi-du', lastOpenedAt: '2026-11-08T02:00:00Z' } as LessonProgress]);
    await mountLearn(true);
    expect(host.querySelector('.learning-path .journey-next a')?.getAttribute('href')).toBe('/tu-hoc/b1?muc=vi-du');
    await act(async () => {
      const select = host.querySelector<HTMLSelectElement>('#loc-tien-do')!;
      select.value = 'not_started';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    expect(host.querySelectorAll('.lesson-link')).toHaveLength(1);
    expect(host.querySelector('.lesson-title')?.textContent).toContain('Thứ tự');
  });
});

describe('Khôi phục kết nối và tiến độ học thử', () => {
  function SessionProbe() { const { ready } = useAuth(); return createElement('p', null, ready ? 'Sẵn sàng' : 'Đang tải'); }
  it('khởi động lỗi có thông báo và thử lại được', async () => {
    api.getSession.mockRejectedValueOnce(new Error('Mất kết nối máy chủ'));
    await act(async () => root.render(createElement(AuthProvider, null, createElement(SessionProbe))));
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('Mất kết nối máy chủ');
    await act(async () => host.querySelector<HTMLButtonElement>('button')!.click());
    expect(host.textContent).toBe('Sẵn sàng');
    expect(api.getSession).toHaveBeenCalledTimes(2);
  });

  it('xóa bộ nhớ ở thẻ khác làm mới phiên, thay đổi học thử không gọi lại máy chủ', async () => {
    await act(async () => root.render(createElement(AuthProvider, null, createElement(SessionProbe))));
    await act(async () => window.dispatchEvent(new StorageEvent('storage', { key: 'tmath.v1.trial' })));
    expect(api.getSession).toHaveBeenCalledTimes(1);
    await act(async () => window.dispatchEvent(new StorageEvent('storage', { key: null })));
    expect(api.getSession).toHaveBeenCalledTimes(2);
  });

  it('tiến độ cập nhật trong trang ngay khi học thử và khi xóa học thử', async () => {
    function TrialProbe() { const trial = useTrial(); return createElement('p', null, trial.lesson?.lastSection ?? 'Chưa học'); }
    await act(async () => root.render(createElement(TrialProbe)));
    expect(host.textContent).toBe('Chưa học');
    await act(async () => recordTrialLesson(TRIAL_LESSON_ID, { section: 'vi-du' }));
    expect(host.textContent).toBe('vi-du');
    await act(async () => clearTrial());
    expect(host.textContent).toBe('Chưa học');
  });

  it('bản máy chủ chỉ làm mới phiên khi thay đổi phiên máy chủ', async () => {
    vi.stubEnv('VITE_TMATH_BACKEND', 'gas');
    await act(async () => root.render(createElement(AuthProvider, null, createElement(SessionProbe))));
    await act(async () => window.dispatchEvent(new StorageEvent('storage', { key: 'tmath.v1.db' })));
    expect(api.getSession).toHaveBeenCalledTimes(1);
    await act(async () => window.dispatchEvent(new StorageEvent('storage', { key: 'tmath.gas.session' })));
    expect(api.getSession).toHaveBeenCalledTimes(2);
  });
});
