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
const data = { curriculum: await read('content/curriculum.json'), lessons, questions: await read('content/questions.json'), answers: await read('private/answer-keys.json'), assessments: await read('content/assessments.json'), games: await read('content/games.json'), practice: await read('content/practice-sets.json'), quick: await read('content/quick-quizzes.json'), assets: await read('content/assets.json'), config: await read('system/config.json') };
await writeFile(path.join(generated, 'seed.json'), JSON.stringify(data));
const entry = `import { toCurriculum, toQuestions } from ${JSON.stringify(path.join(root, 'src/content/schema3.ts'))};
import { buildTutorKnowledge } from ${JSON.stringify(path.join(root, 'src/tutor/knowledge.ts'))};
import { handleTutorRequest } from ${JSON.stringify(path.join(root, 'server/tutor-api.ts'))};
import { handleSchoolRequest } from ${JSON.stringify(path.join(root, 'server/school-api.ts'))};
import seed from './seed.json';
const kb = buildTutorKnowledge(toCurriculum(seed.curriculum,seed.lessons), toQuestions(seed.questions,seed.answers), seed.assessments);
export default { async fetch(request, env) {
  const school = await handleSchoolRequest(request,env);
  if (school) return school;
  const response = await handleTutorRequest(request,env,kb);
  if (response) return response;
  if (env.ASSETS) return env.ASSETS.fetch(request);
  return new Response('Static asset binding unavailable',{status:503});
}};`;
await writeFile(path.join(generated, 'entry.ts'), entry);
await mkdir(path.join(root, 'dist/server'), { recursive: true });
await build({ entryPoints: [path.join(generated, 'entry.ts')], outfile: path.join(root, 'dist/server/index.js'), bundle: true, format: 'esm', platform: 'neutral', target: 'es2022', minify: true, sourcemap: false, plugins: [{ name: 'school-server-content', setup(builder) {
  builder.onResolve({ filter: /^\.\.\/content$/ }, args => args.importer.endsWith('/src/data/local.ts') ? { path: 'school-content', namespace: 'tmath' } : undefined);
  builder.onLoad({ filter: /^school-content$/, namespace: 'tmath' }, () => ({ loader: 'ts', resolveDir: root, contents: `
    import {toCurriculum,toQuestions,toKeywords,imageUrl} from ${JSON.stringify(path.join(root,'src/content/schema3.ts'))};
    import seed from ${JSON.stringify(path.join(generated,'seed.json'))};
    export const baseCurriculum=toCurriculum(seed.curriculum,seed.lessons);
    export const baseQuestions=toQuestions(seed.questions,seed.answers);
    export const baseAssessments=seed.assessments,basePracticeSets=seed.practice,baseQuickQuizzes=seed.quick;
    export const baseGameWorld={pairs:seed.games.pairs??[],cipherWords:seed.games.cipherWords??[],lessonGames:seed.games.lessonGames??{},disabledGenerators:seed.games.disabledGenerators??[]};
    export const baseKeywords=toKeywords(seed.games,id=>{const asset=seed.assets.find(a=>a.id===id);return asset?imageUrl(seed.config,asset):''});
    export function registerLocalFigures(){}
  ` }));
} }] });
await writeFile(path.join(root, 'dist/server/wrangler.json'), JSON.stringify({ name: 'tmath-tutor', main: './index.js', compatibility_date: '2026-12-01', assets: { directory: '../client', binding: 'ASSETS', run_worker_first: ['/api/*'] } }, null, 2));
console.log('Built school accounts, shared progress and Tutor API. No credential is embedded in client assets.');
