import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import katex from 'katex';
import { basePracticeSets, baseQuestions } from '../../src/content';
import { MIDTERM_TOPICS } from '../../src/domain/midterm-review';
import { gradeAnswer } from '../../src/domain/grading';
import { LocalApi, memoryStore } from '../../src/data/local';
import type { Block } from '../../src/domain/types';
import figures from '../../src/content/data/content/figures.json';
import assets from '../../src/content/data/content/assets.json';
const qs = baseQuestions.filter(q => q.id.startsWith('on-gk1-2026-'));
function walk(blocks: Block[], check: (block: Block) => void) { for (const b of blocks) { check(b); if ('children' in b) walk(b.children, check); if (b.t === 'list') b.items.forEach(items => walk(items, check)); } }
it('giữ đủ 5 chủ đề và 90 câu đúng thứ tự, có lời giải và liên kết bộ luyện tập', () => {
  expect(qs).toHaveLength(90); expect(new Set(qs.map(q => q.id)).size).toBe(90);
  for (const [i, topic] of MIDTERM_TOPICS.entries()) {
    const set = basePracticeSets.find(s => s.id === topic.id)!;
    expect(set.questionIds).toHaveLength([26,28,12,6,18][i]);
    expect(set.questionIds.map(id => qs.find(q => q.id === id)!.position)).toEqual(Array.from({length: topic.count}, (_, j) => j+1));
    for (const id of set.questionIds) { const q = qs.find(q => q.id === id)!; expect(q.status).toBe('published'); expect(q.solution.length).toBeGreaterThan(0); expect(q.source).toBe(`chu_de_0${i+1}.tex`); }
  }
  expect(qs.filter(q => q.type === 'short')).toHaveLength(54); expect(qs.filter(q => q.type === 'essay')).toHaveLength(36);
});
it('đáp số tính toán và tìm x đúng; các phương trình nhận lại nghiệm trong đúng tập số', () => {
  const expected = [-47,57,-138,-222,1,-270,110,-198,1111,-1,2500,-1800,350,-2400,-1700,1250,-1500,2700,-3200,-4500,-1200,-3600,-2500,4800,-19000,-1000,62,24,-72,-12,40,-8,-72,-9,77,-60,63,-12,20,20,22,15,21,12,70,140,13,20,20,15,25,44,12,30];
  const short = qs.filter(q => q.type === 'short');
  expect(short.map(q => Number(q.answer))).toEqual(expected);
  for (const q of short) { expect(gradeAnswer(q, String(q.answer)).correct).toBe(true); expect(gradeAnswer(q, String(Number(q.answer)+1)).correct).toBe(false); }
  for (const q of short.filter(q => q.source === 'chu_de_02.tex')) {
    const equation = q.stem.find(b => b.t === 'math')! as { t: 'math'; tex: string };
    const numeric = equation.tex.replace(/:/g, '/').replace(/\^/g, '**').replace(/(\d|\))x/g, '$1*x').replace(/(\d|\))\(/g, '$1*(');
    const [left, right] = numeric.split('=');
    // Restricted arithmetic alphabet: no arbitrary JavaScript can come from the source document.
    for (const side of [left,right]) expect(side).toMatch(/^[\dx\s()+*/.\-]+$/);
    const evaluate = (s: string) => Function('x', `return (${s})`)(Number(q.answer)) as number;
    expect(evaluate(left)).toBeCloseTo(evaluate(right));
    if (q.position! > 12) expect(Number(q.answer)).toBeGreaterThanOrEqual(0);
  }
});
it('các yêu cầu chia hết đều đúng, kiểm chứng bằng số dư độc lập', () => {
  const sums: [number,number,number,number[]][] = [[3,1,2026,[12]],[5,1,2026,[30]],[7,1,2026,[56]],[2,1,2028,[14]],[3,1,2028,[39]],[5,1,2028,[155]],[2,1,2028,[6,14]],[2,0,2027,[3,7]],[3,0,2027,[4,13]],[4,1,2028,[84]]];
  for (const [base, first, last, divisors] of sums) for (const modulus of divisors) { let sum=0n, term=1n; for (let e=0;e<=last;e++){if(e>=first) sum=(sum+term)%BigInt(modulus);term=term*BigInt(base)%BigInt(modulus);} expect(sum).toBe(0n); }
  const expressions: [bigint, number, number[]][] = [[3n,12,[2026,2027]],[2n,7,[2028,-2025]],[5n,24,[2026,-2024]],[7n,8,[2027,2026]],[3n,13,[2026,2027,2028]],[10n,111,[2026,2027,2028]],[2n,15,[2026,2027,2028,2029]],[5n,21,[2026,-2025,2024]]];
  for (const [base,m,powers] of expressions) expect(powers.reduce((sum,e)=>sum+(e<0?-1n:1n)*(base**BigInt(Math.abs(e))%BigInt(m)),0n)%BigInt(m)).toBe(0n);
});
it('mọi công thức dựng được và 6 hình SVG giữ đúng diện tích của đề', () => {
  const seen = new Set<string>();
  const check = (b: Block) => {
    const render=(tex:string)=>expect(()=>katex.renderToString(tex,{throwOnError:true,strict:'ignore'}),tex).not.toThrow();
    if(b.t==='math') render(b.tex);
    const text=(s:string)=>{for(const m of s.matchAll(/\$([^$]+)\$/g))render(m[1]);};
    if('text' in b)text(b.text); if(b.t==='table')b.rows.flat().forEach(c=>text(c.text));
    if(b.t==='figure') {
      seen.add(b.id); const fig=figures.data.items.find(f=>f.id===b.id)!; const asset=assets.data.find(a=>a.id===fig.asset)!;
      const svg=readFileSync(new URL(`../../src/content/data/content/assets/${asset.file}`,import.meta.url),'utf8');
      expect(svg).not.toMatch(/<script|foreignObject|https?:\/\/(?!www.w3.org)/);
      const points=svg.match(/<polygon points="([^"]+)"/)![1].split(' ').map(pair=>pair.split(',').map(Number));
      const area=Math.abs(points.reduce((a,[x,y],i)=>{const [xx,yy]=points[(i+1)%points.length];return a+x*yy-xx*y;},0))/2/(22*22);
      expect(area).toBeCloseTo([144,265,224,192,234,280][Number(b.id.slice(-1))-1]);
    }
  };
  for(const q of qs)walk([...q.stem,...q.solution],check); MIDTERM_TOPICS.forEach(t=>walk(t.notes,check)); expect(seen.size).toBe(6);
});
it('lưu và đọc lại kết quả bộ ôn tập trên hồ sơ học sinh', async () => {
  const store=memoryStore(), api=new LocalApi(store); await api.register({username:'hs.ontap',password:'password1',displayName:'An',guardianConsent:true});
  const q=qs[0], set=basePracticeSets.find(s=>s.id===MIDTERM_TOPICS[0].id)!;
  await api.savePracticeAttempt({activityId:set.id,title:set.title,questionIds:[q.id],answers:[{questionId:q.id,version:1,response:'-47',usedHints:0,correct:false,earned:0,max:1}],startedAt:new Date().toISOString()});
  const reopened=new LocalApi(store); const attempts=await reopened.listMyAttempts(); expect(attempts[0].activityId).toBe(set.id); expect(attempts[0].answers[0].correct).toBe(true);
});
