import { useState } from 'react';
import type { Block } from '../domain/types';
import { AssetImage, Figure } from './Figure';
import { MathText, RichText, TeX } from './MathText';

interface Opts {
  /** Ẩn phần "Giải" trong ví dụ cho tới khi học sinh bấm xem. */
  hideSolutions?: boolean;
}

export function Blocks({ blocks, opts = {} }: { blocks: Block[]; opts?: Opts }) {
  return <>{blocks.map((b, i) => <BlockView key={i} b={b} opts={opts} />)}</>;
}

const SOLUTION_RE = /^(giải|lời giải|bài giải|cách làm)\b/i;

function CardChildren({ children, opts }: { children: Block[]; opts: Opts }) {
  const idx = opts.hideSolutions ? children.findIndex((c) => c.t === 'subtitle' && SOLUTION_RE.test(c.text)) : -1;
  const [open, setOpen] = useState(false);
  if (idx === -1) return <Blocks blocks={children} opts={opts} />;
  return (
    <>
      <Blocks blocks={children.slice(0, idx)} opts={opts} />
      {open ? (
        <>
          <Blocks blocks={children.slice(idx)} opts={opts} />
          <button className="btn btn-ghost btn-sm solution-toggle" onClick={() => setOpen(false)}>Ẩn lời giải</button>
        </>
      ) : (
        <div className="solution-toggle">
          <p className="small muted">Em thử tự làm trước, rồi mới xem lời giải nhé.</p>
          <button className="btn btn-secondary btn-sm" onClick={() => setOpen(true)} aria-expanded={false}>Xem lời giải</button>
        </div>
      )}
    </>
  );
}

function BlockView({ b, opts }: { b: Block; opts: Opts }) {
  switch (b.t) {
    case 'p':
      return <p><MathText text={b.text} /></p>;
    case 'math':
      return <div className="tex-display-wrap"><TeX tex={b.tex} display /></div>;
    case 'subtitle':
      return <div className="blk-sub"><MathText text={b.text} /></div>;
    case 'sep':
      return <hr className="blk-sep" />;
    case 'figure':
      return <Figure id={b.id} />;
    case 'image':
      return <figure className="blk-figure"><AssetImage id={b.asset} alt={b.alt} style={b.width ? { width: `${Math.round(b.width * 100)}%` } : undefined} /></figure>;
    case 'grid':
      return <div className={`blk-grid c${Math.min(b.cols, 3)}`}><Blocks blocks={b.children} opts={opts} /></div>;
    case 'card':
      return (
        <section className="blk-card">
          {(b.kicker || b.title) && (
            <header className="blk-card-head">
              {b.kicker && <span className="kicker">{b.kicker}</span>}
              {b.cond && <span className="cond">(<MathText text={b.cond} />)</span>}
              {b.title && <h4><MathText text={b.title} /></h4>}
            </header>
          )}
          <CardChildren children={b.children} opts={opts} />
        </section>
      );
    case 'box':
      return (
        <div className={`blk-box ${b.variant}`}>
          {b.title && <div className="lbl"><MathText text={b.title} /></div>}
          <Blocks blocks={b.children} opts={opts} />
        </div>
      );
    case 'tip':
      return (
        <div className="blk-tip">
          <h4>{b.n !== undefined && <span className="n">{b.n}.</span>}<MathText text={b.title} /></h4>
          <Blocks blocks={b.children} opts={opts} />
        </div>
      );
    case 'list': {
      const items = b.items.map((it, i) => <li key={i}><Blocks blocks={it} opts={opts} /></li>);
      if (b.lettered) return <ol className="blk-list lettered">{items}</ol>;
      return b.ordered ? <ol className="blk-list">{items}</ol> : <ul className="blk-list">{items}</ul>;
    }
    case 'note':
      return (
        <div className="blk-note">
          {b.items.map((it, i) => (
            <div key={i}><span className="lab"><MathText text={it.label} /></span><span><MathText text={it.text} /></span></div>
          ))}
        </div>
      );
    case 'props':
      return (
        <div className="blk-props">
          {b.items.map((it, i) => (
            <PropRow key={i} sym={it.sym} text={it.text} />
          ))}
        </div>
      );
    case 'table':
      return (
        <div style={{ overflowX: 'auto' }}>
          <table className="blk-table">
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => <td key={j} colSpan={c.span}><MathText text={c.text} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'rich':
      return <RichText source={b.source} />;
  }
}

function PropRow({ sym, text }: { sym: string; text: string }) {
  return (
    <>
      <span className="sym"><MathText text={sym} /></span>
      <span><MathText text={text} /></span>
    </>
  );
}

/** Văn bản thuần (để tìm kiếm, gia sư) từ khối học liệu. */
export function blocksToPlain(blocks: Block[]): string {
  const out: string[] = [];
  const walk = (bs: Block[]) => {
    for (const b of bs) {
      if ('text' in b && typeof b.text === 'string') out.push(b.text);
      if (b.t === 'card') { out.push(b.title); walk(b.children); }
      else if (b.t === 'grid' || b.t === 'box' || b.t === 'tip') walk(b.children);
      else if (b.t === 'list') b.items.forEach(walk);
      else if (b.t === 'note') b.items.forEach((x) => out.push(x.label + ': ' + x.text));
      else if (b.t === 'props') b.items.forEach((x) => out.push(x.sym + ' ' + x.text));
      else if (b.t === 'rich') out.push(b.source);
    }
  };
  walk(blocks);
  return out.join('\n');
}
