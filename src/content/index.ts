// Học liệu cho chế độ chạy trên máy (LocalApi): bản sao thư mục TMath-Data trong src/content/data (npm run data).
// Có cả đáp án vì LocalApi đóng vai máy chủ ngay trong trình duyệt – thư mục này KHÔNG đưa lên Git (.gitignore),
// và bản dùng máy chủ Apps Script không nạp tệp này. Thiếu thư mục data: học liệu trống, trang vẫn dựng được.
import { setRegistry } from './registry';
import {
  imageUrl, toCurriculum, toKeywords, toQuestions,
  type AnswerKey, type AssetItem, type Config, type CurriculumFile, type FiguresFile, type GamesFile,
} from './schema3';
import type { Assessment, Lesson, PracticeSet, Question, QuickQuiz } from '../domain/types';

const files = import.meta.glob('./data/**/*.json', { eager: true, import: 'default' }) as Record<string, { data: unknown }>;
// Hình SVG dựng sẵn (chữ tiếng Việt): Vite đóng gói (bản xem trước 1 tệp: nhúng thẳng vào HTML).
const svgFiles = import.meta.glob('./data/content/assets/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

function data<T>(rel: string, empty: T): T {
  return (files[`./data/${rel}`]?.data as T | undefined) ?? empty;
}

const lessons = Object.fromEntries(Object.entries(files)
  .filter(([p]) => p.startsWith('./data/content/lessons/'))
  .map(([, e]) => [(e.data as Lesson).id, e.data as Lesson]));

const config = data<Config>('system/config.json', { assets: { imageUrl: '' } });
const assets = data<AssetItem[]>('content/assets.json', []);
const localAsset = (a: AssetItem) => (a.kind === 'image' && imageUrl(config, a)) || svgFiles[`./data/content/assets/${a.file}`] || '';

export const baseCurriculum = toCurriculum(
  data<CurriculumFile>('content/curriculum.json', { subject: 'Toán', grade: 6, book: '', semesters: [], chapters: [], lessons: [] }),
  lessons,
);
/** Ngân hàng chung: câu từ tệp .tex + câu nháp Kiểm tra nhanh (trợ lý soạn – chờ giáo viên duyệt), kèm đáp án. */
export const baseQuestions: Question[] = toQuestions(data<Question[]>('content/questions.json', []), data<Record<string, AnswerKey>>('private/answer-keys.json', {}));
export const baseQuickQuizzes = data<QuickQuiz[]>('content/quick-quizzes.json', []);
export const baseAssessments = data<Assessment[]>('content/assessments.json', []);
export const basePracticeSets = data<PracticeSet[]>('content/practice-sets.json', []);
const games = data<GamesFile>('content/games.json', { keywords: [], sets: [] });
export const baseKeywords = toKeywords(games, (id) => {
  const a = assets.find((x) => x.id === id);
  return a ? localAsset(a) : '';
});
export const baseGameWorld = { pairs: games.pairs ?? [], cipherWords: games.cipherWords ?? [], lessonGames: games.lessonGames ?? {}, disabledGenerators: games.disabledGenerators ?? [] };

export function registerLocalFigures() {
  setRegistry(data<FiguresFile>('content/figures.json', { tikzjax: { libraries: [], preamble: '' }, items: [] }), assets, localAsset);
}
