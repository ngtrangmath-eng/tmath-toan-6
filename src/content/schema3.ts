// Tệp học liệu schema 3 (thư mục TMath-Data trên Google Drive) → kiểu dữ liệu của website.
// Dùng chung cho chế độ máy chủ (GasApi tải từ Apps Script) và chế độ chạy trên máy (LocalApi đọc bản sao).
import type { Assessment, Curriculum, Lesson, PracticeSet, Question, QuickQuiz } from '../domain/types';
import type { HistoryKeyword } from '../domain/keywords';
import type { CipherWord, GamePair } from '../games/engine/types';

export interface FigureItem { id: string; engine: 'tikzjax' | 'svg'; tikz: string; asset: string | null }
export interface FiguresFile { tikzjax: { libraries: string[]; preamble: string }; items: FigureItem[] }
export interface AssetItem { id: string; kind: 'image' | 'figure-svg'; file: string; mime: string; sha1: string; driveId: string | null }
export interface CurriculumFile extends Omit<Curriculum, 'lessons'> { lessons: { id: string; status: Lesson['status'] }[] }
export interface AnswerKey { version: number; answer: Question['answer']; solution: Question['solution']; rubric?: Question['rubric']; finalAnswer?: Question['finalAnswer'] }
type KeywordV3 = Omit<HistoryKeyword, 'image'> & { image: (HistoryKeyword['image'] & { asset?: string | null }) | null };
export interface GamesFile {
  keywords: KeywordV3[];
  sets: unknown[];
  pairs?: GamePair[];
  cipherWords?: CipherWord[];
  lessonGames?: Record<string, string[]>;
  disabledGenerators?: string[];
}
export interface Config { assets: { imageUrl: string } }
export interface Manifest { contentVersion: number; digest: string; builtAt: string; files: Record<string, { sha1: string; size: number }> }

/** Mục lục + nội dung từng bài. Bài thiếu tệp (chưa xuất bản với học sinh) bị bỏ khỏi mục lục. */
export function toCurriculum(cur: CurriculumFile, lessons: Record<string, Lesson | null | undefined>): Curriculum {
  const list = cur.lessons.map((l) => lessons[l.id]).filter((l): l is Lesson => !!l);
  const have = new Set(list.map((l) => l.id));
  return { ...cur, chapters: cur.chapters.map((c) => ({ ...c, lessonIds: c.lessonIds.filter((id) => have.has(id)) })), lessons: list };
}

/** Câu hỏi công khai (+ đáp án nếu có – chỉ chế độ chạy trên máy). */
export function toQuestions(qs: Question[], keys?: Record<string, AnswerKey>): Question[] {
  if (!keys) return qs;
  return qs.map((q) => {
    const k = keys[q.id];
    if (!k) return q;
    const out: Question = { ...q, answer: k.answer, solution: k.solution };
    if (k.rubric) out.rubric = k.rubric;
    if (k.finalAnswer) out.finalAnswer = k.finalAnswer;
    return out;
  });
}

/** Từ khóa Cái rương bí mật: ảnh giáo viên tải lên Drive lưu bằng mã tài sản → đường dẫn ảnh. */
export function toKeywords(games: GamesFile, assetUrl: (assetId: string) => string): HistoryKeyword[] {
  return games.keywords.map((k) => {
    const img = k.image;
    const url = img?.asset ? assetUrl(img.asset) : img?.url;
    return { ...k, image: img && url ? { url, alt: img.alt, credit: img.credit ?? undefined, pageUrl: img.pageUrl ?? undefined } : null } as HistoryKeyword;
  });
}

export function imageUrl(config: Config, asset: AssetItem): string | null {
  return asset.driveId ? config.assets.imageUrl.replace('{driveId}', asset.driveId) : null;
}

export type { Assessment, PracticeSet, QuickQuiz };
