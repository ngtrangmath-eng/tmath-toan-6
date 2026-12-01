import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { existsSync, readFileSync } from 'node:fs';
import { LocalApi, memoryStore } from '../../src/data/local';
import { baseCurriculum } from '../../src/content';
import figuresFile from '../../src/content/data/content/figures.json';
import assetsFile from '../../src/content/data/content/assets.json';
import type { Block } from '../../src/domain/types';

const chapters = [
  { id: 'chuong-6', numbers: [23, 24, 25, 26, 27] },
  { id: 'chuong-7', numbers: [28, 29, 30, 31] },
  { id: 'chuong-8', numbers: [32, 33, 34, 35, 36, 37] },
];
const lessons = baseCurriculum.lessons.filter((lesson) => chapters.some((chapter) => chapter.id === lesson.chapterId));

function visit(blocks: Block[], check: (block: Block) => void) {
  for (const block of blocks) {
    check(block);
    if ('children' in block) visit(block.children, check);
    if (block.t === 'list') block.items.forEach((item) => visit(item, check));
  }
}

describe('Học liệu Học kì II', () => {
  it('học sinh chưa đăng nhập mở được đủ Bài 23–37 ở đúng chương Học kì II', async () => {
    const api = new LocalApi(memoryStore());
    const curriculum = await api.getCurriculum();
    expect(curriculum.semesters.find((s) => s.id === 'hk2')?.chapterIds).toEqual(expect.arrayContaining(chapters.map((c) => c.id)));
    expect(lessons).toHaveLength(15);
    for (const chapter of chapters) {
      const chapterNumber = chapter.id.slice(-1);
      expect(curriculum.chapters.find((c) => c.id === chapter.id)?.lessonIds)
        .toEqual(chapter.numbers.map((n) => `t6-c${chapterNumber}-b${n}`));
    }
    for (const item of lessons) {
      const lesson = await api.getLesson(item.id);
      expect(lesson?.status).toBe('published');
      expect(lesson?.parts.some((p) => p.kind === 'core' && p.blocks.length > 0)).toBe(true);
      expect(lesson?.parts.some((p) => p.kind === 'summary' && p.blocks.length > 0)).toBe(true);
    }
  });

  it('các hình tham chiếu đều có SVG đóng gói và giữ bản nguồn LaTeX', () => {
    let count = 0;
    for (const lesson of lessons) {
      expect(existsSync(new URL(`../../${lesson.source}`, import.meta.url))).toBe(true);
      visit(lesson.parts.flatMap((p) => p.blocks), (block) => {
        if (block.t !== 'figure') return;
        count++;
        const figure = figuresFile.data.items.find((f) => f.id === block.id);
        expect(figure?.engine).toBe('svg');
        const asset = assetsFile.data.find((a) => a.id === figure?.asset);
        expect(asset?.mime).toBe('image/svg+xml');
        const svg = readFileSync(new URL(`../../src/content/data/content/assets/${asset?.file}`, import.meta.url), 'utf8');
        expect(svg).toContain('<svg');
        expect(svg).not.toMatch(/<script|<foreignObject/i);
      });
    }
    expect(count).toBe(100);
  });

  it('toàn bộ công thức trong nội dung mới có cú pháp dựng được', () => {
    let count = 0;
    const checkText = (text: string) => {
      for (const match of text.matchAll(/\$([^$]+)\$/g)) {
        count++;
        expect(() => katex.renderToString(match[1], { throwOnError: true, strict: 'ignore' })).not.toThrow();
      }
    };
    for (const lesson of lessons) visit(lesson.parts.flatMap((p) => p.blocks), (block) => {
      if (block.t === 'math') {
        count++;
        expect(() => katex.renderToString(block.tex, { throwOnError: true, strict: 'ignore' })).not.toThrow();
      }
      if ('text' in block) checkText(block.text);
      if (block.t === 'card' || block.t === 'tip') checkText(block.title);
      if (block.t === 'note') block.items.forEach((item) => { checkText(item.label); checkText(item.text); });
      if (block.t === 'props') block.items.forEach((item) => { checkText(item.sym); checkText(item.text); });
      if (block.t === 'table') block.rows.flat().forEach((cell) => checkText(cell.text));
    });
    expect(count).toBeGreaterThan(600);
  });
});
