import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => LabDom;
};
const html = readFileSync(new URL('../../public/symmetrylab/index.html', import.meta.url), 'utf8');
let lab: LabDom;

function openLab(progress = '{"soundOn":false}', key = 'tmath-symmetry-v2') {
  return new JSDOM(html, {
    url: 'https://tmath.example/symmetrylab/', runScripts: 'dangerously', pretendToBeVisual: true,
    beforeParse(window: Window) { window.localStorage.setItem(key, progress); },
  });
}
const button = (selector: string) => lab.window.document.querySelector<HTMLButtonElement>(selector)!;
const score = () => lab.window.document.querySelector('#score')?.textContent;
const saved = () => lab.window.localStorage.getItem('tmath-symmetry-v2')!;

beforeEach(() => { lab = openLab(); });
afterEach(() => { lab.window.close(); });

describe('Ứng dụng tương tác Chương V', () => {
  it('mở được toàn bộ 5 cấp độ và có đường quay về đúng chương', () => {
    expect(lab.window.document.querySelector('.tmath-return-nav a')?.getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-5');
    const views = ['[data-answer]', '#labfig svg', '#pboard svg', '[data-answer]', '#dboard svg'];
    expect(lab.window.document.querySelectorAll('#nav [data-l]')).toHaveLength(5);
    views.forEach((selector, i) => {
      button(`[data-l="${i}"]`).click();
      expect(lab.window.document.querySelector(`#view ${selector}`)).not.toBeNull();
      expect(button(`[data-l="${i}"]`).getAttribute('aria-current')).toBe('page');
    });
  });

  it('không cộng điểm sai hoặc lặp, khôi phục điểm khi mở lại', () => {
    button('[data-answer="1"]').click();
    expect(score()).toBe('0');
    expect(lab.window.document.querySelector('#fb')?.textContent).toContain('Chưa đúng');
    button('[data-answer="0"]').click();
    button('[data-answer="0"]').click();
    expect(score()).toBe('10');
    const progress = saved();
    expect(JSON.parse(progress)).toMatchObject({ marks: { '0:0': true }, soundOn: false });
    lab.window.close();
    lab = openLab(progress);
    expect(score()).toBe('10');
    expect(lab.window.document.querySelector('#completed')?.textContent).toBe('1 / 32 nhiệm vụ');
  });

  it('lọc câu chữ cái độc lập và mở thí nghiệm gấp hình', () => {
    button('[data-qfilter="letter"]').click();
    expect(lab.window.document.querySelectorAll('[data-qidx]')).toHaveLength(5);
    expect(lab.window.document.querySelector('#view')?.textContent).toContain('Chữ cái in hoa A');
    button('[data-l="1"]').click();
    button('#setup').click();
    button('#checklab').click();
    expect(lab.window.document.querySelector('#labfb')?.textContent).toContain('chồng khít');
    button('#yes').click();
    expect(score()).toBe('10');
    expect(JSON.parse(saved()).marks['1:0']).toBe(true);
  });

  it('chấm bản phục chế và bản thiết kế trống chưa hoàn thành', () => {
    button('[data-l="2"]').click();
    button('#pcheck').click();
    expect(score()).toBe('0');
    button('[data-l="4"]').click();
    expect(lab.window.document.querySelectorAll('[data-tier]')).toHaveLength(3);
    button('#dcheck').click();
    expect(score()).toBe('0');
    expect(JSON.parse(saved() || '{}').marks ?? {}).toEqual({});
  });

  it('giữ tiến độ v1 và chỉ xóa khi xác nhận đặt lại', () => {
    lab.window.close();
    lab = openLab('{"marks":{"0:0":true}}', 'tmath-symmetry-v1');
    button('#btnSound').click();
    expect(score()).toBe('10');
    button('#btnReset').click();
    button('#confirmCancel').click();
    expect(score()).toBe('10');
    button('#btnReset').click();
    button('#confirmOk').click();
    expect(score()).toBe('0');
    expect(JSON.parse(saved()).marks).toEqual({});
  });
});
