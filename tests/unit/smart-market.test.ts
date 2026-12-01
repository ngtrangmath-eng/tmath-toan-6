import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => LabDom;
};
const html = readFileSync(new URL('../../public/sieu-thi-thong-minh/index.html', import.meta.url), 'utf8');
let lab: LabDom;
let errors: unknown[];
const lessonStarts = [0, 3, 7, 10];
function openLab(done: number[] = [], legacy = false, name = '') {
  return new JSDOM(html, {
    url: 'https://tmath.example/sieu-thi-thong-minh/', runScripts: 'dangerously',
    beforeParse(window: Window & typeof globalThis) {
      window.addEventListener('error', event => { errors.push(event.error); });
      window.localStorage.setItem(legacy ? 'tmath-smart-market-v1' : 'tmath-smart-market-v2', JSON.stringify(done));
      window.localStorage.setItem('tmath-smart-market-student', name);
      // Canvas rendering is outside DOM unit tests; the simulation and controls run unchanged.
      Object.defineProperty(window.HTMLCanvasElement.prototype, 'getContext', { value: () => ({
        clearRect() {}, save() {}, restore() {}, translate() {}, rotate() {}, fillRect() {},
      }) });
      window.requestAnimationFrame = () => 1;
    },
  });
}
const el = <T extends Element = HTMLElement>(selector: string) => lab.window.document.querySelector<T>(selector)!;
const click = (selector: string) => el(selector).dispatchEvent(new lab.window.MouseEvent('click', { bubbles: true }));
const saved = (): number[] => JSON.parse(lab.window.localStorage.getItem('tmath-smart-market-v2') || '[]');
function openStation(index: number) {
  lab.window.close(); lab = openLab(Array.from({ length: index }, (_, i) => i));
  const start = lessonStarts.findLast(i => i <= index)!;
  click(`#lessons-bar button[onclick="openStation(${start})"]`);
  click(`#stations-nav button[onclick="openStation(${index})"]`);
}
function steps(counts: number[]) {
  counts.forEach((count, i) => {
    for (let j = 0; j < Math.abs(count); j++) click(`#${count < 0 ? 'minus' : 'plus'}${i}`);
  });
}
function answer(value: string) { el<HTMLInputElement>('#ans').value = value; click('#btn-check'); }
function drag(source: string, target: string) {
  let payload = '';
  const dataTransfer = { setData(_type: string, value: string) { payload = value; }, getData() { return payload; }, effectAllowed: '' };
  for (const [selector, type] of [[source, 'dragstart'], [target, 'dragover'], [target, 'drop']]) {
    const event = new lab.window.Event(type, { bubbles: true, cancelable: true });
    Object.defineProperty(event, 'dataTransfer', { value: dataTransfer });
    el(selector).dispatchEvent(event);
  }
}
beforeEach(() => { errors = []; lab = openLab(); });
afterEach(() => { lab.window.close(); expect(errors).toEqual([]); });

