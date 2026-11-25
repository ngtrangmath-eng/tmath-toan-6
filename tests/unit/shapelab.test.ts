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
    button('[data-level="4"]').click();
    const answer = lab.window.document.querySelector<HTMLInputElement>('#num')!;
    answer.value = '40';
    button('#check').click();
    expect(score()).toBe('0');
    answer.value = '1600';
    button('#check').click();
    expect(lab.window.document.querySelector('#feedback')?.textContent).toContain('Chính xác!');
    expect(score()).toBe('10');
    button('#check').click();
    expect(score()).toBe('10');
  });

  it('phòng thí nghiệm hiện đủ 7 hình và bật được đường chéo hình vuông', () => {
    button('[data-level="1"]').click();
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
    expect(progress[2]).toContain('0/11');
    expect(progress[3]).toContain('2/4');
    expect(progress[5]).toContain('1/1');
  });

  it('mở được dụng cụ Thước & Compa và không chấm đúng bảng vẽ trống', () => {
    button('[data-level="2"]').click();
    expect(lab.window.document.querySelector('#sketchBoard')).not.toBeNull();
    button('#sketchCheck').click();
    expect(score()).toBe('0');
    expect(lab.window.document.querySelector('#feedback')?.textContent?.trim()).not.toBe('');
    button('#toggleCompass').click();
    button('#rPlus').click();
    expect(lab.window.document.querySelector('#rVal')?.textContent).toBe('5.5 cm');
    button('#compassFull').click();
    expect(lab.window.document.querySelector('#sketchBoard path')).not.toBeNull();
  });

  it('hướng dẫn dựng hình có đủ 7 hình và ghi điểm khi hoàn thành các bước', () => {
    button('[data-level="2"]').click();
    button('#subGuide').click();
    expect(lab.window.document.querySelectorAll('[data-drawshape]')).toHaveLength(7);
    for (let step = 0; step < 12 && !button('#nextStep').disabled; step++) button('#nextStep').click();
    expect(button('#nextStep').disabled).toBe(true);
    expect(JSON.parse(lab.window.localStorage.getItem('tmath-shapelab-v1')!).done.d_tri).toBe(true);
    expect(score()).toBe('10');
    button('#practiceThis').click();
    expect(lab.window.document.querySelector('#sketchBoard')).not.toBeNull();
  });
});
