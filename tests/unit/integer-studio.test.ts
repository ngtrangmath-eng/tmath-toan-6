import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface StudioDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => StudioDom;
};
const html = readFileSync(new URL('../../public/studio-so-nguyen/index.html', import.meta.url), 'utf8');
let studio: StudioDom;
function openStudio(progress?: string, key = 'tmathChapter3PastelV1') {
  return new JSDOM(html, {
    url: 'https://tmath.example/studio-so-nguyen/', runScripts: 'dangerously', pretendToBeVisual: true,
    beforeParse(window: Window) {
      Object.assign(window, { tailwind: {}, scrollTo: () => {} });
      if (progress) window.localStorage.setItem(key, progress);
    },
  });
}
const button = (selector: string) => studio.window.document.querySelector<HTMLButtonElement>(selector)!;
const progress = () => studio.window.document.querySelector('#progress-text')?.textContent;
beforeEach(() => { studio = openStudio(); });
afterEach(() => { studio.window.close(); });

describe('TMath Studio – Thành phố Số nguyên', () => {
  it('mở được 5 bài học, khóa trạm kế tiếp và có đường quay về đúng chương', () => {
    expect(studio.window.document.querySelector('.tmath-return-nav a')?.getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-3');
    expect(studio.window.document.querySelectorAll('#lesson-map button')).toHaveLength(5);
    expect(studio.window.document.querySelectorAll('#station-map button')).toHaveLength(3);
    expect(studio.window.document.querySelectorAll('#station-map button:disabled')).toHaveLength(2);
    const lesson17 = [...studio.window.document.querySelectorAll<HTMLButtonElement>('#lesson-map button')].find((b) => b.textContent?.includes('Bài 17'))!;
    lesson17.click();
    expect(studio.window.document.querySelector('#root')?.textContent).toContain('Bài 17');
    expect(progress()).toBe('0/26 trạm');
  });

  it('yêu cầu thao tác mô hình, chấm kết quả và khôi phục trạm tiếp theo', () => {
    const answer = studio.window.document.querySelector<HTMLInputElement>('#result')!;
    answer.value = '-3';
    button('[onclick="check()"]').click();
    expect(progress()).toBe('0/26 trạm');
    expect(studio.window.document.querySelector('#feedback')?.textContent).toContain('chưa hoàn thành thao tác');
    for (let i = 0; i < 3; i++) button('[onclick="act(\'x\', -1)"]').click();
    answer.value = '-2';
    button('[onclick="check()"]').click();
    expect(progress()).toBe('0/26 trạm');
    answer.value = '−3';
    button('[onclick="check()"]').click();
    button('[onclick="check()"]').click();
    expect(progress()).toBe('1/26 trạm');
    const saved = studio.window.localStorage.getItem('tmathChapter3PastelV1')!;
    expect(JSON.parse(saved)).toEqual([0]);
    button('#btn-next').click();
    expect(studio.window.document.querySelector('#root')?.textContent).toContain('Trạm khí tượng');
    studio.window.close();
    studio = openStudio(saved);
    expect(progress()).toBe('1/26 trạm');
    expect(studio.window.document.querySelector('#root')?.textContent).toContain('Trạm khí tượng');
  });

  it('giữ dữ liệu bản cũ, loại bỏ giá trị sai và chỉ đặt lại khi xác nhận', () => {
    studio.window.close();
    studio = openStudio('[0,0,1,999,-1,"x"]', 'tmathChapter3UnifiedV1');
    expect(progress()).toBe('2/26 trạm');
    button('[onclick="openResetModal()"]').click();
    button('[onclick="closeResetModal()"]').click();
    expect(progress()).toBe('2/26 trạm');
    button('[onclick="openResetModal()"]').click();
    button('[onclick="confirmResetAll()"]').click();
    expect(progress()).toBe('0/26 trạm');
    expect(studio.window.localStorage.getItem('tmathChapter3PastelV1')).toBe('[]');
  });

  it('hiện chứng nhận khi đã hoàn thành 26 trạm', () => {
    studio.window.close();
    studio = openStudio(JSON.stringify(Array.from({ length: 26 }, (_, i) => i)));
    button('[onclick="showCertificate()"]').click();
    expect(progress()).toBe('26/26 trạm');
    expect(studio.window.document.querySelector('#cert-name')).not.toBeNull();
    expect(studio.window.document.querySelector('#root')?.textContent).toContain('Nhà khám phá Số nguyên');
    expect(studio.window.document.querySelector('#root')?.textContent).toContain('26/26 trạm');
  });
});
