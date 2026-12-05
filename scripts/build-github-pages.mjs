import { spawnSync } from 'node:child_process';
import { writeFile, access } from 'node:fs/promises';

// GitHub Pages serves the student client. The separate Sites build retains its Worker API.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'tmath-toan-6';
if (!/^[\w.-]+$/.test(repository)) throw new Error('Invalid GitHub repository name.');
const base = repository.endsWith('.github.io') ? '/' : `/${repository}/`;
for (const args of [
  ['node_modules/typescript/bin/tsc', '-p', 'tsconfig.json'],
  ['node_modules/vite/bin/vite.js', 'build', '--outDir', 'dist-github', '--base', base],
]) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit', env: { ...process.env, VITE_TMATH_STATIC_HOST: 'github-pages', VITE_TMATH_BACKEND: 'shared', VITE_TMATH_API_ORIGIN: 'https://tmath-toan-6-trang-25112026.trangtrang131104.chatgpt.site' } });
  if (result.status !== 0) process.exit(result.status || 1);
}
await writeFile('dist-github/.nojekyll', '');
for (const path of ['number-lab', 'prime-lab', 'studio-so-nguyen', 'shapelab', 'symmetrylab', 'xuong-phan-so', 'sieu-thi-thong-minh', 'xuong-hinh-hoc', 'du-lieu-xac-suat']) await access(`dist-github/${path}/index.html`);
for (let lesson = 1; lesson <= 7; lesson++) await access(`dist-github/video/chuong-1/bai-${lesson}.mp4`);
console.log(`GitHub Pages build ready at dist-github (base ${base}), including all nine Studios and seven opening videos.`);
