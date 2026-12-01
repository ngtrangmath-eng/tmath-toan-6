import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => LabDom;
};
const html = readFileSync(new URL('../../public/du-lieu-xac-suat/index.html', import.meta.url), 'utf8');
let lab: LabDom;
async function openLab(done: number[] = []) {
  const dom = new JSDOM(html, {
    url: 'https://tmath.example/du-lieu-xac-suat/', runScripts: 'dangerously', pretendToBeVisual: true,
    beforeParse(window: Window) {
      Object.assign(window, { tailwind: {}, scrollTo: () => {}, requestAnimationFrame: () => 0 });
      // Bỏ thời gian hoạt ảnh trong kiểm thử; giữ toàn bộ logic và kết quả thí nghiệm.
      const timer = window.setTimeout.bind(window);
      window.setTimeout = (handler, _delay, ...args) => timer(handler, 0, ...args);
      (window as Window & typeof globalThis).Math.random = () => 0.1;
      window.localStorage.setItem('tmath-lab09-free-v1', JSON.stringify(done));
    },
  });
  await new Promise<void>((resolve) => dom.window.addEventListener('load', () => resolve(), { once: true }));
  return dom;
}
const button = (selector: string) => lab.window.document.querySelector<HTMLButtonElement>(selector)!;
const input = (selector: string) => lab.window.document.querySelector<HTMLInputElement>(selector)!;
const saved = (): number[] => JSON.parse(lab.window.localStorage.getItem('tmath-lab09-free-v1')!);
async function openStation(index: number) {
  lab.window.close();
  lab = await openLab(Array.from({ length: index }, (_, i) => i));
  button(`#stationNav button[aria-label^="Trạm ${index + 1}:"]`).click();
}
beforeEach(async () => { lab = await openLab(); });
afterEach(() => { lab.window.close(); });

describe('Phòng thí nghiệm Dữ liệu và Xác suất', () => {
  it('hiện 12 trạm, khóa trạm thứ hai mỗi bài và quay về đúng Chương IX', () => {
    expect(lab.window.document.querySelectorAll('#stationNav button')).toHaveLength(12);
    expect(lab.window.document.querySelectorAll('#stationNav button:disabled')).toHaveLength(6);
    expect(lab.window.document.querySelector('.tmath-return-nav a')?.getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-9');
    button('#checkBtn').click();
    expect(saved()).toEqual([]);
  });

  it.each([
    { index: 0, values: [5, 4, 3], answer: '4' },
    { index: 1, picks: [3], answer: '120' },
    { index: 2, values: [3, 2, 1], answer: '12' },
    { index: 3, values: [5, 3, 4], answer: '7' },
    { index: 4, values: [2, 5, 3], answer: '3' },
    { index: 5, values: [4, 6, 3], answer: '13' },
    { index: 6, values: [4, 7, 6, 3], answer: '11' },
    { index: 7, values: [5, 8, 4, 2], answer: '3' },
    { index: 8, picks: [1, 3, 5], answer: '3' },
    { index: 9, picks: [0, 1, 2], answer: '3' },
  ])('chấm đúng mô hình và kết quả trạm $index', async ({ index, values, picks, answer }) => {
    await openStation(index);
    if (values) for (const [i, value] of values.entries()) {
      for (let n = 0; n < value; n++) button(`#stage button[onclick^="stepVal(${i}, 1,"]`).click();
    }
    if (picks) for (const i of picks) button(`#stage button[onclick="togglePick(${i})"]`).click();
    input('#answer').value = '9999';
    button('#checkBtn').click();
    expect(saved()).not.toContain(index);
    input('#answer').value = answer;
    button('#checkBtn').click();
    expect(lab.window.document.querySelector('#feedback')?.textContent).toContain('hoàn thành trạm');
    expect(saved()).toContain(index);
    expect(button('#checkBtn').disabled).toBe(true);
    expect(button('#nextBtn').classList.contains('hidden')).toBe(false);
  });

  async function runBatch() {
    button('#stage button[onclick$=", true)"]').click();
    for (let tries = 0; tries < 500; tries++) {
      const stage = lab.window.document.querySelector('#stage')!;
      if (stage.textContent?.match(/Tiến độ: (20\/20|60\/60) lần/)) return;
      await new Promise((resolve) => setTimeout(resolve, 2));
    }
    throw new Error('Thí nghiệm chưa hoàn tất.');
  }

  it('tung đủ 20 lần, kiểm tra số ngửa và chấp nhận phân số tương đương', async () => {
    await openStation(10);
    await runBatch();
    input('#heads').value = '20';
    input('#answer').value = '19/20';
    button('#checkBtn').click();
    expect(saved()).not.toContain(10);
    input('#answer').value = '1/1';
    button('#checkBtn').click();
    expect(saved()).toContain(10);
  });

  it('gieo đủ 60 lần, loại mẫu bằng 0 và mở được chứng nhận khi hoàn tất', async () => {
    await openStation(11);
    lab.window.Math.random = () => 0.99;
    await runBatch();
    input('#answer').value = '0/0';
    button('#checkBtn').click();
    expect(saved()).not.toContain(11);
    input('#answer').value = '1/1';
    button('#checkBtn').click();
    expect(saved()).toHaveLength(12);
    button('#nextBtn').click();
    expect(lab.window.document.querySelector('#certificateCard')).not.toBeNull();
    expect(lab.window.document.querySelector('#root')?.textContent).toContain('12/12 trạm');
  });

  it('khôi phục tiến độ và chỉ xóa khi xác nhận đặt lại', async () => {
    lab.window.close();
    lab = await openLab([0, 1]);
    expect(lab.window.document.querySelector('#progressText')?.textContent).toContain('2/12');
    button('[onclick="openResetModal()"]').click();
    button('[onclick="closeResetModal()"]').click();
    expect(saved()).toEqual([0, 1]);
    button('[onclick="openResetModal()"]').click();
    button('[onclick="confirmResetAll()"]').click();
    expect(saved()).toEqual([]);
  });
});
