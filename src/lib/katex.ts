// KaTeX chỉ dùng cho Ô BÀI LÀM của học sinh (bảng kí hiệu, khung công thức, bài làm hiển thị):
// vẽ ngay lập tức, không cần mạng, cùng cú pháp với khung công thức MathLive.
// Học liệu của giáo viên vẫn hiển thị bằng MathJax (components/MathText.tsx).
import katex from 'katex';
import { createElement } from 'react';

const cache = new Map<string, string>();

export function renderTex(tex: string, display: boolean): string {
  const key = (display ? 'D' : 'I') + tex;
  let html = cache.get(key);
  if (html === undefined) {
    // trust:false chặn lệnh nhúng liên kết/HTML; KaTeX tự thoát kí tự đặc biệt.
    html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', trust: false, output: 'html' });
    cache.set(key, html);
  }
  return html;
}

/** Công thức của học sinh (KaTeX). */
export function KTeX({ tex, display = false }: { tex: string; display?: boolean }) {
  return createElement('span', { className: display ? 'tex-display' : undefined, dangerouslySetInnerHTML: { __html: renderTex(tex, display) } });
}
