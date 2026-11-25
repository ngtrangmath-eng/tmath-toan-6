import { memo, useLayoutEffect, useRef } from 'react';
import { esc, texDoc, texInline } from '../lib/tex';
import { typeset } from '../lib/mathjax';

/** HTML đã thoát an toàn (lib/tex) + dựng công thức bằng MathJax sau khi gắn vào trang. */
function Html({ html, as: Tag = 'span', className }: { html: string; as?: 'span' | 'div'; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => typeset(ref.current), [html]);
  return <Tag ref={ref as never} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Công thức riêng lẻ (không có dấu $). */
export function TeX({ tex, display = false }: { tex: string; display?: boolean }) {
  return <Html html={esc(display ? `\\[${tex}\\]` : `\\(${tex}\\)`)} className={display ? 'tex-display' : 'tex'} />;
}

/** Một đoạn chữ có công thức $…$ (LaTeX, hoặc **đậm** kiểu cũ). */
export const MathText = memo(function MathText({ text }: { text: string }) {
  return <Html html={texInline(text ?? '')} className="tex" />;
});

/** Văn bản nhiều đoạn: mục tiêu, mở rộng kiến thức, nội dung giáo viên soạn. */
export function RichText({ source }: { source: string }) {
  return <Html as="div" html={texDoc(source ?? '')} className="rich" />;
}
