import type { Assessment, Block, Curriculum, Lesson, Question } from '../domain/types';
import { STUDIO_WORKSHOPS } from '../studio/catalog';

export const TUTOR_MODES = [
  ['explain', 'Giải thích kiến thức'], ['hint', 'Gợi ý từng bước'], ['check', 'Kiểm tra bài làm của em'],
  ['example', 'Cho em ví dụ thực tế'], ['similar', 'Tạo bài tập tương tự'], ['simpler', 'Em vẫn chưa hiểu'],
  ['studio', 'Thực hành mô phỏng'], ['quiz', 'Kiểm tra nhanh'], ['summary', 'Tóm tắt bài học'], ['review', 'Ôn lại kiến thức bị hổng'],
] as const;
export type TutorMode = typeof TUTOR_MODES[number][0] | 'ask' | 'solution';
export interface KnowledgeItem {
  id: string; title: string; href: string; kind: 'core' | 'example' | 'summary' | 'question' | 'solution' | 'studio' | 'assessment';
  text: string; lessonId?: string; chapterId?: string; blocks?: Block[];
}
export interface TutorKnowledge { items: KnowledgeItem[]; curriculum: Curriculum; questions: Question[]; assessments: Assessment[]; }

export function plainBlocks(blocks: Block[]): string {
  return blocks.map(b => {
    switch (b.t) {
      case 'p': case 'subtitle': return b.text;
      case 'math': return `$$${b.tex}$$`;
      case 'rich': return b.source;
      case 'grid': return plainBlocks(b.children);
      case 'card': return `${b.title}\n${plainBlocks(b.children)}`;
      case 'box': case 'tip': return `${b.title ?? ''}\n${plainBlocks(b.children)}`;
      case 'list': return b.items.map(plainBlocks).join('\n');
      case 'table': return b.rows.map(row => row.map(cell => cell.text).join(' | ')).join('\n');
      case 'props': return b.items.map(x => `${x.sym} ${x.text}`).join('\n');
      case 'note': return b.items.map(x => `${x.label}: ${x.text}`).join('\n');
      case 'image': return b.alt;
      default: return '';
    }
  }).filter(Boolean).join('\n');
}

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
const stop = new Set(['em', 'cho', 'toi', 'minh', 'voi', 'cua', 'nhung', 'mot', 'nay', 'giup', 'nhu', 'the', 'nao', 'van', 'chua', 'hieu', 'giai', 'thich']);
const words = (s: string) => norm(s).match(/[a-z0-9]+/g)?.filter(w => w.length > 1 && !stop.has(w)) ?? [];

