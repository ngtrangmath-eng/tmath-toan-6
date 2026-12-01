import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

interface LabDom { window: Window & typeof globalThis }
const { JSDOM } = createRequire(import.meta.url)('jsdom') as {
  JSDOM: new (html: string, options: Record<string, unknown>) => LabDom;
};
const html = readFileSync(new URL('../../public/xuong-hinh-hoc/index.html', import.meta.url), 'utf8');
const migrations = ['tmath-mid-fixed-v2', 'tmath-ray-case-v1', 'tmath-angle-drag-v1', 'tmath-mid-split-v4', 'tmath-mid-measure-v5', 'tmath-segment-draw-v1'];
let lab: LabDom;
function openLab(done: number[] = []) {
  return new JSDOM(html, {
    url: 'https://tmath.example/xuong-hinh-hoc/', runScripts: 'dangerously',
    beforeParse(window: Window & typeof globalThis) {
      window.confirm = () => false;
      window.localStorage.setItem('tmath-drawing-1', JSON.stringify(done));
      migrations.forEach(key => window.localStorage.setItem(key, '1'));
      // Identity SVG coordinates let unit tests dispatch drawing gestures without a layout engine.
      Object.assign(window.SVGElement.prototype, {
        createSVGPoint() { return { x: 0, y: 0, matrixTransform() { return { x: this.x, y: this.y }; } }; },
        getScreenCTM() { return { inverse() { return {}; } }; },
        setPointerCapture() {},
      });
    },
  });
}
const el = <T extends Element = HTMLElement>(selector: string) => lab.window.document.querySelector<T>(selector)!;
const click = (selector: string) => el<HTMLButtonElement>(selector).click();
const saved = (): number[] => JSON.parse(lab.window.localStorage.getItem('tmath-drawing-1')!);
const fill = (selector: string, value: string) => { el<HTMLInputElement>(selector).value = value; };
function openStation(index: number) {
  lab.window.close();
  lab = openLab(Array.from({ length: index }, (_, i) => i));
  click(`#lessonMap button[onclick="openStation(${index - index % 2})"]`);
  click(`#map button[onclick="openStation(${index})"]`);
}
function normalAnswer(value: string) { fill('#answer', value); click('#check'); }
function gesture(selector: string, type: string, x: number, y: number) {
  el(selector).dispatchEvent(new lab.window.MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y }));
}
function drawStroke(x1: number, y1: number, x2: number, y2: number) {
  gesture('#midSvg', 'pointerdown', x1, y1);
  gesture('#midSvg', 'pointermove', x2, y2);
  gesture('#midSvg', 'pointerup', x2, y2);
}
function measureSegment() {
  gesture('[data-ruler]', 'pointerdown', 65, 280);
  gesture('#midSvg', 'pointermove', 100, 145);
  gesture('#midSvg', 'pointerup', 100, 145);
}
function checkMid() { click('#midSide button.primary'); }
function angleAnswer(degrees: number) {
  click('[onclick="hintMeasure()"]');
  click('[onclick="hintMeasure()"]');
  fill('#answer', String(degrees));
  const kind = degrees < 90 ? 'Góc nhọn' : degrees === 90 ? 'Góc vuông' : degrees < 180 ? 'Góc tù' : 'Góc bẹt';
  click(`[onclick="pickKind('${kind}',this)"]`);
  click('#check');
}
beforeEach(() => { lab = openLab(); });
afterEach(() => { lab.window.close(); });

