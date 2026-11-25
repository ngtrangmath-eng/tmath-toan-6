// Dựng công thức bằng MathJax 3 (nạp trong index.html). Gom các phần tử cần dựng rồi dựng một lần mỗi khung hình.
// Không có MathJax (kiểm thử, mất mạng): công thức hiện ở dạng chữ LaTeX, trang vẫn dùng được.

interface MathJaxApi {
  startup: { promise: Promise<void> };
  typesetPromise(els: HTMLElement[]): Promise<void>;
  typesetClear(els: HTMLElement[]): void;
}

declare global {
  interface Window { MathJax?: Partial<MathJaxApi> & Record<string, unknown> }
}

const pending = new Set<HTMLElement>();
let scheduled = false;

function api(): MathJaxApi | null {
  const mj = typeof window !== 'undefined' ? window.MathJax : undefined;
  return mj && typeof mj.typesetPromise === 'function' ? (mj as MathJaxApi) : null;
}

async function flush() {
  scheduled = false;
  const mj = api();
  if (!mj) return; // chưa nạp xong: sự kiện 'tmath-mathjax' sẽ gọi lại
  await mj.startup.promise;
  const els = [...pending].filter((e) => e.isConnected);
  pending.clear();
  if (!els.length) return;
  try {
    mj.typesetClear(els);
    await mj.typesetPromise(els);
  } catch {
    /* công thức lỗi: MathJax tự hiện chữ đỏ tại chỗ, không làm hỏng trang */
  }
  for (const e of els) e.classList.remove('tex-pending');
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (f: () => void) => setTimeout(f, 0))(() => void flush());
}

export function typeset(el: HTMLElement | null) {
  if (!el || typeof window === 'undefined') return;
  if (!/[$\\]/.test(el.textContent ?? '')) return; // không có công thức
  pending.add(el);
  if (api()) schedule();
  else el.classList.add('tex-pending');
}

if (typeof window !== 'undefined') {
  window.addEventListener('tmath-mathjax', () => {
    document.querySelectorAll<HTMLElement>('.tex-pending').forEach((e) => pending.add(e));
    schedule();
  });
  // MathJax không tải được (mất mạng, bị chặn): sau 6 giây bỏ làm mờ, để chữ LaTeX vẫn đọc được.
  setTimeout(() => { if (!api()) document.querySelectorAll('.tex-pending').forEach((e) => e.classList.remove('tex-pending')); }, 6000);
}
