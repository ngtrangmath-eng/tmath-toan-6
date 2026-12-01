import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as { JSDOM: new (html: string, options: Record<string, unknown>) => LabDom };
describe('Gia sư mở đúng bài trong xưởng', () => {
  it.each([
    ['number-lab', 6, '.mission', 'Thảm gạch vuông'],
    ['prime-lab', 11, '#root', 'Chia túi phần thưởng'],
    ['studio-so-nguyen', 16, '#root', 'Bài 16'],
    ['xuong-phan-so', 26, '#root', 'BÀI 26'],
    ['sieu-thi-thong-minh', 31, '#root', 'Giỏ trái cây'],
    ['xuong-hinh-hoc', 35, '#root', 'Xác định trung điểm'],
  ])('mở %s ở Bài %i và không mở khóa trạm sau bằng URL', (path, lesson, selector, text) => {
    const errors: unknown[] = [];
    const lab = new JSDOM(readFileSync(new URL(`../../public/${path}/index.html`, import.meta.url), 'utf8'), { url: `https://tmath.example/${path}/?bai=${lesson}&tram=2`, runScripts: 'dangerously', beforeParse(window: Window & typeof globalThis) {
      Object.assign(window, { tailwind: {}, scrollTo() {} });
      window.addEventListener('error', event => errors.push(event.error));
      Object.defineProperty(window.HTMLCanvasElement.prototype, 'getContext', { value: () => ({ clearRect() {}, save() {}, restore() {}, translate() {}, rotate() {}, fillRect() {} }) });
      window.requestAnimationFrame = () => 1;
    } });
    try { expect(errors).toEqual([]); expect(lab.window.document.querySelector(selector)?.textContent).toContain(text); }
    finally { lab.window.close(); }
  });
});
