import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => LabDom;
};
const html = readFileSync(new URL('../../public/prime-lab/index.html', import.meta.url), 'utf8');
const key = 'tmath-prime-lab-v2-apples';
let lab: LabDom;
let errors: unknown[];
function openLab(storage = '{}') {
  return new JSDOM(html, {
    url: 'https://tmath.example/prime-lab/', runScripts: 'dangerously',
    beforeParse(window: Window) {
      window.addEventListener('error', event => { errors.push(event.error); });
      window.confirm = () => false;
      window.localStorage.setItem(key, storage);
    },
  });
}
const el = <T extends Element = HTMLElement>(selector: string) => lab.window.document.querySelector<T>(selector)!;
const click = (selector: string) => el<HTMLButtonElement>(selector).click();
const saved = (): Record<number, boolean> => JSON.parse(lab.window.localStorage.getItem(key) || '{}');
const action = (name: string, value?: number) => click(`[onclick="act('${name}'${value === undefined ? '' : `,${value}`})"]`);
const apple = (name: string) => click(`[onclick="appleAct('${name}')"]`);
function openStation(index: number) {
  lab.window.close();
  lab = openLab(JSON.stringify(Object.fromEntries(Array.from({ length: index }, (_, i) => [i, true]))));
  click(`#lessons button[onclick="window.openPrimeStation(${index - index % 3})"]`);
  click(`#nav button[onclick="window.openPrimeStation(${index})"]`);
}
function answer(values: string[]) {
  values.forEach((value, i) => { el<HTMLInputElement>(`#a${i}`).value = value; });
  click('[onclick="verify()"]');
}
function model(index: number) {
  if (index <= 1) {
    for (let box = 0; box < 4; box++) {
      for (let i = 0; i < 6; i++) apple('add');
      apple('seal');
    }
    if (index === 1) apple('remainder');
  } else if (index === 2 || index === 6) {
    const n = index === 2 ? 18 : 13;
    for (let i = 1; i <= n; i++) {
      action('try', i);
      if (n % i === 0) action('choose', i);
    }
  } else if (index >= 3 && index <= 5) {
    const [divisor, values] = ({
      3: [2, [15, 22, 30, 47, 54, 63]],
      4: [5, [12, 25, 40, 53, 65, 82]],
      5: [9, [126, 135, 142, 207, 215, 324]],
    } as Record<number, [number, number[]]>)[index];
    for (const n of values) { action('try', n); if (n % divisor === 0) action('choose', n); }
  } else if (index === 7) [2, 3, 5].forEach(n => action('sieve', n));
  else if (index === 8) [2, 2, 3, 5].forEach(n => action('divide', n));
  else if (index === 9 || index === 11) {
    const range = el<HTMLInputElement>('#lab input[type="range"]');
    range.value = index === 9 ? '12' : '6';
    range.dispatchEvent(new lab.window.Event('input', { bubbles: true }));
  } else if (index === 10) action('value', 6);
  else for (let i = 0; i < ({ 12: 24, 13: 20, 14: 18 } as Record<number, number>)[index]; i++) action('tick');
}
beforeEach(() => { errors = []; lab = openLab(); });
afterEach(() => { lab.window.close(); expect(errors).toEqual([]); });

