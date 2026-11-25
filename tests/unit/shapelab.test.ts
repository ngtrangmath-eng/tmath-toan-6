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
  it('khởi động đủ 5 cấp độ và có đường quay về Chương IV', () => {
    expect(lab.window.document.querySelectorAll('#nav [data-level]')).toHaveLength(5);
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
    expect(lab.window.document.querySelector('#completed')?.textContent).toBe('1/26 nhiệm vụ');
  });

  it('chấm diện tích độc lập với gợi ý và không cộng điểm lặp', () => {
    button('[data-level="3"]').click();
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
});
