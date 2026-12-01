import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => LabDom;
};
const html = readFileSync(new URL('../../public/number-lab/index.html', import.meta.url), 'utf8');
const key = 'tmath_number_lab_v1';
let lab: LabDom;
let errors: unknown[];
function openLab(storage = '{}') {
  return new JSDOM(html, {
    url: 'https://tmath.example/number-lab/', runScripts: 'dangerously',
    beforeParse(window: Window) {
      window.addEventListener('error', event => { errors.push(event.error); });
      window.confirm = () => false;
      window.localStorage.setItem(key, storage);
    },
  });
}
const el = <T extends Element = HTMLElement>(selector: string) => lab.window.document.querySelector<T>(selector)!;
const click = (selector: string) => el<HTMLButtonElement>(selector).click();
const saved = (): Record<string, boolean> => JSON.parse(lab.window.localStorage.getItem(key) || '{}');
const stationKey = (index: number) => `${Math.floor(index / 3)}-${index % 3}`;
function openStation(index: number) {
  lab.window.close();
  lab = openLab(JSON.stringify(Object.fromEntries(Array.from({ length: index }, (_, i) => [stationKey(i), true]))));
  click(`#lessons [data-l="${Math.floor(index / 3)}"]`);
  click(`#stations [data-s="${index % 3}"]`);
}
function choose(indices: number[]) { indices.forEach(i => click(`#controls [data-i="${i}"]`)); }
function count(values: number[]) {
  values.forEach((value, i) => {
    for (let j = 0; j < value; j++) click(`#controls [data-i="${i}"][data-d="1"]`);
  });
}
function answer(values: number[] | string[]) {
  values.forEach((value, i) => { el<HTMLInputElement>(`#a${i}`).value = String(value); });
  click('#verify');
}
beforeEach(() => { errors = []; lab = openLab(); });
afterEach(() => { lab.window.close(); expect(errors).toEqual([]); });

