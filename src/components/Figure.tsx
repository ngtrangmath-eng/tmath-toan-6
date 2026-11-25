import { memo, useEffect, useState, useSyncExternalStore } from 'react';
import { assetOf, figureOf, onRegistryChange, resolveAsset, tikzjaxSettings } from '../content/registry';

let version = 0;
onRegistryChange(() => { version++; });
const useRegistry = () => useSyncExternalStore(onRegistryChange, () => version);

/** Ảnh/hình SVG theo mã tài sản (Drive, tệp đóng gói hoặc lấy qua máy chủ). */
export function AssetImage({ id, alt, style }: { id: string; alt: string; style?: React.CSSProperties }) {
  useRegistry();
  const a = assetOf(id);
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    if (!a) return;
    Promise.resolve(resolveAsset(a)).then((u) => { if (live) setSrc(u || null); }, () => { if (live) setSrc(null); });
    return () => { live = false; };
  }, [a]);
  if (!a) return null;
  return src ? <img src={src} alt={alt} loading="lazy" style={style} /> : <span className="fig-loading" aria-label="Đang tải hình" />;
}

/**
 * Hình vẽ TikZ. Hình chỉ có kí hiệu Toán: TikZJax dựng ngay trên trình duyệt (thẻ script type="text/tikz").
 * Hình có chữ tiếng Việt: ảnh SVG dựng sẵn (TikZJax không có phông tiếng Việt).
 */
export const Figure = memo(function Figure({ id }: { id: string }) {
  useRegistry();
  const f = figureOf(id);
  if (!f) return <figure className="blk-figure"><span className="fig-loading" aria-label="Đang tải hình" /></figure>;
  if (f.engine === 'svg' && f.asset) return <figure className="blk-figure"><AssetImage id={f.asset} alt="Hình vẽ minh họa cho nội dung bên cạnh" /></figure>;
  const tz = tikzjaxSettings();
  const src = `${tz.preamble}\n${f.tikz}`.replace(/<\/script/gi, '<\\/script');
  // React không đụng vào nội dung bên trong sau khi gắn; TikZJax thay thẻ script bằng hình SVG.
  const html = `<script type="text/tikz" data-tikz-libraries="${tz.libraries.join(',')}" data-tex-packages='{"amsmath":"","amssymb":""}'>${src}</script>`;
  return <figure className="blk-figure tikz" role="img" aria-label="Hình vẽ minh họa cho nội dung bên cạnh" dangerouslySetInnerHTML={{ __html: html }} />;
});
