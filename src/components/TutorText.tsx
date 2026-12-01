import type { ReactNode } from 'react';
import { KTeX } from '../lib/katex';

function inline(text: string): ReactNode[] {
  const pattern = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^$\n]+\$|\*\*[^*]+\*\*)/g;
  return text.split(pattern).filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('$$') || part.startsWith('\\[')) return <KTeX key={i} tex={part.slice(2, -2)} display />;
    if (part.startsWith('\\(')) return <KTeX key={i} tex={part.slice(2, -2)} />;
    if (part.startsWith('$') && part.endsWith('$')) return <KTeX key={i} tex={part.slice(1, -1)} />;
    return part;
  });
}
/** Model text stays text: no raw HTML, scripts, model-generated links or unsafe KaTeX commands. */
function textLines(text: string) {
  const lines = text.replace(/\r/g, '').split('\n');
  const result: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith('|') && lines[i + 1]?.match(/^\s*\|?[\s:|-]+\|/)) {
      const rows = [lines[i]]; i += 2;
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++]);
      i--;
      result.push(<div className="tutor-table-wrap" key={`table-${i}`}><table><tbody>{rows.map((row, ri) => <tr key={ri}>{row.trim().replace(/^\||\|$/g, '').split('|').map((cell, ci) => ri ? <td key={ci}>{inline(cell.trim())}</td> : <th key={ci}>{inline(cell.trim())}</th>)}</tr>)}</tbody></table></div>);
    } else result.push(<p key={i}>{inline(lines[i].replace(/^#{1,4}\s+/, ''))}</p>);
  }
  return result;
}

export function TutorText({ text }: { text: string }) {
  const chunks = text.split(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/g).filter(Boolean);
  return <div className="tutor-text">{chunks.map((part, i) => part.startsWith('$$') || part.startsWith('\\[') ? <KTeX key={i} tex={part.slice(2, -2)} display /> : <div key={i}>{textLines(part)}</div>)}</div>;
}