describe('Prime Lab Chương II', () => {
  it('mở 5 bài, khóa trạm sau và yêu cầu hoàn thành mô hình', () => {
    expect(lab.window.document.querySelectorAll('#lessons button')).toHaveLength(5);
    expect(lab.window.document.querySelectorAll('#nav button:disabled')).toHaveLength(2);
    expect(el('.tmath-return-nav a').getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-2');
    answer(['4', '0', '4']);
    expect(saved()[0]).toBeUndefined();
    expect(el('#feedback').textContent).toContain('Chưa hoàn thành thao tác');
    click('#lessons button[onclick="window.openPrimeStation(12)"]');
    expect(el('#root').textContent).toContain('Xe buýt gặp nhau');
  });

  it.each([
    { index: 0, results: ['4', '0', '4'] },
    { index: 1, results: ['4', '3', '5'] },
    { index: 2, results: ['18;9;6;3;2;1'] },
    { index: 3, results: ['8 6 4 2 0'] },
    { index: 4, results: ['5,0'] },
    { index: 5, results: ['9'] },
    { index: 6, results: ['2'] },
    { index: 7, results: ['13,11,7,5,3,2'] },
    { index: 8, results: ['5,3,2,2'] },
    { index: 9, results: ['12', '2', '3'] },
    { index: 10, results: ['6', '12'] },
    { index: 11, results: ['3', '5'] },
    { index: 12, results: ['24'] },
    { index: 13, results: ['20'] },
    { index: 14, results: ['18'] },
  ])('thực nghiệm và chấm được trạm $index, lưu tiến độ và mở trạm tiếp theo', ({ index, results }) => {
    openStation(index); model(index);
    answer(results.map(() => '999')); expect(saved()[index]).toBeUndefined();
    answer(results);
    expect(saved()[index]).toBe(true);
    expect(el('#feedback').textContent).toContain('Chính xác');
    expect(el('#progress').textContent).toContain(`${index + 1}/15`);
    if (index % 3 < 2) expect(el<HTMLButtonElement>(`#nav button[onclick="window.openPrimeStation(${index + 1})"]`).disabled).toBe(false);
  });

  it('không đóng thùng thiếu táo; kéo táo vào thùng, chuyển táo lẻ và làm lại', () => {
    expect(el<HTMLButtonElement>('[onclick="appleAct(\'seal\')"]').disabled).toBe(true);
    el('.applecrate').dispatchEvent(new lab.window.Event('drop', { bubbles: true, cancelable: true }));
    expect(el('.appleslots').textContent?.match(/🍎/g)).toHaveLength(1);
    apple('reset');
    expect(el('.appleslots').textContent).not.toContain('🍎');
    openStation(1); model(1);
    expect(el('.appleledger').textContent).toContain('Táo trong kho 0');
    answer(['4', '3', '4']); expect(saved()[1]).toBeUndefined();
    answer(['4', '3', '5']); expect(saved()[1]).toBe(true);
  });

  it('cần thử đủ kích thước và ghi nhận đúng các ước', () => {
    openStation(2);
    action('try', 1); action('choose', 1);
    action('try', 18); action('choose', 18);
    answer(['1,2,3,6,9,18']);
    expect(saved()[2]).toBeUndefined();
    expect(el('#feedback').textContent).toContain('thao tác');
  });

  it('sàng đúng thứ tự, không gạch số nguyên tố và giữ thừa số lặp', () => {
    openStation(7);
    expect(el<HTMLButtonElement>('[onclick="act(\'sieve\',3)"]').disabled).toBe(true);
    model(7);
    const crossed = Array.from(lab.window.document.querySelectorAll('#lab .cross'), n => Number(n.textContent));
    expect(crossed).toContain(25);
    expect(crossed).not.toContain(2); expect(crossed).not.toContain(3); expect(crossed).not.toContain(5);
    answer(['2,3,5,7,11,13,13']); expect(saved()[7]).toBeUndefined();
    openStation(8);
    action('divide', 7); expect(el('#labnote').textContent).toContain('Không chia hết');
    model(8);
    answer(['2,3,5']); expect(saved()[8]).toBeUndefined();
    action('back'); action('divide', 5);
    answer(['2,2,3,5']); expect(saved()[8]).toBe(true);
  });

  it('chặn thời điểm xuất phát và yêu cầu bội chung dương nhỏ nhất', () => {
    openStation(12); answer(['0']); expect(saved()[12]).toBeUndefined();
    model(12); action('tick'); answer(['24']); expect(saved()[12]).toBeUndefined();
    action('rewind'); answer(['24']); expect(saved()[12]).toBe(true);
  });

  it.each(['null', '[]', '123', 'true', '"abc"', '{broken'])('không lỗi khi tiến độ lưu bị hỏng: %s', storage => {
    lab.window.close(); lab = openLab(storage);
    expect(el('#progress').textContent).toContain('0/15');
    expect(el('#root').textContent).toContain('Vườn táo');
  });

  it('khôi phục đúng trạm hợp lệ, cấp chứng nhận đủ 15 trạm và chỉ đặt lại khi đồng ý', () => {
    const done = Object.fromEntries(Array.from({ length: 15 }, (_, i) => [i, true]));
    lab.window.close(); lab = openLab(JSON.stringify({ ...done, '-1': true, 15: true, foo: true }));
    expect(el('#progress').textContent).toContain('15/15');
    expect(el('#cert').textContent).toContain('CHỨNG NHẬN PRIME LAB');
    click('[onclick="resetAll()"]'); expect(el('#progress').textContent).toContain('15/15');
    lab.window.confirm = () => true; click('[onclick="resetAll()"]');
    expect(saved()).toEqual({});
    expect(el('#cert').textContent).toBe('');
    expect(el('#progress').textContent).toContain('0/15');
  });
});
