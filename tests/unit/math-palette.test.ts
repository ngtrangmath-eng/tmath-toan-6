import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { hasEmptyBox, mathSegments, PALETTE, tidyTex } from '../../src/components/math/palette';

describe('Bảng kí hiệu Toán kiểu MathType', () => {
  it('mọi nút đều vẽ được bằng KaTeX và có tên tiếng Việt', () => {
    for (const t of PALETTE) for (const it of t.items) {
      expect(it.name.length).toBeGreaterThan(1);
      for (const s of [it.show, it.tex.replace(/#\?|#0/g, '1')]) {
        expect(() => katex.renderToString(s, { throwOnError: true, strict: 'ignore' })).not.toThrow();
      }
    }
  });
  it('chuẩn hóa công thức gọn của khung công thức về dạng đầy đủ', () => {
    expect(tidyTex('\\frac34')).toBe('\\frac{3}{4}');
    expect(tidyTex('\\frac{12}5')).toBe('\\frac{12}{5}');
    expect(tidyTex('\\frac3{10}')).toBe('\\frac{3}{10}');
    expect(tidyTex('2^3+x_1')).toBe('2^{3}+x_{1}');
    expect(tidyTex('\\sqrt9\\cdot2')).toBe('\\sqrt{9}\\cdot2');
    expect(tidyTex('30^\\circ')).toBe('30^\\circ');
    expect(tidyTex('2,5+1,25')).toBe('2{,}5+1{,}25');
    expect(tidyTex('a$b')).toBe('ab');
  });
  it('phát hiện ô trống chưa điền', () => {
    expect(hasEmptyBox('\\frac{3}{\\placeholder{}}')).toBe(true);
    expect(hasEmptyBox('\\frac{3}{4}')).toBe(false);
  });
  it('tìm đúng vị trí các công thức trong bài làm (bỏ qua \\$)', () => {
    const t = 'Ta có $\\frac{3}{4}$ và giá \\$5, $2^{3}$';
    const s = mathSegments(t);
    expect(s.map((x) => x.tex)).toEqual(['\\frac{3}{4}', '2^{3}']);
    expect(t.slice(s[0].start, s[0].end)).toBe('$\\frac{3}{4}$');
  });
});
