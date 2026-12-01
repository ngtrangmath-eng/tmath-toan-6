import { build } from 'esbuild';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const generated = path.join(root, '.sites-runtime/tutor-build');
await mkdir(generated, { recursive: true });
const content = path.join(root, 'src/content/data');
const read = async rel => JSON.parse(await readFile(path.join(content, rel), 'utf8')).data;
const lessons = {};
for (const file of await readdir(path.join(content, 'content/lessons'))) {
  if (!file.endsWith('.json')) continue;
  const lesson = await read(`content/lessons/${file}`);
  lessons[lesson.id] = lesson;
}
const data = { curriculum: await read('content/curriculum.json'), lessons, questions: await read('content/questions.json'), answers: await read('private/answer-keys.json'), assessments: await read('content/assessments.json') };
await writeFile(path.join(generated, 'seed.json'), JSON.stringify(data));
const entry = `import { toCurriculum, toQuestions } from ${JSON.stringify(path.join(root, 'src/content/schema3.ts'))};
import { buildTutorKnowledge } from ${JSON.stringify(path.join(root, 'src/tutor/knowledge.ts'))};
import { handleTutorRequest } from ${JSON.stringify(path.join(root, 'server/tutor-api.ts'))};
import seed from './seed.json';
const kb = buildTutorKnowledge(toCurriculum(seed.curriculum,seed.lessons), toQuestions(seed.questions,seed.answers), seed.assessments);
export default { async fetch(request, env) {
  const response = await handleTutorRequest(request,env,kb);
  if (response) return response;
  if (env.ASSETS) return env.ASSETS.fetch(request);
  return new Response('Static asset binding unavailable',{status:503});
}};`;
await writeFile(path.join(generated, 'entry.ts'), entry);
await mkdir(path.join(root, 'dist/server'), { recursive: true });
await build({ entryPoints: [path.join(generated, 'entry.ts')], outfile: path.join(root, 'dist/server/index.js'), bundle: true, format: 'esm', platform: 'neutral', target: 'es2022', minify: true, sourcemap: false });
await writeFile(path.join(root, 'dist/server/wrangler.json'), JSON.stringify({ name: 'tmath-tutor', main: './index.js', compatibility_date: '2026-12-01', assets: { directory: '../client', binding: 'ASSETS', run_worker_first: ['/api/*'] } }, null, 2));
console.log('Built server-side Tutor API and teacher knowledge index. No API key is embedded.');