describe('Drawing Lab Chương VIII', () => {
  it('mở 6 bài, khóa trạm sau, yêu cầu thao tác và có đường quay về Chương VIII', () => {
    expect(lab.window.document.querySelectorAll('#lessonMap button')).toHaveLength(6);
    expect(lab.window.document.querySelectorAll('#map button:disabled')).toHaveLength(1);
    expect(el('.tmath-return-nav a').getAttribute('href')).toBe('../#/tu-hoc?chuong=chuong-8');
    normalAnswer('1');
    expect(saved()).toEqual([]);
    click('#lessonMap button[onclick="openStation(10)"]');
    expect(el('#root').textContent).toContain('BÀI 37');
  });

  it.each([0, 1, 2, 3, 8, 9])('thao tác và chấm được trạm %i, giữ đúng chữ hoa/thường trong tên tia', index => {
    openStation(index);
    if (index === 0 || index === 1) {
      ['A', 'B', ...(index === 1 ? ['C'] : [])].forEach(p => click(`#tools button[onclick="pick('${p}')"]`));
      if (index === 0) click('#tools button:last-child');
    } else if (index === 2) {
      for (let i = 0; i < 4; i++) click('#tools button:last-child');
    } else if (index === 3) click('#tools button:last-child');
    else {
      for (let i = 0; i < (index === 9 ? 4 : 1); i++) click('#tools button:nth-child(2)');
      if (index === 8) click('#tools button:nth-child(3)');
    }
    normalAnswer(index === 3 ? 'OX' : index === 9 ? 'OY' : 'sai');
    expect(saved()).not.toContain(index);
    normalAnswer(({ 0: '1', 1: '3', 2: 'B', 3: 'Ox', 8: 'O', 9: 'Oy' } as Record<number, string>)[index]);
    expect(saved()).toContain(index);
    expect(el<HTMLButtonElement>('#check').disabled).toBe(true);
    expect(el<HTMLButtonElement>('#next').hidden).toBe(false);
  });

  it.each([4, 6])('yêu cầu đặt thước và đo đúng trước khi hoàn thành trạm %i', index => {
    openStation(index);
    fill('#midAns', index === 4 ? '6' : '5');
    checkMid();
    expect(saved()).not.toContain(index);
    measureSegment();
    if (index === 6) {
      fill('#midLength', '10'); fill('#midRight', '5');
      click('[onclick="midTool(\'point\')"]');
      gesture('#midSvg', 'pointerdown', 200, 145);
      checkMid();
      expect(saved()).not.toContain(index);
      gesture('#midSvg', 'pointerdown', 275, 145);
    }
    checkMid();
    expect(saved()).toContain(index);
    expect(el<HTMLButtonElement>('#midNext').hidden).toBe(false);
  });

  it.each([5, 7])('vẽ đúng đoạn thẳng và kí hiệu trung điểm ở trạm %i', index => {
    openStation(index);
    fill('#midAns', index === 5 ? '9' : '6');
    checkMid();
    expect(saved()).not.toContain(index);
    click('[onclick="midTool(\'draw\')"]');
    drawStroke(65, 280, index === 5 ? 380 : 485, 280);
    if (index === 7) {
      click('[onclick="midTool(\'point\')"]');
      gesture('#midSvg', 'pointerdown', 275, 280);
      checkMid();
      expect(saved()).not.toContain(index);
      click('[onclick="midTool(\'mark\')"]');
      drawStroke(170, 270, 170, 290);
      drawStroke(380, 270, 380, 290);
    }
    checkMid();
    expect(saved()).toContain(index);
  });

  it.each([10, 11])('đặt thước, phân loại đủ bốn góc và hoàn thành trạm %i', index => {
    openStation(index);
    click('[onclick="tabMeasure(\'practice\')"]');
    click('[onclick="chooseLevel(2)"]');
    fill('#answer', '125');
    click('[onclick="pickKind(\'Góc tù\',this)"]');
    click('#check');
    expect(el('#measuremsg').textContent).toContain('đặt đúng tâm');
    for (const degrees of [125, 35, 105, 175]) {
      angleAnswer(degrees);
      expect(el('#measuremsg').textContent).toContain('Chính xác');
      (el('#measuremsg').nextElementSibling as HTMLButtonElement).click();
    }
    expect(saved()).toContain(index);
    expect(el('#feedback').textContent).toContain('4 góc');
  });

  it('đo góc đồng hồ 8, 9, 6, 2 giờ và chuyển sang luyện tập', () => {
    openStation(10);
    click('[onclick="tabMeasure(\'clock\')"]');
    for (const degrees of [120, 90, 180, 60]) {
      angleAnswer(degrees);
      expect(el('#measuremsg').textContent).toContain('Chính xác');
      (el('#measuremsg').nextElementSibling as HTMLButtonElement).click();
    }
    expect(el('#measureSide').textContent).toContain('Luyện tập đo góc');
    expect(saved()).not.toContain(10);
  });

  it('khôi phục tiến độ, cấp chứng nhận đủ 12 trạm và chỉ đặt lại khi đồng ý', () => {
    lab.window.close(); lab = openLab(Array.from({ length: 12 }, (_, i) => i));
    expect(el('#progress').textContent).toContain('12/12');
    click('[onclick="resetAll()"]');
    expect(saved()).toHaveLength(12);
    click('#tools button[onclick="pick(\'A\')"]');
    click('#tools button[onclick="pick(\'B\')"]');
    click('#tools button:last-child'); normalAnswer('1'); click('#next');
    expect(el('#root').textContent).toContain('NHÀ KHÁM PHÁ HÌNH HỌC');
    lab.window.confirm = () => true; click('[onclick="resetAll()"]');
    expect(saved()).toEqual([]);
    expect(el('#progress').textContent).toContain('0/12');
  });
});
