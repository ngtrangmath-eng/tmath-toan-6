import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => LabDom;
};
const html = readFileSync(new URL('../../public/shapelab/index.html', import.meta.url), 'utf8');
let lab: LabDom;

function openLab(progress?: string) {
  return new JSDOM(html, {
    url: 'https://tmath.example/shapelab/', runScripts: 'dangerously', pretendToBeVisual: true,
    beforeParse(window: Window) {
      // Thử mã hoạt động cục bộ; không tải Tailwind/phông từ mạng trong kiểm thử.
      Object.assign(window, { tailwind: {}, scrollTo: () => {} });
      window.localStorage.setItem('tmath-shapelab-sound', 'off');
      if (progress) window.localStorage.setItem('tmath-shapelab-v1', progress);
    },
  });
}
const button = (selector: string) => lab.window.document.querySelector<HTMLButtonElement>(selector)!;
const score = () => lab.window.document.querySelector('#score')?.textContent;

// Tiến độ học sinh đã hoàn thành ở các cấp trước, dùng để thử từng hoạt động được mở khóa.
const prerequisites = [
  Array.from({ length: 7 }, (_, i) => `r${i}`),
  Array.from({ length: 7 }, (_, i) => `u${i}`),
  ['d_tri', 'd_sq', 'd_rect'],
  ['p0', 'p1', 'p2'],
  Array.from({ length: 7 }, (_, i) => `m${i}`),
];
function reopenWithDone(ids: string[]) {
  lab.window.close();
  lab = openLab(JSON.stringify({ done: Object.fromEntries(ids.map((id) => [id, true])), points: ids.length * 10 }));
}
function openUnlockedLevel(index: number) {
  reopenWithDone(prerequisites.slice(0, index).flat());
  button(`[data-level="${index}"]`).click();
  return Number(score());
}

beforeEach(() => { lab = openLab(); });
afterEach(() => { lab.window.close(); });