describe('Number Lab Chương I', () => {
  it('mở 7 bài, khóa trạm sau, yêu cầu mô hình và có đường quay về Chương I', () => {
    expect(lab.window.document.querySelectorAll('#lessons button')).toHaveLength(7);
    expect(lab.window.document.querySelectorAll('#stations button:disabled')).toHaveLength(2);
    expect(el('.tmath-return-nav a').getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-1');
    answer([3]); expect(saved()['0-0']).toBeUndefined();
    expect(el('#feedback').textContent).toContain('hoàn thành thao tác');
    click('#lessons [data-l="6"]');
    expect(el('#lab').textContent).toContain('Hóa đơn mua hàng');
    expect(el<HTMLElement>('#certificate').hidden).toBe(true);
  });

  it.each([
    { index: 0, mode: 'select', values: [3, 0, 2], results: [3] },
    { index: 1, mode: 'select', values: [0, 2, 3], results: [2] },
    { index: 2, mode: 'select', values: [0, 1, 2, 3, 4, 5], results: [6] },
    { index: 3, mode: 'count', values: [2, 4, 3, 6], results: [400] },
    { index: 4, mode: 'count', values: [5, 0, 7, 2], results: [70] },
    { index: 5, mode: 'order', values: [0, 1, 2], results: [19] },
    { index: 6, mode: 'order', values: [1, 3, 0, 2], results: [35] },
    { index: 7, mode: 'select', values: [2, 3, 4, 5], results: [4] },
    { index: 8, mode: 'order', values: [3, 1, 0, 2], results: [99] },
    { index: 9, mode: 'count', values: [8], results: [20] },
    { index: 10, mode: 'count', values: [9], results: [16] },
    { index: 11, mode: 'select', values: [0, 1], results: [45, 5] },
    { index: 12, mode: 'count', values: [5, 4], results: [20] },
    { index: 13, mode: 'pack', values: [4], results: [4, 3, 5] },
    { index: 14, mode: 'pack', values: [4], results: [4, 6, 5] },
    { index: 15, mode: 'count', values: [4, 4], results: [16] },
    { index: 16, mode: 'count', values: [3, 3, 3], results: [27] },
    { index: 17, mode: 'count', values: [5], results: [32] },
    { index: 18, mode: 'order', values: [1, 0], results: [41] },
    { index: 19, mode: 'order', values: [1, 0], results: [30] },
    { index: 20, mode: 'order', values: [2, 1, 3, 0], results: [10] },
  ])('thao tác và chấm được trạm $index, lưu tiến độ và mở trạm sau', ({ index, mode, values, results }) => {
    openStation(index);
    if (mode === 'count') count(values);
    else if (mode === 'pack') for (let i = 0; i < values[0]; i++) click('#pack');
    else choose(values);
    answer(results.map(() => 999)); expect(saved()[stationKey(index)]).toBeUndefined();
    answer(results);
    expect(saved()[stationKey(index)]).toBe(true);
    expect(el('#feedback').textContent).toContain('Hoàn thành');
    expect(el('#progress').textContent).toContain(`${index + 1} / 21`);
    expect(el<HTMLElement>('#next').hidden).toBe(false);
    if (index % 3 < 2) expect(el<HTMLButtonElement>(`#stations [data-s="${index % 3 + 1}"]`).disabled).toBe(false);
    if (index === 20) expect(el<HTMLElement>('#certificate').hidden).toBe(false);
  });

  it('chấm XIX đúng với cả hai thứ tự lấy thẻ X và cho phép bỏ bước cuối', () => {
    openStation(5); choose([2, 0, 1]);
    answer([19]); expect(saved()['1-2']).toBeUndefined();
    click('#again'); choose([2, 1, 0]);
    expect(el('#visual .sequence').textContent).toBe('X → I → X');
    click('#undo'); expect(el<HTMLButtonElement>('#controls [data-i="0"]').disabled).toBe(false);
    choose([0]); answer([19]); expect(saved()['1-2']).toBe(true);
  });

  it('bỏ chọn phần tử sai và bắt đầu lại thao tác để tính lại', () => {
    choose([0, 1, 2, 3]); answer([3]); expect(saved()['0-0']).toBeUndefined();
    choose([1]); answer([3]); expect(saved()['0-0']).toBe(true);
    click('#again'); expect(el('#controls .active')).toBeNull();
    answer([3]); expect(el('#feedback').textContent).toContain('hoàn thành thao tác');
  });

  it('giới hạn điều khiển và không đóng thêm thùng khi táo còn dư', () => {
    openStation(3);
    click('#controls [data-i="0"][data-d="-1"]');
    expect(el('#controls output').textContent).toBe('0');
    count([15]); expect(el('#controls output').textContent).toBe('12');
    openStation(13);
    for (let i = 0; i < 4; i++) click('#pack');
    expect(el<HTMLButtonElement>('#pack').disabled).toBe(true);
    expect(el('#visual').textContent).toContain('Kho còn 3');
    answer(['4', '3', '']); expect(saved()['4-1']).toBeUndefined();
    answer([4, 3, 5]); expect(saved()['4-1']).toBe(true);
    click('#next'); expect(el('#lab').textContent).toContain('Xe đưa đón');
  });

  it.each(['null', '[]', '123', 'true', '"abc"', '{broken'])('mở được khi tiến độ lưu bị hỏng: %s', storage => {
    lab.window.close(); lab = openLab(storage);
    expect(el('#progress').textContent).toContain('0 / 21');
    expect(el('#lab').textContent).toContain('Giỏ trái cây');
    expect(el<HTMLElement>('#certificate').hidden).toBe(true);
  });

  it('chỉ tính trạm hợp lệ, khôi phục tiến độ và chỉ đặt lại khi đồng ý', () => {
    const done = Object.fromEntries(Array.from({ length: 21 }, (_, i) => [stationKey(i), true]));
    lab.window.close(); lab = openLab(JSON.stringify({ ...done, '7-0': true, '0-3': true, foo: true }));
    expect(el('#progress').textContent).toContain('21 / 21');
    expect(el<HTMLElement>('#certificate').hidden).toBe(false);
    click('#reset'); expect(el('#progress').textContent).toContain('21 / 21');
    lab.window.confirm = () => true; click('#reset');
    expect(saved()).toEqual({});
    expect(el('#progress').textContent).toContain('0 / 21');
    expect(el<HTMLElement>('#certificate').hidden).toBe(true);
  });
});
