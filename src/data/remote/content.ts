// Học liệu từ máy chủ, lưu trong trình duyệt theo phiên bản: lần sau chỉ tải tệp có mã băm đổi.
// Mất mạng mà đã có bản lưu: dùng bản lưu. Đáp án: chỉ của câu luyện tập (máy chủ không trả đáp án đề chính thức).
import type { Cache } from './cache';
import {
  toCurriculum, toQuestions,
  type AnswerKey, type AssetItem, type Config, type CurriculumFile, type FiguresFile, type GamesFile, type Manifest,
} from '../../content/schema3';
import type { Curriculum, Lesson, PracticeSet, Question, QuickQuiz } from '../../domain/types';

export type Call = <T = unknown>(action: string, payload?: unknown) => Promise<T>;

export interface RemoteContent {
  version: number;
  config: Config;
  curriculum: Curriculum;
  /** Câu hỏi đã xuất bản; câu luyện tập kèm đáp án để chấm ngay. */
  questions: Question[];
  practiceSets: PracticeSet[];
  games: GamesFile;
  quick: QuickQuiz[];
  figures: FiguresFile;
  assets: AssetItem[];
}

interface Stored { manifest: Manifest; files: Record<string, unknown>; keys: Record<string, AnswerKey> }

const BATCH = 40;

export async function loadContent(call: Call, cache: Cache, scope: string): Promise<RemoteContent> {
  const key = `content:${scope}`;
  const old = await cache.get<Stored>(key);
  let manifest: Manifest;
  try {
    manifest = await call<Manifest>('getManifest');
  } catch (e) {
    if (old) return build(old);
    throw e;
  }
  if (old && old.manifest.digest === manifest.digest) return build(old);

  const wanted = Object.keys(manifest.files).filter((p) => p.endsWith('.json') && !p.startsWith('content/assets/'));
  const changed = wanted.filter((p) => !old || !(p in old.files) || old.manifest.files[p]?.sha1 !== manifest.files[p].sha1);
  changed.push('system/config.json');
  const files: Record<string, unknown> = { ...(old?.files ?? {}) };
  for (const p of Object.keys(files)) if (p !== 'system/config.json' && !wanted.includes(p)) delete files[p];
  for (let i = 0; i < changed.length; i += BATCH) {
    const r = await call<{ files: Record<string, unknown> }>('getContent', { files: changed.slice(i, i + BATCH) });
    Object.assign(files, r.files);
  }
  let keys = old?.keys ?? {};
  if (!old || changed.includes('content/questions.json') || changed.includes('content/assessments.json')) {
    const ids = (files['content/questions.json'] as Question[]).map((q) => q.id);
    keys = {};
    for (let i = 0; i < ids.length; i += 200) Object.assign(keys, await call<Record<string, AnswerKey>>('getPracticeKeys', { questionIds: ids.slice(i, i + 200) }));
  }
  const stored: Stored = { manifest, files, keys };
  await cache.set(key, stored);
  return build(stored);
}

function build(s: Stored): RemoteContent {
  const f = s.files;
  const lessons: Record<string, Lesson | null> = {};
  for (const [p, v] of Object.entries(f)) if (p.startsWith('content/lessons/')) lessons[p.slice(16, -5)] = v as Lesson | null;
  return {
    version: s.manifest.contentVersion,
    config: f['system/config.json'] as Config,
    curriculum: toCurriculum(f['content/curriculum.json'] as CurriculumFile, lessons),
    questions: toQuestions(f['content/questions.json'] as Question[], s.keys),
    practiceSets: f['content/practice-sets.json'] as PracticeSet[],
    games: f['content/games.json'] as GamesFile,
    quick: (f['content/quick-quizzes.json'] as QuickQuiz[] | undefined) ?? [],
    figures: f['content/figures.json'] as FiguresFile,
    assets: f['content/assets.json'] as AssetItem[],
  };
}
