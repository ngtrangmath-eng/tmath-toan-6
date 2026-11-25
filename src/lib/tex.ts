// Văn bản TMath → HTML; công thức giữ nguyên để MathJax dựng (xem lib/mathjax.ts).
// Học liệu schema 3 viết bằng LaTeX: \textbf{}, \textit{}, \underline{}, \\ (xuống dòng), kí tự thoát \% \& \# \_ \{ \} \$.
// Vẫn đọc được cách viết cũ của website 0.1 và bộ sinh câu hỏi trò chơi: **đậm**, xuống dòng bằng \n.
// Cùng quy tắc với tmath-admin/preview/render.js (trang xem trước của giáo viên).

export function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
}

const TAGS: Record<string, string> = { textbf: 'strong', textit: 'em', emph: 'em', underline: 'u' };

function group(t: string, i: number): [string, number] {
  let depth = 0;
  for (let j = i; j < t.length; j++) {
    if (t[j] === '\\') { j++; continue; }
    if (t[j] === '{') depth++;
    else if (t[j] === '}' && --depth === 0) return [t.slice(i + 1, j), j + 1];
  }
  return [t.slice(i + 1), t.length];
}

/** Một đoạn văn → HTML an toàn (mọi kí tự HTML đều được thoát). */
export function texInline(t: string): string {
  let out = '';
  let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === '$') {
      const display = t[i + 1] === '$';
      const open = display ? 2 : 1;
      let j = i + open;
      while (j < t.length && !(t[j] === '$' && (!display || t[j + 1] === '$'))) j += t[j] === '\\' ? 2 : 1;
      if (j < t.length) {
        out += esc(t.slice(i, j + open));
        i = j + open;
        continue;
      }
    }
    if (c === '\\') {
      const n = t[i + 1];
      if (n === '\\') { out += '<br>'; i += 2; while (t[i] === ' ') i++; continue; }
      if (n === '$') { out += '\\$'; i += 2; continue; } // MathJax (processEscapes) hiện thành $
      if (n && '%&#_{}'.includes(n)) { out += esc(n); i += 2; continue; }
      const m = /^\\(textbf|textit|emph|underline)\s*\{/.exec(t.slice(i));
      if (m) {
        const [inner, end] = group(t, i + m[0].length - 1);
        const tag = TAGS[m[1]];
        out += `<${tag}>${texInline(inner)}</${tag}>`;
        i = end;
        continue;
      }
      if (t.startsWith('\\ldots', i)) { out += '…'; i += 6; continue; }
    }
    if (c === '*' && t[i + 1] === '*') {
      const j = t.indexOf('**', i + 2);
      if (j !== -1) { out += `<strong>${texInline(t.slice(i + 2, j))}</strong>`; i = j + 2; continue; }
    }
    if (c === '\n') { out += '<br>'; i++; continue; }
    out += esc(c);
    i++;
  }
  return out;
}

const IMG_LINE = /^!\[([^\]]*)\]\(((?:data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+)|(?:https:\/\/[^\s)]+))\)$/;

/**
 * Văn bản nhiều đoạn (mục tiêu, mở rộng, nội dung giáo viên soạn):
 *  - đoạn cách nhau bởi dòng trống;
 *  - \begin{itemize}\item …\end{itemize} (hoặc dòng bắt đầu "- " theo cách viết cũ);
 *  - \[ … \] hoặc $$ … $$ trên dòng riêng: công thức hiển thị;
 *  - ![mô tả](https://… hoặc data:image/…) trên dòng riêng: hình minh họa.
 */
export function texDoc(src: string): string {
  if (!src || !src.trim()) return '';
  const t = src.replace(/\r/g, '');
  let out = '';
  const re = /\\begin\{(itemize|enumerate)\}([\s\S]*?)\\end\{\1\}|\\\[([\s\S]*?)\\\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    out += legacyBlocks(t.slice(last, m.index));
    if (m[1]) {
      const tag = m[1] === 'enumerate' ? 'ol' : 'ul';
      const items = m[2].split(/\\item\b/).map((x) => x.trim()).filter(Boolean);
      out += `<${tag} class="blk-list">${items.map((x) => `<li>${texInline(x)}</li>`).join('')}</${tag}>`;
    } else {
      out += `<div class="tex-display-wrap">${esc(`\\[${m[3]}\\]`)}</div>`;
    }
    last = re.lastIndex;
  }
  return out + legacyBlocks(t.slice(last));
}

/** Phần không có môi trường LaTeX: đoạn văn, danh sách "- ", $$…$$, hình. */
function legacyBlocks(t: string): string {
  let out = '';
  let para: string[] = [];
  let list: string[] = [];
  const flushPara = () => { if (para.length) out += `<p>${texInline(para.join(' '))}</p>`; para = []; };
  const flushList = () => { if (list.length) out += `<ul class="blk-list">${list.map((l) => `<li>${texInline(l)}</li>`).join('')}</ul>`; list = []; };
  for (const raw of t.split('\n')) {
    const line = raw.trim();
    if (!line) { flushPara(); flushList(); continue; }
    const img = IMG_LINE.exec(line);
    if (img) {
      flushPara(); flushList();
      out += `<figure class="rich-figure"><img src="${esc(img[2])}" alt="${esc(img[1])}" loading="lazy">${img[1] ? `<figcaption>${esc(img[1])}</figcaption>` : ''}</figure>`;
      continue;
    }
    const display = /^\$\$(.+)\$\$$/.exec(line);
    if (display) { flushPara(); flushList(); out += `<div class="tex-display-wrap">${esc(`\\[${display[1]}\\]`)}</div>`; continue; }
    if (/^[-•]\s+/.test(line)) { flushPara(); list.push(line.replace(/^[-•]\s+/, '')); continue; }
    flushList();
    para.push(line);
  }
  flushPara();
  flushList();
  return out;
}

/** Chữ thuần để đọc to, đặt tiêu đề, tìm kiếm (bỏ lệnh LaTeX, giữ nội dung). */
export function texPlain(t: string): string {
  return t
    .replace(/\\(textbf|textit|emph|underline)\s*\{([^{}]*)\}/g, '$2')
    .replace(/\\\\\s*/g, ' ')
    .replace(/\\([%&#_{}$])/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\$/g, '');
}
