import { spawnSync } from 'node:child_process';
import { rm } from 'node:fs/promises';

function run(args) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit', env: { ...process.env, VITE_TMATH_BACKEND: 'shared', VITE_TMATH_API_ORIGIN: '' } });
  if (result.status !== 0) process.exit(result.status || 1);
}
run(['node_modules/typescript/bin/tsc', '-p', 'tsconfig.json']);
await rm('dist', { recursive: true, force: true });
run(['node_modules/vite/bin/vite.js', 'build', '--outDir', 'dist/client']);
run(['scripts/build-tutor-server.mjs']);