export function buildTutorKnowledge(curriculum: Curriculum, questions: Question[] = [], assessments: Assessment[] = []): TutorKnowledge {
  const items: KnowledgeItem[] = [];
  for (const lesson of curriculum.lessons.filter(l => l.status === 'published')) {
    const chapter = curriculum.chapters.find(c => c.id === lesson.chapterId);
    const title = `TMath – ${chapter?.short ?? lesson.chapterId} – ${lesson.number ? `Bài ${lesson.number}. ` : ''}${lesson.title}`;
    for (const [pi, part] of lesson.parts.entries()) {
      const blocks = part.blocks.flatMap(b => b.t === 'grid' ? b.children : [b]);
      for (const [bi, block] of blocks.entries()) {
        const text = plainBlocks([block]);
        if (text.trim().length < 8) continue;
        // A source stays a real lesson anchor, including teacher figures and tables.
        items.push({ id: `${lesson.id}:${pi}:${bi}`, title: `${title} · ${part.title}`, href: `/tu-hoc/${lesson.id}?muc=${part.kind === 'core' ? 'trong-tam' : part.kind === 'example' ? 'vi-du' : 'tong-ket'}`, kind: part.kind, text: text.slice(0, 7000), lessonId: lesson.id, chapterId: lesson.chapterId, blocks: [block] });
      }
    }
    if (lesson.objectives) items.push({ id: `${lesson.id}:objectives`, title: `${title} · Mục tiêu`, href: `/tu-hoc/${lesson.id}?muc=muc-tieu`, kind: 'core', text: lesson.objectives, lessonId: lesson.id, chapterId: lesson.chapterId });
    for (const expansion of lesson.expansionEnabled ? lesson.expansion : []) items.push({ id: `${lesson.id}:expansion:${expansion.id}`, title: `${title} · ${expansion.title}`, href: `/tu-hoc/${lesson.id}?muc=mo-rong`, kind: 'example', text: expansion.body, lessonId: lesson.id, chapterId: lesson.chapterId });
  }
  const publishedQuestions = questions.filter(q => q.status === 'published');
  for (const q of publishedQuestions) {
    const lesson = curriculum.lessons.find(l => l.id === q.lessonId);
    if (q.lessonId && !lesson) continue;
    const href = lesson ? `/luyen-tap/lam?bai=${lesson.id}` : '/luyen-tap';
    const title = `TMath – ${lesson ? `Bài ${lesson.number ?? ''}. ${lesson.title}` : 'Ngân hàng bài tập'} · Câu ${q.id}`;
    items.push({ id: `question:${q.id}`, title, href, kind: 'question', text: plainBlocks(q.stem), lessonId: q.lessonId ?? undefined, chapterId: lesson?.chapterId, blocks: q.stem });
    if (q.solution.length) items.push({ id: `solution:${q.id}`, title: `${title} · Lời giải`, href, kind: 'solution', text: plainBlocks(q.solution), lessonId: q.lessonId ?? undefined, chapterId: lesson?.chapterId, blocks: q.solution });
  }
  for (const lab of STUDIO_WORKSHOPS) items.push({ id: `studio:${lab.chapter}`, title: `TMath Studio – Chương ${lab.roman} – ${lab.name}`, href: `/${lab.path}`, kind: 'studio', text: `${lab.title}. ${lab.description} ${lab.keywords}. ${lab.scope}. ${lab.count} ${lab.unit}.`, chapterId: `chuong-${lab.chapter}` });
  for (const a of assessments.filter(a => a.status === 'published')) items.push({ id: `assessment:${a.id}`, title: a.title, href: '/kiem-tra', kind: 'assessment', text: `${a.title}. ${a.questionIds.length} câu hỏi.`, lessonId: a.lessonId ?? undefined });
  return { items, curriculum, questions: publishedQuestions, assessments: assessments.filter(a => a.status === 'published') };
}

export function retrieveKnowledge(kb: TutorKnowledge, query: string, lessonId?: string, mode: TutorMode = 'ask', allowSolutions = false): KnowledgeItem[] {
  const terms = [...new Set(words(query))];
  const lesson = kb.curriculum.lessons.find(l => l.id === lessonId);
  const wanted = mode === 'example' ? 'example' : mode === 'summary' ? 'summary' : mode === 'similar' || mode === 'quiz' ? 'question' : mode === 'studio' ? 'studio' : 'core';
  let candidates = kb.items.filter(item => allowSolutions || item.kind !== 'solution');
  if (['studio', 'summary', 'example'].includes(mode) && candidates.some(item => item.kind === wanted && (!lessonId || item.lessonId === lessonId || mode === 'studio'))) candidates = candidates.filter(item => item.kind === wanted);
  const scores = candidates.map(item => {
    const text = norm(`${item.title} ${item.text}`);
    const hits = terms.filter(t => text.includes(t));
    const current = !!lessonId && item.lessonId === lessonId;
    let score = hits.reduce((n, term) => n + (norm(item.title).includes(term) ? 4 : 1), 0);
    if (current) score += 9;
    if (lesson && item.chapterId === lesson.chapterId && item.kind === 'studio') score += 7;
    if (item.kind === wanted && (hits.length || current || (mode === 'studio' && item.chapterId === lesson?.chapterId))) score += 5;
    return { item, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
  return scores.slice(0, 5).map(x => x.item);
}

export function lessonForContext(kb: TutorKnowledge, lesson?: Lesson | null, question?: Question | null) {
  return lesson ?? kb.curriculum.lessons.find(l => l.id === question?.lessonId) ?? null;
}

export function studioForLesson(lesson?: Lesson | null) {
  const lab = STUDIO_WORKSHOPS.find(item => `chuong-${item.chapter}` === lesson?.chapterId);
  return lab ? { ...lab, href: `/${lab.path}${lesson?.number && lab.chapter <= 8 && lab.chapter !== 4 && lab.chapter !== 5 ? `?bai=${lesson.number}` : ''}` } : null;
}