describe('Smart Market Chương VII', () => {
  it('mở 4 bài, khóa trạm sau, yêu cầu mô hình và có đường quay về TMath', () => {
    expect(lab.window.document.querySelectorAll('#lessons-bar button')).toHaveLength(4);
    expect(lab.window.document.querySelectorAll('#stations-nav button:disabled')).toHaveLength(2);
    expect(el('.tmath-return-nav a').getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-7');
    answer('1,25');
    expect(saved()).toEqual([]);
    expect(el('#feedback').textContent).toContain('Bàn thực nghiệm chưa đúng');
    click('#lessons-bar button[onclick="openStation(10)"]');
    expect(el('#root').textContent).toContain('Giỏ trái cây');
    expect(lab.window.document.querySelector('script[src]')).toBeNull();
    expect(el('link[href="./tailwind.css"]')).not.toBeNull();
  });

  it.each([
    { index: 0, counts: [1, 2, 5], result: '1,25' },
    { index: 1, counts: [-5], result: '−2,5' },
    { index: 2, counts: [28, 27], result: 'AN' },
    { index: 3, counts: [15, 12], result: '1,35' },
    { index: 4, counts: [20, 65], result: '67,5' },
    { index: 5, counts: [4, 5], result: '5' },
    { index: 6, counts: [24, 2], result: '8' },
    { index: 7, counts: [5], result: '2,75' },
    { index: 8, counts: [5, 6], result: '51' },
    { index: 9, counts: [5], result: '18,5' },
    { index: 10, counts: [8, 12], result: '8/12' },
    { index: 11, counts: [20, 15], result: '170' },
    { index: 12, counts: [10, 4], result: '100' },
  ])('thao tác và hoàn thành trạm $index, ghi quy tắc vào sổ tay', ({ index, counts, result }) => {
    openStation(index); steps(counts);
    answer('9999'); expect(saved()).not.toContain(index);
    answer(result);
    expect(saved()).toContain(index);
    expect(el<HTMLButtonElement>('#btn-check').disabled).toBe(true);
    expect(el('#btn-next').classList.contains('hidden')).toBe(false);
    click('[onclick="openNotebook()"]');
    expect(el('#notebook-modal').classList.contains('hidden')).toBe(false);
    expect(el('#notebook-body').children).toHaveLength(index + 1);
    expect(el('#notebook-body').textContent).toContain('Bài');
  });

  it('kéo quả cân lên cân, kéo đúng giỏ trái cây và từ chối giỏ sai', () => {
    drag('[ondragstart*="ctrlIdx:0"]', '[ondrop="onScalePanDrop(event)"]');
    expect(el('#o0').textContent).toContain('1');
    openStation(10);
    drag('[ondragstart*="ctrlIdx:0"]', '[ondrop="onFruitBasketDrop(event, 1)"]');
    expect(el('#o1').textContent).toContain('0');
    drag('[ondragstart*="ctrlIdx:0"]', '[ondrop="onFruitBasketDrop(event, 0)"]');
    expect(el('#o0').textContent).toContain('1');
    drag('[ondragstart*="ctrlIdx:1"]', '[ondrop="onFruitBasketDrop(event, 1)"]');
    expect(el('#o1').textContent).toContain('1');
  });

  it('chạm đường đua để đặt hai xe đúng vị trí', () => {
    openStation(2);
    [280, 270].forEach((x, i) => {
      const track = el(`[onclick="onTrackClick(event, ${i})"]`);
      track.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 48 } as DOMRect);
      track.dispatchEvent(new lab.window.MouseEvent('click', { bubbles: true, clientX: x }));
    });
    answer('An'); expect(saved()).toContain(2);
  });

  it('chạm trực tiếp thước làm tròn và bảng giảm giá', () => {
    openStation(7);
    click('[onclick="setControlVal(0, 2.75)"]');
    answer('11/4'); expect(saved()).toContain(7);
    openStation(11);
    click('[onclick="setControlVal(0, 200)"]');
    click('[title="15%"]');
    answer('170'); expect(saved()).toContain(11);
  });

  it('chặn đáp án rỗng, mẫu bằng 0 và văn bản thừa; giới hạn điều khiển', () => {
    steps([1, 2, 5]);
    for (const invalid of ['', '5/0', '1,25 kg', '1,25abc']) {
      answer(invalid); expect(saved()).toEqual([]);
    }
    answer('5/4'); expect(saved()).toEqual([0]);
    click('[onclick="openStation(0, true)"]');
    expect(el('#o0').textContent).toContain('0');
    for (let i = 0; i < 12; i++) click('#plus1');
    expect(el('#o1').textContent).toContain('9');
    expect(el<HTMLButtonElement>('#plus1').disabled).toBe(true);
  });

  it('khôi phục tiến độ v1, mở khóa trạm và chỉ xóa khi xác nhận', () => {
    lab.window.close(); lab = openLab([0, 1, -1, 999, 1], true);
    expect(el('#progress-text').textContent).toContain('2/13');
    expect(lab.window.document.querySelectorAll('#stations-nav button:disabled')).toHaveLength(0);
    click('[onclick="openResetModal()"]'); click('[onclick="closeModal(\'reset-modal\')"]');
    expect(el('#progress-text').textContent).toContain('2/13');
    click('[onclick="openResetModal()"]'); click('[onclick="confirmResetAll()"]');
    expect(saved()).toEqual([]);
    expect(el('#progress-text').textContent).toContain('0/13');
    click('[onclick="openNotebook()"]');
    expect(el('#notebook-body').textContent).toContain('chưa có ghi chú');
  });

  it('mở chứng nhận đủ 13 trạm và giữ nguyên tên chứa dấu nháy khi xem lại', () => {
    const name = 'An "Trang" <img src=x onerror=alert(1)>';
    lab.window.close(); lab = openLab(Array.from({ length: 13 }, (_, i) => i), false, name);
    expect(el('#btn-cert-shortcut').classList.contains('hidden')).toBe(false);
    click('#btn-cert-shortcut');
    expect(el('#root').textContent).toContain('NHÀ MUA SẮM THÔNG MINH');
    expect(el<HTMLInputElement>('#cert-name').value).toBe(name);
    expect(lab.window.document.querySelector('#certificate-card img')).toBeNull();
    el<HTMLInputElement>('#cert-name').value = 'Nguyễn An';
    el('#cert-name').dispatchEvent(new lab.window.Event('input', { bubbles: true }));
    expect(lab.window.localStorage.getItem('tmath-smart-market-student')).toBe('Nguyễn An');
  });
});
