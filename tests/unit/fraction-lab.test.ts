import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => LabDom;
};
const html = readFileSync(new URL('../../public/xuong-phan-so/index.html', import.meta.url), 'utf8');
let lab: LabDom;
function openLab(done: number[] = []) {
  return new JSDOM(html, {
    url: 'https://tmath.example/xuong-phan-so/', runScripts: 'dangerously',
    beforeParse(window: Window) {
      window.confirm = () => false;
      window.localStorage.setItem('tmath-fraction-lab-v1', JSON.stringify(done));
    },
  });
}
const button = (selector: string) => lab.window.document.querySelector<HTMLButtonElement>(selector)!;
const saved = (): number[] => JSON.parse(lab.window.localStorage.getItem('tmath-fraction-lab-v1')!);
function openStation(index: number) {
  lab.window.close();
  lab = openLab(Array.from({ length: index }, (_, i) => i));
  button(`#lessonMap button[onclick="openStation(${Math.floor(index / 3) * 3})"]`).click();
  button(`#map button[onclick="openStation(${index})"]`).click();
}
function model(values: number[]) {
  values.forEach((value, i) => {
    const control = lab.window.document.querySelector<HTMLInputElement>(`#c${i}`)!;
    control.value = String(value);
    control.dispatchEvent(new lab.window.Event('input', { bubbles: true }));
  });
}
function answer(value: string) {
  lab.window.document.querySelector<HTMLInputElement>('#answer')!.value = value;
  button('#check').click();
}
beforeEach(() => { lab = openLab(); });
afterEach(() => { lab.window.close(); });

describe('Xưởng thực nghiệm phân số Chương VI', () => {
  it('mở tự do 5 bài, khóa trạm kế tiếp và có đường quay về Phân số', () => {
    expect(lab.window.document.querySelectorAll('#lessonMap button')).toHaveLength(5);
    expect(lab.window.document.querySelectorAll('#map button:disabled')).toHaveLength(2);
    expect(lab.window.document.querySelector('.tmath-return-nav a')?.getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-6');
    answer('3/4');
    expect(saved()).toEqual([]);
    expect(lab.window.document.querySelector('#feedback')?.textContent).toContain('Mô hình chưa đúng');
    button('#lessonMap button[onclick="openStation(12)"]').click();
    expect(lab.window.document.querySelector('#root')?.textContent).toContain('BÀI 27');
  });

  it.each([
    { index: 0, values: [4, 3], result: '6/8' },
    { index: 1, values: [-3], result: '−3/2' },
    { index: 2, values: [12, 8], result: '8/12' },
    { index: 3, values: [8, 9], result: 'BÌNH' },
    { index: 4, values: [2, 1], result: '2 1/3' },
    { index: 5, values: [-2, -3], result: '-6/8' },
    { index: 6, values: [3, 2], result: '5/6' },
    { index: 7, values: [5, 2], result: '3/6' },
    { index: 8, values: [-2, -3], result: '-5/4' },
    { index: 9, values: [3, 2], result: '6/12' },
    { index: 10, values: [6, 1], result: '6' },
    { index: 11, values: [3], result: '-1' },
    { index: 12, values: [8, 3], result: '9' },
    { index: 13, values: [5, 4], result: '20' },
    { index: 14, values: [5, 2], result: '90' },
  ])('thực nghiệm và chấm được trạm $index', ({ index, values, result }) => {
    openStation(index);
    model(values);
    answer('999/1');
    expect(saved()).not.toContain(index);
    answer(result);
    expect(saved()).toContain(index);
    expect(lab.window.document.querySelector('#feedback')?.textContent).toContain('Hoàn thành trạm');
    expect(button('#next').hidden).toBe(false);
    expect(button('#check').disabled).toBe(true);
  });

  it('giữ đúng yêu cầu mẫu số 12 và dạng hỗn số thay vì chấm mọi biểu diễn tương đương', () => {
    openStation(2);
    model([12, 8]);
    answer('2/3');
    expect(saved()).not.toContain(2);
    answer('8/12');
    expect(saved()).toContain(2);
    openStation(4);
    model([2, 1]);
    answer('7/3');
    expect(saved()).not.toContain(4);
    answer('2 1/3');
    expect(saved()).toContain(4);
  });

  it('khôi phục tiến độ và chỉ đặt lại khi đồng ý', () => {
    openStation(0);
    model([4, 3]);
    answer('3/4');
    lab.window.close();
    lab = openLab([0]);
    expect(lab.window.document.querySelector('#progress')?.textContent).toContain('1/15');
    expect(lab.window.document.querySelectorAll('#map button:disabled')).toHaveLength(1);
    button('[onclick="resetAll()"]').click();
    expect(saved()).toEqual([0]);
    lab.window.confirm = () => true;
    button('[onclick="resetAll()"]').click();
    expect(saved()).toEqual([]);
  });

  it('mở chứng nhận khi hoàn thành đủ 15 trạm', () => {
    lab.window.close();
    lab = openLab(Array.from({ length: 15 }, (_, i) => i));
    model([4, 3]);
    answer('3/4');
    button('#next').click();
    expect(lab.window.document.querySelector('#root')?.textContent).toContain('NHÀ KHÁM PHÁ PHÂN SỐ');
    expect(lab.window.document.querySelector('#root')?.textContent).toContain('15/15');
    expect(lab.window.document.querySelector('#student')).not.toBeNull();
  });
});