describe('ShapeLab được tích hợp từ tệp học liệu', () => {
  it('khởi động đủ 6 cấp độ và có đường quay về Chương IV', () => {
    expect(lab.window.document.querySelectorAll('#nav [data-level]')).toHaveLength(6);
    expect(lab.window.document.querySelector('.tmath-return-nav a')?.getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-4');
    expect(lab.window.document.querySelector('#view')?.textContent).toContain('Nhà thám hiểm hình học');
  });

  it('chấm nhận biết hình và khôi phục điểm đã lưu khi mở lại', () => {
    const answer = [...lab.window.document.querySelectorAll<HTMLButtonElement>('[data-answer]')].find((b) => b.textContent?.includes('Tam giác đều'))!;
    answer.click();
    expect(score()).toBe('10');
    const progress = lab.window.localStorage.getItem('tmath-shapelab-v1')!;
    expect(JSON.parse(progress)).toMatchObject({ points: 10, done: { r0: true } });
    answer.click();
    expect(score()).toBe('10');
    lab.window.close();
    lab = openLab(progress);
    expect(score()).toBe('10');
    expect(lab.window.document.querySelector('#completed')?.textContent).toBe('1/37 nhiệm vụ');
  });

  it('chấm diện tích độc lập với gợi ý và không cộng điểm lặp', () => {
    const before = openUnlockedLevel(4);
    const answer = lab.window.document.querySelector<HTMLInputElement>('#num')!;
    answer.value = '40';
    button('#check').click();
    expect(Number(score())).toBe(before);
    answer.value = '1600';
    button('#check').click();
    expect(lab.window.document.querySelector('#feedback')?.textContent).toContain('Chính xác!');
    expect(Number(score())).toBe(before + 10);
    button('#check').click();
    expect(Number(score())).toBe(before + 10);
  });

  it('phòng thí nghiệm hiện đủ 7 hình và bật được đường chéo hình vuông', () => {
    openUnlockedLevel(1);
    expect(lab.window.document.querySelectorAll('[data-shape]')).toHaveLength(7);
    button('[data-shape="sq"]').click();
    button('#diag').click();
    expect(lab.window.document.querySelector('#view')?.textContent).toContain('Hai đường chéo bằng nhau, vuông góc');
  });

  it('giữ nguyên điểm và nhiệm vụ đã hoàn thành từ bản 5 cấp độ', () => {
    const previous = { done: { r0: true, u0: true, p0: true, free: true, m0: true, garden: true }, points: 100 };
    lab.window.close();
    lab = openLab(JSON.stringify(previous));
    expect(score()).toBe('100');
    expect(lab.window.document.querySelector('#completed')?.textContent).toBe('6/37 nhiệm vụ');
    expect(JSON.parse(lab.window.localStorage.getItem('tmath-shapelab-v1')!)).toEqual(previous);
    const progress = [...lab.window.document.querySelectorAll('#nav [data-level]')].map((b) => b.textContent?.replace(/\s+/g, ' '));
    expect(progress[2]).toContain('Khóa');
    expect(button('[data-level="3"]').getAttribute('aria-disabled')).toBe('true');
    expect(button('[data-level="5"]').getAttribute('aria-disabled')).toBe('true');
  });

  it('mở được dụng cụ Thước & Compa và không chấm đúng bảng vẽ trống', () => {
    const before = openUnlockedLevel(2);
    expect(lab.window.document.querySelector('#sketchBoard')).not.toBeNull();
    button('#sketchCheck').click();
    expect(Number(score())).toBe(before);
    expect(lab.window.document.querySelector('#feedback')?.textContent?.trim()).not.toBe('');
    button('#toggleCompass').click();
    button('#rPlus').click();
    expect(lab.window.document.querySelector('#rVal')?.textContent).toBe('5.5 cm');
    button('#compassFull').click();
    expect(lab.window.document.querySelector('#sketchBoard path')).not.toBeNull();
  });

  it('hướng dẫn dựng hình có đủ 7 hình và ghi điểm khi hoàn thành các bước', () => {
    const before = openUnlockedLevel(2);
    button('#subGuide').click();
    expect(lab.window.document.querySelectorAll('[data-drawshape]')).toHaveLength(7);
    for (let step = 0; step < 12 && !button('#nextStep').disabled; step++) button('#nextStep').click();
    expect(button('#nextStep').disabled).toBe(true);
    expect(JSON.parse(lab.window.localStorage.getItem('tmath-shapelab-v1')!).done.d_tri).toBe(true);
    expect(Number(score())).toBe(before + 10);
    button('#practiceThis').click();
    expect(lab.window.document.querySelector('#sketchBoard')).not.toBeNull();
  });

  it('khóa các cấp sau khi mới bắt đầu và không cho nhảy cấp', () => {
    for (let i = 1; i < 6; i++) expect(button(`[data-level="${i}"]`).getAttribute('aria-disabled')).toBe('true');
    button('[data-level="2"]').click();
    expect(lab.window.document.querySelector('#view')?.textContent).toContain('Nhà thám hiểm hình học');
    expect(lab.window.document.querySelector('#sketchBoard')).toBeNull();
    expect(score()).toBe('0');
  });

  it('mở cấp 2 khi làm đúng đủ 7 câu nhận biết hình', () => {
    const names = ['Tam giác đều', 'Hình vuông', 'Lục giác đều', 'Hình chữ nhật', 'Hình thoi', 'Hình bình hành', 'Hình thang cân'];
    for (const [index, name] of names.entries()) {
      const answer = [...lab.window.document.querySelectorAll<HTMLButtonElement>('[data-answer]')].find((b) => b.textContent?.includes(name))!;
      answer.click();
      if (index < names.length - 1) {
        expect(button('[data-level="1"]').getAttribute('aria-disabled')).toBe('true');
        button('#next').click();
      }
    }
    expect(score()).toBe('70');
    expect(button('[data-level="1"]').hasAttribute('aria-disabled')).toBe(false);
    expect(button('[data-level="2"]').getAttribute('aria-disabled')).toBe('true');
    button('[data-level="1"]').click();
    expect(lab.window.document.querySelector('#view')?.textContent).toContain('Phòng thí nghiệm hình học');
  });

  it('hoàn thành nhiệm vụ dựng hình thứ 3 mở cấp 4 và hiện nút chuyển tiếp', () => {
    reopenWithDone([...prerequisites.slice(0, 2).flat(), 'd_sq', 'd_rect']);
    expect(button('[data-level="3"]').getAttribute('aria-disabled')).toBe('true');
    button('[data-level="2"]').click();
    button('#subGuide').click();
    for (let step = 0; step < 12 && !button('#nextStep').disabled; step++) button('#nextStep').click();
    expect(button('[data-level="3"]').hasAttribute('aria-disabled')).toBe(false);
    button('#goNextFromL3').click();
    expect(lab.window.document.querySelector('#view')?.textContent).toContain('Kỹ sư lắp ghép');
    expect(button('[data-level="4"]').getAttribute('aria-disabled')).toBe('true');
  });

  it('3 thử thách lắp ghép đủ mở cấp 5 dù chưa hoàn thành xưởng tự do', () => {
    reopenWithDone(prerequisites.slice(0, 4).flat());
    button('[data-level="3"]').click();
    expect(button('[data-level="4"]').hasAttribute('aria-disabled')).toBe(false);
    button('#goNextFromL4').click();
    expect(lab.window.document.querySelector('#num')).not.toBeNull();
    expect(button('[data-level="5"]').getAttribute('aria-disabled')).toBe('true');
  });

  it('đặt lại tiến độ ở cấp cao đưa về cấp 1 và khóa lại các cấp sau', () => {
    openUnlockedLevel(4);
    button('#resetBtn').click();
    button('#confirmReset').click();
    expect(score()).toBe('0');
    expect(lab.window.localStorage.getItem('tmath-shapelab-v1')).toBeNull();
    expect(lab.window.document.querySelector('#view')?.textContent).toContain('Nhà thám hiểm hình học');
    for (let i = 1; i < 6; i++) expect(button(`[data-level="${i}"]`).getAttribute('aria-disabled')).toBe('true');
  });
});
