// Máy chủ Apps Script chạy ngay trong kiểm thử: nạp đúng mã tmath-gas/core, "Drive" là bộ nhớ, học liệu thật từ ../TMath-Data.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createContext, runInContext } from 'node:vm';
import { ApiError } from '../../src/data/api';
import type { Transport } from '../../src/data/remote/transport';

const GAS = resolve(__dirname, '../../../tmath-gas/core');
const DATA = resolve(__dirname, '../../../TMath-Data');
const CORE = ['shared', 'crypto', 'grading', 'server', 'auth', 'content', 'attempts', 'quick', 'games', 'student', 'teacher', 'admin', 'site'];

function walk(dir: string, rel = ''): string[] {
  return readdirSync(join(dir, rel)).flatMap((f) => {
    const r = rel ? `${rel}/${f}` : f;
    return statSync(join(dir, r)).isDirectory() ? walk(dir, r) : [r];
  });
}

let fixtures: Record<string, string> | null = null;
function loadFixtures() {
  if (fixtures) return fixtures;
  fixtures = {};
  for (const rel of walk(DATA)) {
    if (/^(system|content|private)\/.*\.json$/.test(rel)) fixtures[rel] = JSON.stringify(JSON.parse(readFileSync(join(DATA, rel), 'utf8')).data);
    if (/^content\/assets\/.*\.svg$/.test(rel)) fixtures[rel] = readFileSync(join(DATA, rel), 'utf8');
  }
  return fixtures;
}

export interface FakeServer {
  transport: Transport;
  files: Map<string, string>;
  clock: { offset: number };
  online: { value: boolean };
  setupKey: string;
  calls: string[];
  read<T = unknown>(path: string): T;
}

export function fakeServer(): FakeServer {
  const ctx = createContext({ console });
  runInContext(CORE.map((n) => readFileSync(join(GAS, `${n}.js`), 'utf8')).join('\n;\n') + '\n;this.__handle = tmHandle;', ctx);
  const handle = ctx.__handle as (deps: unknown, req: unknown) => { ok: boolean; data?: unknown; code?: string; message?: string };
  const fx = loadFixtures();
  const files = new Map<string, string>();
  const svg = new Map<string, string>();
  for (const [p, v] of Object.entries(fx)) (p.endsWith('.svg') ? svg : files).set(p, v);
  const cache = new Map<string, { v: string; until: number }>();
  const clock = { offset: 0 };
  const online = { value: true };
  const calls: string[] = [];
  const t = () => Date.now() + clock.offset;
  let seq = 0;
  const deps = {
    store: {
      read: (p: string) => (files.has(p) ? JSON.parse(files.get(p)!) : null),
      write: (p: string, _kind: string, data: unknown) => { files.set(p, JSON.stringify(data)); },
      writeAsset: (a: { file: string; base64: string }) => { svg.set(`content/assets/${a.file}`, Buffer.from(a.base64, 'base64').toString('utf8')); return `drv-${a.file}`; },
      readAssetText: (id: string) => svg.get(`content/assets/${id.slice(4)}`) ?? '',
      backup: () => ({ file: 'backups/x.zip', count: files.size }),
    },
    cache: {
      get: (k: string) => { const e = cache.get(k); return e && e.until > t() ? JSON.parse(e.v) : null; },
      put: (k: string, v: unknown, sec: number) => { cache.set(k, { v: JSON.stringify(v), until: t() + sec * 1000 }); },
      remove: (k: string) => { cache.delete(k); },
    },
    lock: (_n: string, fn: () => unknown) => fn(),
    now: t,
    uuid: () => `0000${(++seq).toString(16).padStart(8, '0')}-aaaa-4bbb-8ccc-${String(seq).padStart(12, '0')}`,
    secret: 'khoa-kiem-thu',
    setupKey: 'ma-cai-dat',
    options: {},
  };
  const transport: Transport = async (action, payload, token) => {
    if (!online.value) throw new ApiError('Không kết nối được máy chủ TMath. Em kiểm tra mạng rồi thử lại.', 'unavailable');
    calls.push(action);
    const res = handle(deps, JSON.parse(JSON.stringify({ action, token, payload })));
    if (!res.ok) throw new ApiError(res.message ?? '', (res.code ?? 'invalid') as ConstructorParameters<typeof ApiError>[1]);
    return JSON.parse(JSON.stringify(res.data ?? null));
  };
  return { transport, files, clock, online, setupKey: 'ma-cai-dat', calls, read: (p) => JSON.parse(files.get(p) ?? 'null') };
}
