// Bảng kí hiệu Toán học kiểu MathType cho THCS (ưu tiên lớp 6).
// show: công thức để vẽ nút (KaTeX). tex: chèn vào khung công thức (#? = ô trống, #0 = phần đang chọn).
// text: nếu có, chèn thẳng vào bài làm dạng chữ Unicode khi chưa mở khung công thức (dễ đọc, không cần $…$).

export interface PaletteItem {
  name: string;
  show: string;
  tex: string;
  text?: string;
}

export interface PaletteTab {
  id: string;
  label: string;
  items: PaletteItem[];
}

const B = '\\square';

export const PALETTE: PaletteTab[] = [
  {
    id: 'thuong-dung',
    label: 'Thường dùng',
    items: [
      { name: 'phân số', show: `\\dfrac{${B}}{${B}}`, tex: '\\frac{#0}{#?}' },
      { name: 'lũy thừa', show: `${B}^{${B}}`, tex: '#0^{#?}' },
      { name: 'căn bậc hai', show: `\\sqrt{${B}}`, tex: '\\sqrt{#0}' },
      { name: 'ngoặc tròn', show: `(${B})`, tex: '\\left(#0\\right)' },
      { name: 'nhân', show: '\\cdot', tex: '\\cdot ', text: ' · ' },
      { name: 'chia', show: ':', tex: ':', text: ' : ' },
      { name: 'khác', show: '\\ne', tex: '\\ne ', text: ' ≠ ' },
      { name: 'nhỏ hơn hoặc bằng', show: '\\le', tex: '\\le ', text: ' ≤ ' },
      { name: 'lớn hơn hoặc bằng', show: '\\ge', tex: '\\ge ', text: ' ≥ ' },
      { name: 'thuộc', show: '\\in', tex: '\\in ', text: ' ∈ ' },
      { name: 'không thuộc', show: '\\notin', tex: '\\notin ', text: ' ∉ ' },
      { name: 'chia hết', show: '\\vdots', tex: '\\vdots ', text: ' ⋮ ' },
      { name: 'suy ra', show: '\\Rightarrow', tex: '\\Rightarrow ', text: ' ⇒ ' },
      { name: 'độ', show: `${B}^\\circ`, tex: '#0^\\circ', text: '°' },
      { name: 'ước chung lớn nhất', show: '\\text{ƯCLN}', tex: '\\text{ƯCLN}\\left(#?;#?\\right)', text: 'ƯCLN( ; )' },
      { name: 'bội chung nhỏ nhất', show: '\\text{BCNN}', tex: '\\text{BCNN}\\left(#?;#?\\right)', text: 'BCNN( ; )' },
    ],
  },
  {
    id: 'phep-toan',
    label: 'Phép toán',
    items: [
      { name: 'cộng', show: '+', tex: '+', text: ' + ' },
      { name: 'trừ', show: '-', tex: '-', text: ' − ' },
      { name: 'nhân (dấu chấm)', show: '\\cdot', tex: '\\cdot ', text: ' · ' },
      { name: 'nhân (dấu nhân)', show: '\\times', tex: '\\times ', text: ' × ' },
      { name: 'chia', show: ':', tex: ':', text: ' : ' },
      { name: 'chia (dấu ÷)', show: '\\div', tex: '\\div ', text: ' ÷ ' },
      { name: 'cộng trừ', show: '\\pm', tex: '\\pm ', text: ' ± ' },
      { name: 'bằng', show: '=', tex: '=', text: ' = ' },
      { name: 'khác', show: '\\ne', tex: '\\ne ', text: ' ≠ ' },
      { name: 'xấp xỉ', show: '\\approx', tex: '\\approx ', text: ' ≈ ' },
      { name: 'nhỏ hơn', show: '<', tex: '<', text: ' < ' },
      { name: 'lớn hơn', show: '>', tex: '>', text: ' > ' },
      { name: 'nhỏ hơn hoặc bằng', show: '\\le', tex: '\\le ', text: ' ≤ ' },
      { name: 'lớn hơn hoặc bằng', show: '\\ge', tex: '\\ge ', text: ' ≥ ' },
      { name: 'chia hết', show: '\\vdots', tex: '\\vdots ', text: ' ⋮ ' },
      { name: 'không chia hết', show: '\\not\\vdots', tex: '\\not\\vdots ', text: ' ⋮̸ ' },
      { name: 'phần trăm', show: `${B}\\%`, tex: '#0\\%', text: '%' },
      { name: 'vô cực', show: '\\infty', tex: '\\infty ', text: '∞' },
    ],
  },
  {
    id: 'phan-so',
    label: 'Phân số – Lũy thừa',
    items: [
      { name: 'phân số', show: `\\dfrac{${B}}{${B}}`, tex: '\\frac{#0}{#?}' },
      { name: 'hỗn số', show: `${B}\\dfrac{${B}}{${B}}`, tex: '#?\\frac{#?}{#?}' },
      { name: 'lũy thừa', show: `${B}^{${B}}`, tex: '#0^{#?}' },
      { name: 'bình phương', show: `${B}^{2}`, tex: '#0^{2}' },
      { name: 'lập phương', show: `${B}^{3}`, tex: '#0^{3}' },
      { name: 'chỉ số dưới', show: `${B}_{${B}}`, tex: '#0_{#?}' },
      { name: 'lũy thừa của ngoặc', show: `(${B})^{${B}}`, tex: '\\left(#0\\right)^{#?}' },
      { name: 'lũy thừa của 10', show: `10^{${B}}`, tex: '10^{#?}' },
      { name: 'căn bậc hai', show: `\\sqrt{${B}}`, tex: '\\sqrt{#0}' },
      { name: 'căn bậc n', show: `\\sqrt[${B}]{${B}}`, tex: '\\sqrt[#?]{#0}' },
      { name: 'số thập phân vô hạn tuần hoàn', show: `${B}{,}(${B})`, tex: '#?{,}\\left(#?\\right)' },
      { name: 'giá trị tuyệt đối', show: `|${B}|`, tex: '\\left|#0\\right|' },
    ],
  },
  {
    id: 'ngoac',
    label: 'Ngoặc',
    items: [
      { name: 'ngoặc tròn', show: `(${B})`, tex: '\\left(#0\\right)' },
      { name: 'ngoặc vuông', show: `[${B}]`, tex: '\\left[#0\\right]' },
      { name: 'ngoặc nhọn', show: `\\{${B}\\}`, tex: '\\left\\{#0\\right\\}' },
      { name: 'giá trị tuyệt đối', show: `|${B}|`, tex: '\\left|#0\\right|' },
      { name: 'ba loại ngoặc lồng nhau', show: `\\{[(${B})]\\}`, tex: '\\left\\{\\left[\\left(#0\\right)\\right]\\right\\}' },
      { name: 'tập hợp liệt kê phần tử', show: `\\{${B};${B};${B}\\}`, tex: '\\left\\{#?;#?;#?\\right\\}' },
    ],
  },
  {
    id: 'tap-hop',
    label: 'Tập hợp',
    items: [
      { name: 'thuộc', show: '\\in', tex: '\\in ', text: ' ∈ ' },
      { name: 'không thuộc', show: '\\notin', tex: '\\notin ', text: ' ∉ ' },
      { name: 'tập con', show: '\\subset', tex: '\\subset ', text: ' ⊂ ' },
      { name: 'không là tập con', show: '\\not\\subset', tex: '\\not\\subset ', text: ' ⊄ ' },
      { name: 'tập con hoặc bằng', show: '\\subseteq', tex: '\\subseteq ', text: ' ⊆ ' },
      { name: 'tập rỗng', show: '\\varnothing', tex: '\\varnothing ', text: '∅' },
      { name: 'hợp', show: '\\cup', tex: '\\cup ', text: ' ∪ ' },
      { name: 'giao', show: '\\cap', tex: '\\cap ', text: ' ∩ ' },
      { name: 'tập số tự nhiên', show: '\\mathbb{N}', tex: '\\mathbb{N}', text: 'ℕ' },
      { name: 'tập số tự nhiên khác 0', show: '\\mathbb{N}^*', tex: '\\mathbb{N}^*', text: 'ℕ*' },
      { name: 'tập số nguyên', show: '\\mathbb{Z}', tex: '\\mathbb{Z}', text: 'ℤ' },
      { name: 'tập số hữu tỉ', show: '\\mathbb{Q}', tex: '\\mathbb{Q}', text: 'ℚ' },
      { name: 'tập số thực', show: '\\mathbb{R}', tex: '\\mathbb{R}', text: 'ℝ' },
      { name: 'tập hợp liệt kê phần tử', show: `\\{${B};${B};${B}\\}`, tex: '\\left\\{#?;#?;#?\\right\\}' },
      { name: 'tập hợp theo tính chất', show: `\\{x\\in${B}\\mid ${B}\\}`, tex: '\\left\\{x\\in#?\\mid #?\\right\\}' },
    ],
  },
  {
    id: 'hinh-hoc',
    label: 'Hình học',
    items: [
      { name: 'góc', show: `\\widehat{${B}}`, tex: '\\widehat{#0}' },
      { name: 'kí hiệu góc', show: '\\angle', tex: '\\angle ', text: '∠' },
      { name: 'tam giác', show: '\\triangle', tex: '\\triangle ', text: '△' },
      { name: 'đoạn thẳng', show: `\\overline{${B}}`, tex: '\\overline{#0}' },
      { name: 'vuông góc', show: '\\perp', tex: '\\perp ', text: ' ⊥ ' },
      { name: 'song song', show: '\\parallel', tex: '\\parallel ', text: ' ∥ ' },
      { name: 'độ', show: `${B}^\\circ`, tex: '#0^\\circ', text: '°' },
      { name: 'số pi', show: '\\pi', tex: '\\pi ', text: 'π' },
      { name: 'đồng dạng', show: '\\backsim', tex: '\\backsim ', text: ' ∽ ' },
      { name: 'xăng-ti-mét vuông', show: '\\text{cm}^2', tex: '\\text{cm}^2', text: 'cm²' },
      { name: 'mét vuông', show: '\\text{m}^2', tex: '\\text{m}^2', text: 'm²' },
      { name: 'xăng-ti-mét khối', show: '\\text{cm}^3', tex: '\\text{cm}^3', text: 'cm³' },
    ],
  },
  {
    id: 'khac',
    label: 'Khác',
    items: [
      { name: 'suy ra', show: '\\Rightarrow', tex: '\\Rightarrow ', text: ' ⇒ ' },
      { name: 'tương đương', show: '\\Leftrightarrow', tex: '\\Leftrightarrow ', text: ' ⇔ ' },
      { name: 'mũi tên', show: '\\to', tex: '\\to ', text: ' → ' },
      { name: 'với mọi', show: '\\forall', tex: '\\forall ', text: '∀' },
      { name: 'tồn tại', show: '\\exists', tex: '\\exists ', text: '∃' },
      { name: 'vì', show: '\\because', tex: '\\because ', text: '∵ ' },
      { name: 'nên', show: '\\therefore', tex: '\\therefore ', text: '∴ ' },
      { name: 'ước của', show: `\\text{Ư}(${B})`, tex: '\\text{Ư}\\left(#?\\right)', text: 'Ư( )' },
      { name: 'bội của', show: `\\text{B}(${B})`, tex: '\\text{B}\\left(#?\\right)', text: 'B( )' },
      { name: 'ước chung', show: '\\text{ƯC}', tex: '\\text{ƯC}\\left(#?;#?\\right)', text: 'ƯC( ; )' },
      { name: 'bội chung', show: '\\text{BC}', tex: '\\text{BC}\\left(#?;#?\\right)', text: 'BC( ; )' },
      { name: 'an-pha', show: '\\alpha', tex: '\\alpha ', text: 'α' },
      { name: 'bê-ta', show: '\\beta', tex: '\\beta ', text: 'β' },
      { name: 'đen-ta', show: '\\Delta', tex: '\\Delta ', text: 'Δ' },
    ],
  },
];

