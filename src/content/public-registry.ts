import { setRegistry } from './registry';
import { imageUrl, type AssetItem, type Config, type FiguresFile } from './schema3';
import figures from './data/content/figures.json';
import assetFile from './data/content/assets.json';
import configFile from './data/system/config.json';
const files = import.meta.glob('./data/content/assets/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export function registerPublicFigures() {
  const assets = assetFile.data as AssetItem[], config = configFile.data as Config;
  setRegistry(figures.data as FiguresFile, assets, asset => asset.kind === 'image' && imageUrl(config, asset) || files[`./data/content/assets/${asset.file}`] || '');
}
