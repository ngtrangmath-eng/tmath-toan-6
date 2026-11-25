// Hình vẽ và ảnh của học liệu đang dùng. Bộ dữ liệu (LocalApi hoặc GasApi) nạp vào khi có học liệu.
import type { AssetItem, FigureItem, FiguresFile } from './schema3';

interface Registry {
  tikzjax: FiguresFile['tikzjax'];
  figures: Record<string, FigureItem>;
  assets: Record<string, AssetItem>;
  /** Đường dẫn hiển thị một tài sản: ảnh trên Drive, tệp SVG đóng gói, hoặc SVG lấy qua máy chủ. */
  assetUrl: (a: AssetItem) => Promise<string> | string;
}

let reg: Registry = { tikzjax: { libraries: [], preamble: '' }, figures: {}, assets: {}, assetUrl: () => '' };
const listeners = new Set<() => void>();

export function setRegistry(figures: FiguresFile, assets: AssetItem[], assetUrl: Registry['assetUrl']) {
  reg = {
    tikzjax: figures.tikzjax,
    figures: Object.fromEntries(figures.items.map((f) => [f.id, f])),
    assets: Object.fromEntries(assets.map((a) => [a.id, a])),
    assetUrl,
  };
  listeners.forEach((f) => f());
}

export function onRegistryChange(f: () => void) {
  listeners.add(f);
  return () => { listeners.delete(f); };
}

export function figureOf(id: string): FigureItem | null { return reg.figures[id] ?? null; }
export function assetOf(id: string): AssetItem | null { return reg.assets[id] ?? null; }
export function tikzjaxSettings() { return reg.tikzjax; }
export function resolveAsset(a: AssetItem) { return reg.assetUrl(a); }