/** Vị trí các công thức $…$ trong bài làm (theo cùng quy tắc với MathText). */
export function mathSegments(text: string): { start: number; end: number; tex: string }[] {
  const out: { start: number; end: number; tex: string }[] = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') { i += 2; continue; }
    if (text[i] === '$') {
      let j = i + 1;
      while (j < text.length && !(text[j] === '$' && text[j - 1] !== '\\')) j++;
      if (j < text.length) { out.push({ start: i, end: j + 1, tex: text.slice(i + 1, j) }); i = j + 1; continue; }
    }
    i++;
  }
  return out;
}

/** Chuẩn hóa LaTeX lấy từ khung công thức trước khi chèn vào bài làm. */
export function tidyTex(tex: string): string {
  return tex
    .replace(/\$/g, '')                    // không cho kí tự $ làm vỡ bài làm
    .replace(/(\d),(\d)/g, '$1{,}$2')      // 2,5 – dấu phẩy thập phân không bị giãn cách
    .replace(/\\placeholder(\[[^\]]*\])?\{\}/g, '\\square')
    // MathLive viết gọn \frac34, 2^3, \sqrt9 – đổi về dạng đầy đủ \frac{3}{4}, 2^{3}, \sqrt{9} cho dễ đọc, dễ chấm
    .replace(/\\([dt]?frac)([0-9a-zA-Z])([0-9a-zA-Z])/g, '\\$1{$2}{$3}')
    .replace(/\\([dt]?frac)\{([^{}]*)\}([0-9a-zA-Z])/g, '\\$1{$2}{$3}')
    .replace(/\\([dt]?frac)([0-9a-zA-Z])\{/g, '\\$1{$2}{')
    .replace(/\\sqrt([0-9a-zA-Z])/g, '\\sqrt{$1}')
    .replace(/([\^_])([0-9a-zA-Z])/g, '$1{$2}')
    .trim();
}

export function hasEmptyBox(tex: string): boolean {
  return /\\placeholder|\\square/.test(tex);
}
